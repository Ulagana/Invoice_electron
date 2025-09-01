import React, { useState, useEffect } from "react";

export default function CompanyDetails() {
  const [companies, setCompanies] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    logo: "",
    companyName: "",
    gst: "",
    tan: "",
    din: "",
    email: "",
    location: "",
    phone1: "",
    phone2: "",
    address: "",
    status: "Active",
    noOfBranches: 0,
  });

  // Load companies from localStorage on component mount
  useEffect(() => {
    const storedCompanies = JSON.parse(localStorage.getItem("companies") || "[]");
    setCompanies(storedCompanies);
  }, []);

  // Save companies to localStorage whenever they change
  useEffect(() => {
    if (companies.length > 0) {
      localStorage.setItem("companies", JSON.stringify(companies));
    }
  }, [companies]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData({ ...formData, logo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const generateUniqueId = () => {
    return 'comp_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editMode) {
      // Update existing company
      const updatedCompanies = companies.map(company =>
        company.id === formData.id ? { ...formData } : company
      );
      setCompanies(updatedCompanies);
    } else {
      // Add new company
      const newCompany = {
        ...formData,
        id: generateUniqueId(),
        noOfBranches: 0
      };
      setCompanies([...companies, newCompany]);
    }

    resetForm();
    setShowModal(false);
  };

  const resetForm = () => {
    setFormData({
      id: "",
      logo: "",
      companyName: "",
      gst: "",
      tan: "",
      din: "",
      email: "",
      location: "",
      phone1: "",
      phone2: "",
      address: "",
      status: "Active",
      noOfBranches: 0,
    });
    setEditMode(false);
    setSelectedCompany(null);
  };

  const handleEdit = (company) => {
    setFormData(company);
    setEditMode(true);
    setSelectedCompany(company);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
      // Delete company
      const filteredCompanies = companies.filter(company => company.id !== id);
      setCompanies(filteredCompanies);
      
      // Also delete associated branches
      const branches = JSON.parse(localStorage.getItem("branches") || "[]");
      const filteredBranches = branches.filter(branch => branch.companyId !== id);
      localStorage.setItem("branches", JSON.stringify(filteredBranches));
    }
  };

  const openAddModal = () => {
    resetForm();
    setShowModal(true);
  };

  return (
    <div className="container mt-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Company Details</h2>
        <button className="btn btn-primary" onClick={openAddModal}>
          <i className="bi bi-plus-circle me-2"></i>
          Add Company
        </button>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-hover">
          <thead className="table-info ">
            <tr className="text-center">
              <th>Logo</th>
              <th>Company Name</th>
              <th>GST</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Location</th>
              <th>Status</th>
              <th>Branches</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {companies.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-center py-4">
                  <i className="bi bi-building me-2"></i>
                  No companies found. Click "Add Company" to create one.
                </td>
              </tr>
            ) : (
              companies.map((company) => (
                <tr key={company.id} className="text-center">
                  <td >
                    {company.logo ? (
                      <img
                        src={company.logo}
                        alt="Logo"
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "50%",
                          objectFit: "cover"
                        }}
                      />
                    ) : (
                      <div 
                        className="d-flex align-items-center text-center justify-content-center  rounded-circle"
                        style={{ width: "50px", height: "50px",backgroundColor:'white' }}
                      >
                        <i className="bi bi-building text-muted"></i>
                      </div>
                    )}
                  </td>
                  <td >{company.companyName}</td>
                  <td>{company.gst}</td>
                  <td >{company.email}</td>
                  <td >{company.phone1}</td>
                  <td >{company.location}</td>
                  <td >
                    <span
                      className={`badge ${
                        company.status === "Active" ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {company.status}
                    </span>
                  </td>
                  <td >
                    <span className="badge bg-info">
                      {company.noOfBranches || 0}
                    </span>
                  </td>
                  <td>
                    <div className="btn-group btn-group-sm" role="group">
                      <button 
                        className="btn btn-outline-primary"
                        onClick={() => handleEdit(company)}
                        title="Edit"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button 
                        className="btn btn-outline-danger"
                        onClick={() => handleDelete(company.id)}
                        title="Delete"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal (Bootstrap native) */}
      {showModal && (
        <>
          <div className="modal show fade d-block" tabIndex="-1">
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <form onSubmit={handleSubmit}>
                  <div className="modal-header">
                    <h5 className="modal-title">
                      {editMode ? "Edit Company" : "Add Company"}
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setShowModal(false)}
                    ></button>
                  </div>
                  <div className="modal-body">
                    {/* Logo Upload Section */}
                    <div className="text-center mb-4">
                      <div className="d-flex flex-column align-items-center">
                        <div
                          className="rounded-circle border border-3 d-flex align-items-center justify-content-center mb-3"
                          style={{ 
                            width: "120px", 
                            height: "120px", 
                            overflow: "hidden",
                            backgroundColor: "#f8f9fa"
                          }}
                        >
                          {formData.logo ? (
                            <img
                              src={formData.logo}
                              alt="Logo"
                              style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                          ) : (
                            <i className="bi bi-building" style={{ fontSize: "48px", color: "#6c757d" }}></i>
                          )}
                        </div>
                        <div>
                          <label className="btn btn-sm btn-outline-primary">
                            <i className="bi bi-upload me-2"></i>
                            Upload Logo
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleLogoUpload}
                              className="d-none"
                            />
                          </label>
                          {formData.logo && (
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger ms-2"
                              onClick={() => setFormData({ ...formData, logo: "" })}
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Form fields */}
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          Company Name <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          name="companyName"
                          className="form-control"
                          value={formData.companyName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          GST <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          name="gst"
                          className="form-control"
                          value={formData.gst}
                          onChange={handleInputChange}
                          required
                          placeholder="e.g., 29GGGGG1314R9Z6"
                        />
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">TAN</label>
                        <input
                          type="text"
                          name="tan"
                          className="form-control"
                          value={formData.tan}
                          onChange={handleInputChange}
                          placeholder="e.g., DELS12345F"
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">DIN</label>
                        <input
                          type="text"
                          name="din"
                          className="form-control"
                          value={formData.din}
                          onChange={handleInputChange}
                          placeholder="e.g., 12345678"
                        />
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          Email <span className="text-danger">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="company@example.com"
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          Location <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          name="location"
                          className="form-control"
                          value={formData.location}
                          onChange={handleInputChange}
                          required
                          placeholder="City, State"
                        />
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          Phone 1 <span className="text-danger">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone1"
                          className="form-control"
                          value={formData.phone1}
                          onChange={handleInputChange}
                          required
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Phone 2</label>
                        <input
                          type="tel"
                          name="phone2"
                          className="form-control"
                          value={formData.phone2}
                          onChange={handleInputChange}
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">
                        Address <span className="text-danger">*</span>
                      </label>
                      <textarea
                        name="address"
                        rows="3"
                        className="form-control"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter complete address"
                      ></textarea>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Status</label>
                      <select
                        name="status"
                        className="form-select"
                        value={formData.status}
                        onChange={handleInputChange}
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setShowModal(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      <i className={`bi ${editMode ? 'bi-check-circle' : 'bi-save'} me-2`}></i>
                      {editMode ? "Update Company" : "Save Company"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </div>
  );
}
