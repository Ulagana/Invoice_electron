// components/ViewInvoice.js
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useRef, useState, useEffect } from 'react';
import { useReactToPrint } from 'react-to-print';
import "./style/view.css"

export default function ViewInvoice() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const componentRef = useRef();
  
  const [invoice, setInvoice] = useState(null);
  const [TemplateComponent, setTemplateComponent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadInvoiceData();
  }, [id]);

  const loadInvoiceData = () => {
    try {
      setLoading(true);
      setError(null);

      let invoiceData = null;

      if (location.state?.invoice) {
        invoiceData = location.state.invoice;
      } else if (id) {
        const savedInvoices = JSON.parse(localStorage.getItem('invoices')) || [];
        invoiceData = savedInvoices.find(inv => inv.id === id);
      }

      if (!invoiceData) {
        setError('Invoice not found');
        setLoading(false);
        return;
      }

      setInvoice(invoiceData);
      loadTemplate(invoiceData.templateId || 1);

    } catch (error) {
      console.error('Error loading invoice:', error);
      setError('Error loading invoice data');
      setLoading(false);
    }
  };

  const loadTemplate = async (templateId) => {
    try {
      const templateModule = await import(`./Templatees/InvoiceTemplate${templateId}`);
      setTemplateComponent(() => templateModule.default);
    } catch (error) {
      console.error('Error loading template:', error);
      try {
        const fallbackModule = await import('./Templatees/InvoiceTemplate1');
        setTemplateComponent(() => fallbackModule.default);
      } catch (fallbackError) {
        setError('Error loading invoice template');
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: `Invoice-${invoice?.invoiceNumber}`,
    pageStyle: `
      @page {
        size: A4;
        margin: 15mm;
      }
      @media print {
        body { 
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .no-print { display: none !important; }
        .invoice-container { 
          box-shadow: none !important;
          border: none !important;
          margin: 0 !important;
          padding: 0 !important;
        }
      }
    `
  });

  const handleDownloadPDF = () => {
    handlePrint();
  };

  const handleEdit = () => {
    navigate('/new-invoice', { state: { editInvoice: invoice } });
  };

  const handleBackToDashboard = () => {
    navigate('/');
  };

  // Loading Component
  if (loading) {
    return (
      <div className="invoice-view-loading">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="loading-card text-center p-5">
                <div className="loading-spinner mb-4">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
                <h4 className="loading-title">Loading Invoice</h4>
                <p className="loading-subtitle text-muted">
                  Please wait while we prepare your invoice...
                </p>
                <div className="loading-progress">
                  <div className="progress">
                    <div className="progress-bar progress-bar-animated" style={{width: '70%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error Component
  if (error || !invoice) {
    return (
      <div className="invoice-view-error">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="error-card text-center p-5">
                <div className="error-icon mb-4">
                  <i className="fas fa-exclamation-triangle fa-5x text-warning"></i>
                </div>
                <h2 className="error-title">Invoice Not Found</h2>
                <p className="error-message text-muted mb-4">
                  {error || 'The invoice you\'re looking for could not be found.'}
                </p>
                <div className="error-actions">
                  <button 
                    className="btn btn-primary btn-lg me-3"
                    onClick={handleBackToDashboard}
                  >
                    <i className="fas fa-home me-2"></i>
                    Back to Dashboard
                  </button>
                  <button 
                    className="btn btn-outline-secondary btn-lg"
                    onClick={() => window.location.reload()}
                  >
                    <i className="fas fa-refresh me-2"></i>
                    Try Again
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="invoice-view-page">
      {/* Header Action Bar */}
      <div className="invoice-header no-print">
        <div className="container-fluid">
          <div className="header-content">
            <div className="invoice-meta">
              <div className="invoice-title">
                <h1 className="invoice-number">#{invoice.invoiceNumber}</h1>
                <div className="invoice-badges">
                  <span className="badge bg-success">
                    <i className="fas fa-check me-1"></i>
                    Generated
                  </span>
                  <span className="badge bg-info">
                    <i className="fas fa-palette me-1"></i>
                    {invoice.templateName || `Template ${invoice.templateId || 1}`}
                  </span>
                </div>
              </div>
              <div className="invoice-details">
                <div className="detail-item">
                  <i className="fas fa-user text-primary me-2"></i>
                  <span className="detail-label">Client:</span>
                  <span className="detail-value">{invoice.billingTo || invoice.customerName}</span>
                </div>
                <div className="detail-item">
                  <i className="fas fa-calendar text-primary me-2"></i>
                  <span className="detail-label">Date:</span>
                  <span className="detail-value">
                    {new Date(invoice.invoiceDate).toLocaleDateString('en-IN')}
                  </span>
                </div>
                <div className="detail-item">
                  <i className="fas fa-rupee-sign text-success me-2"></i>
                  <span className="detail-label">Amount:</span>
                  <span className="detail-value amount">₹{invoice.grandTotal?.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <div className="action-buttons">
              <button 
                className="btn btn-outline-secondary"
                onClick={handleBackToDashboard}
                title="Back to Dashboard"
              >
                <i className="fas fa-arrow-left me-2"></i>
                Dashboard
              </button>
              <button 
                className="btn btn-outline-warning"
                onClick={handleEdit}
                title="Edit Invoice"
              >
                <i className="fas fa-edit me-2"></i>
                Edit
              </button>
              <button 
                className="btn btn-outline-success"
                onClick={handlePrint}
                title="Print Invoice"
              >
                <i className="fas fa-print me-2"></i>
                Print
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleDownloadPDF}
                title="Download PDF"
              >
                <i className="fas fa-download me-2"></i>
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Invoice Content */}
      <div className="invoice-content">
        <div className="container">
          <div className="invoice-wrapper">
            <div className="invoice-container" ref={componentRef}>
              {TemplateComponent && <TemplateComponent data={invoice} />}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="invoice-footer no-print">
        <div className="container">
          <div className="footer-content">
            <div className="footer-info">
              <div className="info-item">
                <i className="fas fa-fingerprint me-2"></i>
                <span>Invoice ID: {invoice.id}</span>
              </div>
              <div className="info-item">
                <i className="fas fa-clock me-2"></i>
                <span>Generated: {new Date(invoice.createdAt || invoice.invoiceDate).toLocaleString()}</span>
              </div>
            </div>
            <div className="footer-actions">
              <button 
                className="btn btn-sm btn-outline-info"
                onClick={() => {
                  const invoiceUrl = window.location.href;
                  navigator.clipboard.writeText(invoiceUrl);
                  alert('Invoice URL copied to clipboard!');
                }}
              >
                <i className="fas fa-link me-1"></i>
                Copy Link
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
