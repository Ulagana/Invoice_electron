import   { useState,useRef } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";
import './style/invoice.css';

export default function InvoiceForm() {
  const navigate = useNavigate();
  const [logoPreview, setLogoPreview] = React.useState(null);
  const fileInputRef = useRef(null);


  const [form, setForm] = useState({
    businessName: "",
    website: "",
    email: "",
    logo: null,
    businessAddress: "",
    taxId: "",
    invoiceTitle: "",
    invoiceNumber: "",
    reference: "",
    invoiceDate: "",
    dueDate: "",
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    items: [
      {
        name: "",
        description: "",
        quantity: 1,
        amount: 0,
        total: 0
      }
    ],
    subtotal: 0,
    taxAmount: 0,
    grandTotal: 0
  });

  const handleItemChange = (index, e) => {
    const { name, value } = e.target;
    const newItems = [...form.items];
    newItems[index] = {
      ...newItems[index],
      [name]: name === 'quantity' || name === 'amount' ? parseFloat(value) || 0 : value
    };
    
    // Calculate item total
    newItems[index].total = newItems[index].quantity * newItems[index].amount;
    
    setForm(prev => ({
      ...prev,
      items: newItems,
      subtotal: newItems.reduce((sum, item) => sum + item.total, 0),
      taxAmount: newItems.reduce((sum, item) => sum + item.total, 0) * 0.1,
      grandTotal: newItems.reduce((sum, item) => sum + item.total, 0) * 1.1
    }));
  };
//   const handleLogoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (event) => {
//         setForm(prev => ({
//           ...prev,
//           logo: event.target.result // Store as base64
//         }));
//       };
//       reader.readAsDataURL(file);
//     }
//   };

const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        
        // Set preview image
        setLogoPreview(base64);
        
        // Update form with logo
        setForm(prev => ({
          ...prev,
          logo: base64
        }));
      };
      reader.readAsDataURL(file);
    }
  };
  
  

  const addItem = () => {
    setForm(prev => ({
      ...prev,
      items: [
        ...prev.items,
        {
          name: "",
          description: "",
          quantity: 1,
          amount: 0,
          total: 0
        }
      ]
    }));
  };

  const removeItem = (index) => {
    const newItems = form.items.filter((_, i) => i !== index);
    setForm(prev => ({
      ...prev,
      items: newItems,
      subtotal: newItems.reduce((sum, item) => sum + item.total, 0),
      taxAmount: newItems.reduce((sum, item) => sum + item.total, 0) * 0.1,
      grandTotal: newItems.reduce((sum, item) => sum + item.total, 0) * 1.1
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

//   const handleGenerate = () => {
//     // Validate required fields before proceeding
//     if (!validateForm()) {
//       return;
//     }
    
//     // Navigate to templates page with form data
//     navigate("/templates", { 
//       state: { 
//         invoiceData: form,
//         timestamp: new Date().toISOString() // Add timestamp for unique key
//       } 
//     });
//   };
const handleGenerate = () => {
    if (!validateForm()) {
      return;
    }
    
    // Store in localStorage before navigation
    localStorage.setItem('currentInvoice', JSON.stringify(form));
    
    navigate("/templates", { 
      state: { 
        form: form, // Consistent property name
        timestamp: new Date().toISOString()
      } 
    });
  };

  const validateForm = () => {
    const requiredFields = [
      'businessName', 'email', 'businessAddress', 'taxId',
      'invoiceTitle', 'invoiceNumber', 'invoiceDate', 'dueDate',
      'customerName', 'customerAddress'
    ];
    
    for (const field of requiredFields) {
      if (!form[field]) {
        alert(`Please fill in the required field: ${field}`);
        return false;
      }
    }
    
    // Validate items
    for (const item of form.items) {
      if (!item.name || item.quantity <= 0 || item.amount <= 0) {
        alert("Please fill in all item fields with valid values");
        return false;
      }
    }
    
    return true;
  };

  return (
    <div>
      {/* <h4>New Invoice</h4> */}
      <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                {/* Business Information */}
                <div className="mb-3 text-center d-none">
  <label htmlFor="logo" className="form-label">Company Logo</label>

  {/* Hidden File Input */}
  <input 
    type="file" 
    id="logo"
    accept="image/*"
    onChange={handleLogoUpload}
    style={{ display: 'none' }} // hide the default input
    ref={fileInputRef}
  />

  {/* Clickable Circular Upload/Preview */}
  <div 
    onClick={() => fileInputRef.current.click()}
    style={{
      width: '120px',
      height: '120px',
      margin: '0 auto',
      borderRadius: '50%',
      border: '2px dashed #bbb',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      backgroundColor: '#f9f9f9',
      position: 'relative',
    }}
  >
    {logoPreview ? (
      <img 
        src={logoPreview} 
        alt="Logo Preview" 
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
    ) : (
      <span style={{ color: '#999' }}>Click to upload</span>
    )}
  </div>
                    </div>


                <div className="col-md-6">
                  <div className="form-section mb-4">
                    <h3 className="mb-3"><i className="fas fa-building me-2"></i>Your Business Information</h3>
                    <div className="mb-3">
                        <label htmlFor="logo" className="form-label">Company Logo</label>
                        <input 
                            type="file" 
                            className="form-control" 
                            id="logo"
                            accept="image/*"
                            onChange={handleLogoUpload}
                        />
                        </div>
                    <div className="mb-3">
                      <label htmlFor="businessName" className="form-label">Business Name</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="businessName" 
                        name="businessName"
                        value={form.businessName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="website" className="form-label">Website</label>
                      <input 
                        type="url" 
                        className="form-control" 
                        id="website" 
                        name="website"
                        value={form.website}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">Email</label>
                      <input 
                        type="email" 
                        className="form-control" 
                        id="email" 
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    {/* <div className="mb-3">
                      <label htmlFor="phone" className="form-label">Phone</label>
                      <input 
                        type="tel" 
                        className="form-control" 
                        id="phone" 
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                      />
                    </div> */}
                    <div className="mb-3">
                      <label htmlFor="businessAddress" className="form-label">Business Address</label>
                      <textarea 
                        className="form-control" 
                        id="businessAddress" 
                        name="businessAddress"
                        rows="2" 
                        value={form.businessAddress}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                    <div className="mb-3">
                      <label htmlFor="taxId" className="form-label">TAX ID</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="taxId" 
                        name="taxId"
                        value={form.taxId}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>
                
                {/* Invoice Details */}
                <div className="col-md-6">
                  <div className="form-section mb-4">
                    <h3 className="mb-3"><i className="fas fa-receipt me-2"></i>Invoice Details</h3>
                    <div className="mb-3">
                      <label htmlFor="invoiceTitle" className="form-label">Subject</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="invoiceTitle" 
                        name="invoiceTitle"
                        value={form.invoiceTitle}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="invoiceNumber" className="form-label">Invoice Number</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="invoiceNumber" 
                        name="invoiceNumber"
                        value={form.invoiceNumber}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="reference" className="form-label">Reference</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="reference" 
                        name="reference"
                        value={form.reference}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="invoiceDate" className="form-label">Invoice Date</label>
                      <input 
                        type="date" 
                        className="form-control" 
                        id="invoiceDate" 
                        name="invoiceDate"
                        value={form.invoiceDate}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="dueDate" className="form-label">Due Date</label>
                      <input 
                        type="date" 
                        className="form-control" 
                        id="dueDate" 
                        name="dueDate"
                        value={form.dueDate}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Customer Information */}
              <div className="form-section mb-4">
                <h3 className="mb-3"><i className="fas fa-user-tie me-2"></i>Billed To</h3>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="customerName" className="form-label">Company Name</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="customerName" 
                        name="customerName"
                        value={form.customerName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="customerPhone" className="form-label">Phone</label>
                      <input 
                        type="tel" 
                        className="form-control" 
                        id="customerPhone" 
                        name="customerPhone"
                        value={form.customerPhone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="mb-3">
                      <label htmlFor="customerAddress" className="form-label">Company Address</label>
                      <textarea 
                        className="form-control" 
                        id="customerAddress" 
                        name="customerAddress"
                        rows="2" 
                        value={form.customerAddress}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Items */}
              <div className="form-section mb-4">
                <h3 className="mb-3"><i className="fas fa-list me-2"></i>Items</h3>
                <div className="table-responsive">
                  <table className="items-table table table-bordered">
                    <thead>
                      <tr>
                        <th className="item-name-col">Item Name</th>
                        <th className="item-desc-col">Description</th>
                        <th className="item-qty-col">QTY</th>
                        <th className="item-amount-col">Amount</th>
                        <th className="item-total-col">Total</th>
                        <th className="item-action-col">Action</th>
                      </tr>
                    </thead>
                    <tbody id="itemsList">
                      {form.items.map((item, index) => (
                        <tr key={index}>
                          <td>
                            <input
                              type="text"
                              className="form-control"
                              name="name"
                              value={item.name}
                              onChange={(e) => handleItemChange(index, e)}
                              required
                            />
                          </td>
                          <td>
                            <input
                              type="text"
                              className="form-control"
                              name="description"
                              value={item.description}
                              onChange={(e) => handleItemChange(index, e)}
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              className="form-control"
                              name="quantity"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => handleItemChange(index, e)}
                              required
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              className="form-control"
                              name="amount"
                              min="0"
                              step="0.01"
                              value={item.amount}
                              onChange={(e) => handleItemChange(index, e)}
                              required
                            />
                          </td>
                          <td>
                            <input
                              type="text"
                              className="form-control"
                              value={`$${item.total.toFixed(2)}`}
                              readOnly
                            />
                          </td>
                          <td>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => removeItem(index)}
                              disabled={form.items.length <= 1}
                            >
                              <i class="bi bi-trash-fill"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button 
                  type="button" 
                  className="btn btn-primary mt-3" 
                  onClick={addItem}
                >
                  <i className="fas fa-plus me-2"></i>Add Item
                </button>
              </div>
              
              {/* Totals */}
              <div className="total-display card">
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <span>Subtotal:</span>
                    <span id="subtotal">${form.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Tax (10%):</span>
                    <span id="taxAmount">${form.taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="d-flex justify-content-between grand-total pt-2 mt-2">
                    <span>Total (USD):</span>
                    <span id="grandTotal">${form.grandTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* <div className="modal-footer">
                <button type="button" className="btn btn-secondary" >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Generate Invoice
                </button>
              </div> */}
            </form>
            <div className="modal-footer mt-3 mb-5">
      <button className="btn btn-secondary me-2" onClick={() => navigate("/")}>Cancel</button>
      <button className="btn btn-success" onClick={handleGenerate}>Generate Invoice</button>
    </div></div>
    </div>
  );
}
