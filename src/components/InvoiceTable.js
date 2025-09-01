  // import { useEffect, useState } from "react";

  // export default function InvoiceTable() {
  //     const [invoices, setInvoices] = useState([]);

  //     useEffect(() => {
  //         window?.db?.getInvoices()?.then(setInvoices);
  //     }, []);

  //     return (
  //         <table className="table table-striped">
  //             <thead>
  //                 <tr>
  //                     <th>ID</th>
  //                     <th>Title</th>
  //                     <th>Invoice</th>
  //                     <th>Created</th>
  //                 </tr>
  //             </thead>
  //             <tbody>
  //                 {invoices.map(inv => (
  //                     <tr key={inv.id}>
  //                         <td>{inv.id}</td>
  //                         <td>{inv.title}</td>
  //                         <td><a href={`file://${inv.filePath}`} target="_blank" rel="noreferrer">Open</a></td>
  //                         <td>{new Date(inv.createdAt).toLocaleString()}</td>
  //                     </tr>
  //                 ))}
  //             </tbody>
  //         </table>
  //     );
  // }


  import { useEffect, useState } from 'react';
  import { useNavigate } from 'react-router-dom';

  export default function InvoiceTable() {
    const navigate = useNavigate();
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      loadInvoices();
    }, []);

    const loadInvoices = async () => {
      try {
        setLoading(true);

        if (window.db) {
          // If using Electron's db
          const dbInvoices = await window.db.getAllInvoices();
          setInvoices(dbInvoices);
        } else {
          // Load from localStorage
          const savedInvoices = JSON.parse(localStorage.getItem('invoices')) || [];
          console.log('Loaded invoices from localStorage:', savedInvoices);
          setInvoices(savedInvoices);
        }
      } catch (error) {
        console.error("Error loading invoices:", error);
      } finally {
        setLoading(false);
      }
    };

    const viewInvoice = (invoice) => {
      navigate(`/view-invoice/${invoice.id}`, {
        state: { invoice } 
      });
    };

    const deleteInvoice = (invoiceId) => {
      if (window.confirm('Are you sure you want to delete this invoice?')) {
        try {
          if (window.db) {
            window.db.deleteInvoice(invoiceId);
          } else {
            const savedInvoices = JSON.parse(localStorage.getItem('invoices')) || [];
            const updatedInvoices = savedInvoices.filter(inv => inv.id !== invoiceId);
            localStorage.setItem('invoices', JSON.stringify(updatedInvoices));
            console.log('Updated invoices after deletion:', updatedInvoices);
          }
          loadInvoices(); // Reload the list
        } catch (error) {
          console.error("Error deleting invoice:", error);
        }
      }
    };

    const editInvoice = (invoice) => {
      navigate('/new-invoice', { 
        state: { editInvoice: invoice } 
      });
    };

    const duplicateInvoice = (invoice) => {
      const newInvoice = {
        ...invoice,
        id: Date.now().toString(36) + Math.random().toString(36).substr(2),
        invoiceNumber: `${invoice.invoiceNumber}-COPY`,
        invoiceDate: new Date().toISOString().split('T')[0],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const existingInvoices = JSON.parse(localStorage.getItem('invoices')) || [];
      existingInvoices.push(newInvoice);
      localStorage.setItem('invoices', JSON.stringify(existingInvoices));
      loadInvoices(); // Reload to show the duplicated invoice
    };

    if (loading) {
      return (
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2 text-muted">Loading invoices...</p>
        </div>
      );
    }

    if (invoices.length === 0) {
      return (
        <div className="text-center py-5">
          <div className="mb-4">
            <i className="fas fa-file-invoice fa-5x text-muted"></i>
          </div>
          <h4 className="text-muted mb-3">No invoices found</h4>
          <p className="text-muted mb-4">Create your first invoice to get started</p>
          <button 
            className="btn btn-primary btn-lg"
            onClick={() => navigate('/new-invoice')}
          >
            <i className="bi bi-plus me-2"></i>
            Create Your First Invoice
          </button>
        </div>
      );
    }

    return (
      <div className="invoice-table-container">
        <div className="card shadow-sm">
          <div className="card-header bg-light d-flex justify-content-between align-items-center">
            <div>
              <h6 className="mb-0">
                <i className="bi bi-list me-2"></i>
                All Invoices ({invoices.length})
              </h6>
            </div>
            <div className="d-flex gap-2">
              <button 
                className="btn btn-sm btn-outline-secondary"
                onClick={loadInvoices}
                title="Refresh"
              >
  <i class="bi bi-arrow-clockwise"></i>
              </button>
              <button 
                className="btn btn-sm btn-primary"
                onClick={() => navigate('/new-invoice')}
              >
                <i className="bi bi-plus me-1"></i>
                New Invoice
              </button>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col" className="text-center">#</th>
                  <th scope="col">Invoice Details</th>
                  <th scope="col">Client Information</th>
                  <th scope="col">Date & Amount</th>
                  <th scope="col">Template</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice, index) => (
                  <tr key={invoice.id}>
                    <td className="text-center">
                      <span className="badge bg-light text-dark">
                        {index + 1}
                      </span>
                    </td>
                    
                    <td>
                      <div>
                        <strong className="text-primary">
                          #{invoice.invoiceNumber}
                        </strong>
                        <br />
                        <small className="text-muted">
                          ID: {invoice.id?.substring(0, 8)}...
                        </small>
                      </div>
                    </td>
                    
                    <td>
                      <div>
                        <strong>{invoice.billingTo || invoice.customerName || 'N/A'}</strong>
                        {invoice.companyName && (
                          <>
                            <br />
                            <small className="text-muted">
                              from: {invoice.companyName}
                            </small>
                          </>
                        )}
                      </div>
                    </td>
                    
                    <td>
                      <div>
                        <small className="text-muted d-block">
                          <i className="bi bi-calendar me-1"></i>
                          {new Date(invoice.invoiceDate).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </small>
                        <strong className="text-success">
                          <i className="bi bi-rupee-sign me-1"></i>
                          {invoice.grandTotal?.toFixed(2) || '0.00'}
                        </strong>
                      </div>
                    </td>
                    
                    <td>
                      <span className="badge bg-info">
                        <i className="bi bi-palette me-1"></i>
                        {invoice.templateName || `Template ${invoice.templateId || 1}`}
                      </span>
                    </td>
                    
                    <td>
                      <span className="badge bg-success">
                        <i className="bi bi-check me-1"></i>
                        Generated
                      </span>
                    </td>
                    
                    <td>
                      <div className="btn-group btn-group-sm" role="group">
                        <button 
                          className="btn btn-outline-primary"
                          onClick={() => viewInvoice(invoice.id)}
                          title="View Invoice"
                        >
                          <i className="bi bi-eye"></i>
                        </button>
                        
                        {/* <button 
                          className="btn btn-outline-secondary"
                          onClick={() => editInvoice(invoice)}
                          title="Edit Invoice"
                        >
                          <i class="bi bi-pencil-square"></i>
                        </button> */}
                        
                        <button 
                          className="btn btn-outline-info"
                          onClick={() => duplicateInvoice(invoice)}
                          title="Duplicate Invoice"
                        >
                          <i className="bi bi-copy"></i>
                        </button>
                        
                        <button 
                          className="btn btn-outline-danger"
                          onClick={() => deleteInvoice(invoice.id)}
                          title="Delete Invoice"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card-footer bg-light">
            <div className="d-flex justify-content-between align-items-center">
              <small className="text-muted">
                Total: {invoices.length} invoice{invoices.length !== 1 ? 's' : ''}
              </small>
              <small className="text-muted">
                Total Value: ₹{invoices.reduce((sum, inv) => sum + (inv.grandTotal || 0), 0).toFixed(2)}
              </small>
            </div>
          </div>
        </div>

        {/* Debug section - remove in production */}
        <div className="mt-3">
          <details className="small text-muted">
            <summary>Debug: LocalStorage Data (Remove in production)</summary>
            <pre className="mt-2 p-2 bg-light rounded">
              {JSON.stringify(invoices, null, 2)}
            </pre>
          </details>
        </div>
      </div>
    );
  }

