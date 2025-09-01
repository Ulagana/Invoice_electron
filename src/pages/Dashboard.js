import { Link } from "react-router-dom";
import InvoiceTable from "../components/InvoiceTable";

export default function Dashboard() {
  return (
    <div className="container-fluid py-4">
      {/* Dashboard Header */}
      <div className="row mb-4">
        <div className="col">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2 className="mb-1">
                <i className="fas fa-tachometer-alt me-2 text-primary"></i>
                Invoice Dashboard
              </h2>
              <p className="text-muted mb-0">Manage and track all your invoices</p>
            </div>
            <div className="d-flex gap-2">
              <Link 
                to="/templates" 
                className="btn btn-outline-secondary"
                title="View Templates"
              >
                <i className="bi bi-palette me-2"></i>
                Templates
              </Link>
              <Link 
                to="/new-invoice" 
                className="btn btn-primary btn-lg"
              >
                <i className="bi bi-plus me-2"></i>
                Create Invoice
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h6 className="card-title">Total Invoices</h6>
                  <h4 className="mb-0">
                    {JSON.parse(localStorage.getItem('invoices') || '[]').length}
                  </h4>
                </div>
                <div className="align-self-center">
                  <i className="bi bi-file-invoice fa-2x opacity-75"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-3">
          <div className="card bg-success text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h6 className="card-title">Total Value</h6>
                  <h4 className="mb-0">
                    ₹{JSON.parse(localStorage.getItem('invoices') || '[]')
                      .reduce((sum, inv) => sum + (inv.grandTotal || 0), 0)
                      .toFixed(2)}
                  </h4>
                </div>
                <div className="align-self-center">
                  <i className="bi bi-rupee-sign fa-2x opacity-75"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h6 className="card-title">This Month</h6>
                  <h4 className="mb-0">
                    {JSON.parse(localStorage.getItem('invoices') || '[]')
                      .filter(inv => {
                        const invoiceDate = new Date(inv.invoiceDate);
                        const now = new Date();
                        return invoiceDate.getMonth() === now.getMonth() && 
                               invoiceDate.getFullYear() === now.getFullYear();
                      }).length}
                  </h4>
                </div>
                <div className="align-self-center">
                  <i className="bi bi-calendar fa-2x opacity-75"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-3">
          <div className="card bg-warning text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h6 className="card-title">Templates</h6>
                  <h4 className="mb-0">6</h4>
                </div>
                <div className="align-self-center">
                  <i className="bi bi-palette fa-2x opacity-75"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Invoice Table */}
      <div className="row">
        <div className="col">
          <InvoiceTable />
        </div>
      </div>
    </div>
  );
}
