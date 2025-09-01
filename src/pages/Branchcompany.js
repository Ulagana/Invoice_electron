import React, { useState, useEffect, useCallback } from "react";

// import React, { useState, useEffect } from "react";

export default function BranchDetails() {
  const [companies, setCompanies] = useState([]);
  const [branches, setBranches] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [filteredBranches, setFilteredBranches] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    id: "",
    companyId: "",
    branchName: "",
    location: "",
    address: "",
    email: "",
    phone: "",
    status: "Active",
    manager: "",
    establishedDate: ""
  });

  // Load data from localStorage - only on mount
  useEffect(() => {
    const loadData = () => {
      try {
        const storedCompanies = localStorage.getItem("companies");
        const storedBranches = localStorage.getItem("branches");
        
        if (storedCompanies) {
          const parsedCompanies = JSON.parse(storedCompanies);
          if (Array.isArray(parsedCompanies)) {
            setCompanies(parsedCompanies);
          }
        }
        
        if (storedBranches) {
          const parsedBranches = JSON.parse(storedBranches);
          if (Array.isArray(parsedBranches)) {
            setBranches(parsedBranches);
          }
        }
      } catch (error) {
        console.error("Error loading data from localStorage:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []); // Empty dependency array - only run once on mount

  // Save branches to localStorage with debouncing
  const saveBranchesToStorage = useCallback((branchData) => {
    if (!Array.isArray(branchData)) return;
    
    try {
      // Only save if we have valid data
      if (branchData.length > 0 || 
          (localStorage.getItem("branches") && 
           JSON.parse(localStorage.getItem("branches")).length === 0)) {
        localStorage.setItem("branches", JSON.stringify(branchData));
      }
    } catch (error) {
      console.error("Error saving branches to localStorage:", error);
    }
  }, []);

  // Use a separate effect for saving with debouncing
  useEffect(() => {
    if (!isLoading) {
      const timeoutId = setTimeout(() => {
        saveBranchesToStorage(branches);
      }, 500); // Debounce for 500ms

      return () => clearTimeout(timeoutId);
    }
  }, [branches, isLoading, saveBranchesToStorage]);

  // Filter branches when company is selected or search/filter changes
  useEffect(() => {
    if (selectedCompany) {
      let companyBranches = branches.filter(
        branch => branch.companyId === selectedCompany.id
      );

      // Apply search filter
      if (searchTerm) {
        companyBranches = companyBranches.filter(branch =>
          branch.branchName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          branch.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          branch.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
          branch.manager.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      // Apply status filter
      if (filterStatus !== "all") {
        companyBranches = companyBranches.filter(branch => 
          branch.status.toLowerCase() === filterStatus.toLowerCase()
        );
      }

      setFilteredBranches(companyBranches);
    } else {
      setFilteredBranches([]);
    }
  }, [selectedCompany, branches, searchTerm, filterStatus]);

  const handleCompanySelect = (company) => {
    if (selectedCompany?.id === company.id) {
      setSelectedCompany(null);
      setFormData({ ...formData, companyId: "" });
      setSearchTerm("");
      setFilterStatus("all");
    } else {
      setSelectedCompany(company);
      setFormData({ ...formData, companyId: company.id });
      setSearchTerm("");
      setFilterStatus("all");
    }
  };

  const generateUniqueId = () => {
    return 'branch_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const required = ['branchName', 'location', 'address', 'email', 'phone'];
    for (let field of required) {
      if (!formData[field].trim()) {
        alert(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return false;
      }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address');
      return false;
    }

    // Phone validation (basic)
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(formData.phone)) {
      alert('Please enter a valid phone number');
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      if (editMode) {
        // Update existing branch
        setBranches(prevBranches => {
          const updatedBranches = prevBranches.map(branch =>
            branch.id === formData.id 
              ? { ...formData, updatedAt: new Date().toISOString() } 
              : branch
          );
          return updatedBranches;
        });
      } else {
        // Add new branch
        const newBranch = {
          ...formData,
          id: generateUniqueId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        
        setBranches(prevBranches => [...prevBranches, newBranch]);
        
        // Update company branch count
        setCompanies(prevCompanies => {
          const updatedCompanies = prevCompanies.map(comp => {
            if (comp.id === selectedCompany.id) {
              return { ...comp, noOfBranches: (comp.noOfBranches || 0) + 1 };
            }
            return comp;
          });
          localStorage.setItem("companies", JSON.stringify(updatedCompanies));
          return updatedCompanies;
        });
      }
      
      resetForm();
      setShowModal(false);
    } catch (error) {
      console.error('Error saving branch:', error);
      alert('Error saving branch. Please try again.');
    }
  };

  const handleEdit = (branch) => {
    setFormData(branch);
    setEditMode(true);
    setShowModal(true);
  };

  const handleDelete = (branchId) => {
    const branch = branches.find(b => b.id === branchId);
    if (!branch) return;

    if (window.confirm(`Are you sure you want to delete "${branch.branchName}" branch?`)) {
      try {
        setBranches(prevBranches => {
          const filteredBranches = prevBranches.filter(b => b.id !== branchId);
          return filteredBranches;
        });
        
        // Update company branch count
        setCompanies(prevCompanies => {
          const updatedCompanies = prevCompanies.map(comp => {
            if (comp.id === branch.companyId) {
              return { ...comp, noOfBranches: Math.max(0, (comp.noOfBranches || 0) - 1) };
            }
            return comp;
          });
          localStorage.setItem("companies", JSON.stringify(updatedCompanies));
          return updatedCompanies;
        });
      } catch (error) {
        console.error('Error deleting branch:', error);
        alert('Error deleting branch. Please try again.');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      id: "",
      companyId: selectedCompany?.id || "",
      branchName: "",
      location: "",
      address: "",
      email: "",
      phone: "",
      status: "Active",
      manager: "",
      establishedDate: ""
    });
    setEditMode(false);
  };

  const openAddModal = () => {
    if (!selectedCompany) {
      alert("Please select a company first");
      return;
    }
    resetForm();
    setShowModal(true);
  };

  const exportBranchData = () => {
    if (!selectedCompany || filteredBranches.length === 0) {
      alert("No data to export");
      return;
    }

    const dataStr = JSON.stringify(filteredBranches, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${selectedCompany.companyName}_branches.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="container-fluid mt-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="container-fluid mt-4">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Branch Management</h2>
          <p className="text-muted mb-0">Manage company branches and locations</p>
        </div>
        {/* <div className="d-flex gap-2">
          {selectedCompany && filteredBranches.length > 0 && (
            <button className="btn btn-outline-success" onClick={exportBranchData}>
              <i className="bi bi-download me-2"></i>
              Export Data
            </button>
          )}
          <button
            className="btn btn-primary"
            onClick={openAddModal}
            disabled={!selectedCompany}
          >
            <i className="bi bi-plus-circle me-2"></i>
            Add Branch
          </button>
        </div> */}
      </div>
      
      <div className="row g-4">
        {/* Company List Column */}
        <div className="col-lg-5">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-primary text-white">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <i className="bi bi-building me-2"></i>
                  Companies ({companies.length})
                </h5>
                {selectedCompany && (
                  <button
                    className="btn btn-sm btn-light"
                    onClick={() => handleCompanySelect(selectedCompany)}
                    title="Clear selection"
                  >
                    <i className="bi bi-x-circle"></i>
                  </button>
                )}
              </div>
            </div>
            
            <div className="card-body p-0" style={{ height: "calc(100vh - 200px)", overflowY: "auto" }}>
              {companies.length === 0 ? (
                <div className="text-center text-muted py-5">
                  <i className="bi bi-building" style={{ fontSize: "48px" }}></i>
                  <p className="mt-2">No companies found</p>
                  <small>Add companies from the Company Details page</small>
                </div>
              ) : (
                <div className="list-group list-group-flush">
                  {companies.map((company) => (
                    <div
                      key={company.id}
                      className={`list-group-item list-group-item-action company-item ${
                        selectedCompany?.id === company.id ? "active" : ""
                      }`}
                      onClick={() => handleCompanySelect(company)}
                      style={{ cursor: "pointer" }}
                    >      
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                          {company.logo ? (
                            <img
                              src={company.logo}
                              alt={company.companyName}
                              className="rounded-circle me-3 company-logo"
                              style={{
                                width: "45px",
                                height: "45px",
                                objectFit: "cover"
                              }}
                            />
                          ) : (
                            <div
                              className="d-flex align-items-center justify-content-center bg-secondary bg-opacity-10 rounded-circle me-3"
                              style={{ width: "45px", height: "45px" }}
                            >
                              <i className="bi bi-building text-muted"></i>
                            </div>
                          )}
                          <div className="text-start">
                            <h6 className="mb-1 company-name">{company.companyName}</h6>
                            <small className={selectedCompany?.id === company.id ? "text-white-50" : "text-muted"}>
                              <i className="bi bi-geo-alt-fill me-1"></i>
                              {company.location}
                            </small>
                          </div>
                        </div>
                        <div className="d-flex align-items-center">
                          <span className={`badge rounded-pill ${
                            selectedCompany?.id === company.id ? "bg-white text-primary" : "bg-primary"
                          }`}>
                            {company.noOfBranches || 0}
                          </span>
                          {selectedCompany?.id === company.id && (
                            <i className="bi bi-check-circle-fill ms-2 text-white"></i>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Branch List Column */}
        <div className="col-lg-7">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-success text-white">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <i className="bi bi-shop me-2"></i>
                  {selectedCompany ? `${selectedCompany.companyName} - Branches` : 'Branch List'}
                  {selectedCompany && (
                    <span className="badge bg-white text-success ms-2">
                      {filteredBranches.length}
                    </span>
                  )}
                </h5>
                <button
                  className="btn btn-light btn-sm"
                  onClick={openAddModal}
                  disabled={!selectedCompany}
                >
                  <i className="bi bi-plus-circle me-1"></i>
                  Add Branch
                </button>
              </div>
            </div>

            {/* Search and Filter Bar */}
            {selectedCompany && (
              <div className="card-body border-bottom pb-3">
                <div className="row g-2">
                  <div className="col-md-8">
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="bi bi-search"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search branches..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <select
                      className="form-select"
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            <div className="card-body" style={{ height: "calc(100vh - 300px)", overflowY: "auto" }}>
              {selectedCompany ? (
                filteredBranches.length > 0 ? (
                  <div className="row g-3">
                    {filteredBranches.map((branch, index) => (
                      <div key={branch.id} className="col-12">
                        <div className="card border branch-card h-100">
                          <div className="card-body">
                            <div className="d-flex justify-content-between align-items-start">
                              <div className="flex-grow-1">
                                <div className="d-flex align-items-center mb-2">
                                  <span className="badge bg-primary me-2">#{index + 1}</span>
                                  <h6 className="mb-0 branch-title">{branch.branchName}</h6>
                                  <span
                                    className={`badge ms-auto ${
                                      branch.status === "Active" ? "bg-success" : "bg-danger"
                                    }`}
                                  >
                                    {branch.status}
                                  </span>
                                </div>
                                
                                <p className="mb-2 text-muted">
                                  <i className="bi bi-geo-alt-fill me-1 text-primary"></i>
                                  <strong>{branch.location}</strong>
                                </p>
                                
                                <p className="mb-2 text-muted small">
                                  <i className="bi bi-house-fill me-1"></i>
                                  {branch.address}
                                </p>
                                
                                <div className="row g-2 mt-2">
                                  <div className="col-sm-6">
                                    <small className="text-muted d-block">
                                      <i className="bi bi-envelope-fill me-1 text-info"></i>
                                      {branch.email}
                                    </small>
                                  </div>
                                  <div className="col-sm-6">
                                    <small className="text-muted d-block">
                                      <i className="bi bi-telephone-fill me-1 text-warning"></i>
                                      {branch.phone}
                                    </small>
                                  </div>
                                  {branch.manager && (
                                    <div className="col-sm-6">
                                      <small className="text-muted d-block">
                                        <i className="bi bi-person-fill me-1 text-success"></i>
                                        {branch.manager}
                                      </small>
                                    </div>
                                  )}
                                  {branch.establishedDate && (
                                    <div className="col-sm-6">
                                      <small className="text-muted d-block">
                                        <i className="bi bi-calendar-fill me-1 text-secondary"></i>
                                        {new Date(branch.establishedDate).toLocaleDateString()}
                                      </small>
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                              <div className="d-flex flex-column align-items-end ms-3">
                                <div className="btn-group btn-group-sm mb-2">
                                  <button
                                    className="btn btn-outline-primary"
                                    onClick={() => handleEdit(branch)}
                                    title="Edit Branch"
                                  >
                                    <i className="bi bi-pencil"></i>
                                  </button>
                                  <button
                                    className="btn btn-outline-danger"
                                    onClick={() => handleDelete(branch.id)}
                                    title="Delete Branch"
                                  >
                                    <i className="bi bi-trash"></i>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center text-muted py-5">
                    <i className="bi bi-shop" style={{ fontSize: "48px" }}></i>
                    <p className="mt-3">
                      {searchTerm || filterStatus !== "all" 
                        ? "No branches found matching your criteria" 
                        : `No branches found for ${selectedCompany.companyName}`
                      }
                    </p>
                    {(!searchTerm && filterStatus === "all") && (
                      <button className="btn btn-success" onClick={openAddModal}>
                        <i className="bi bi-plus-circle me-2"></i>
                        Add First Branch
                      </button>
                    )}
                  </div>
                )
              ) : (
                <div className="text-center text-muted py-5">
                  <i className="bi bi-arrow-left" style={{ fontSize: "48px" }}></i>
                  <p className="mt-3">Select a company from the list to view its branches</p>
                  <small>Click on any company to see branch details</small>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <>
          <div className="modal show fade d-block" tabIndex="-1">
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <form onSubmit={handleSubmit}>
                  <div className="modal-header">
                    <h5 className="modal-title">
                      <i className={`bi ${editMode ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
                      {editMode ? "Edit Branch" : "Add New Branch"}
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setShowModal(false)}
                    ></button>
                  </div>
                  <div className="modal-body">
                    <div className="mb-4 p-3 bg-light rounded">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-building-fill text-primary me-2"></i>
                        <strong>Company:</strong>
                        <span className="ms-2">{selectedCompany?.companyName}</span>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          Branch Name <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          name="branchName"
                          className="form-control"
                          value={formData.branchName}
                          onChange={handleInputChange}
                          required
                          placeholder="e.g., Main Branch, Downtown Office"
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
                        placeholder="Enter complete branch address"
                      ></textarea>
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
                          placeholder="branch@example.com"
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          Phone <span className="text-danger">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          className="form-control"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Branch Manager</label>
                        <input
                          type="text"
                          name="manager"
                          className="form-control"
                          value={formData.manager}
                          onChange={handleInputChange}
                          placeholder="Manager Name"
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Established Date</label>
                        <input
                          type="date"
                          name="establishedDate"
                          className="form-control"
                          value={formData.establishedDate}
                          onChange={handleInputChange}
                        />
                      </div>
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
                    <button type="submit" className="btn btn-success">
                      <i className={`bi ${editMode ? 'bi-check-circle' : 'bi-save'} me-2`}></i>
                      {editMode ? "Update Branch" : "Save Branch"}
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
