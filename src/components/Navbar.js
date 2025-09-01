import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg no-print navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          Invoice App
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/Dashboard">
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Branch">
              Branch 
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/templates">
                Templates
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;


{/* const data = {
    businessName: '',
    website: '',
    email: '',
    phone: '',
    logo:'',
    businessAddress: '',
    taxId: '',
    invoiceTitle: '',
    invoiceNumber: '',
    reference: '',
    invoiceDate: '',
    dueDate: '',
    customerName: '',
    customerPhone: '',
    customerAddress: '',
    items: [{ name: '', description: '', quantity: 1, amount: 0, total: 0 }],
    subtotal: 0,
    taxAmount: 0,
    grandTotal: 0,
    ...invoiceData
  };*/}
