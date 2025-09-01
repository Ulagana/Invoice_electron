import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import NewInvoice from "./pages/NewInvoice";
import TemplateSelect from "./pages/TemplateSelect";
import Navbar from "./components/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
// import InvoiceForm from "./components/InvoiceForm";
import ViewInvoice from "./components/ViewInvoice";
import CompanyDetails from "./pages/Companydetails";
import BranchDetails from "./pages/Branchcompany";


function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<CompanyDetails />} />
          <Route path="/Branch" element={<BranchDetails />} />
          <Route path="/new-invoice" element={<NewInvoice />} />
          <Route path="/templates" element={<TemplateSelect />} />
          <Route path="/dashboards" element={<Dashboard />} />
          <Route path="/view-invoice/:id" element={<ViewInvoice />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
