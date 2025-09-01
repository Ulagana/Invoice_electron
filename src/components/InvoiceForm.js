import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import './style/invoice.css';

export default function ProfessionalInvoiceForm() {
  const navigate = useNavigate();
  const [logoPreview, setLogoPreview] = useState(null);
  const fileInputRef = useRef(null);

  // State codes mapping
  const STATE_CODES = {
    '01': 'JAMMU AND KASHMIR',
    '02': 'HIMACHAL PRADESH',
    '03': 'PUNJAB',
    '04': 'CHANDIGARH',
    '05': 'UTTARAKHAND',
    '06': 'HARYANA',
    '07': 'DELHI',
    '08': 'RAJASTHAN',
    '09': 'UTTAR PRADESH',
    '10': 'BIHAR',
    '11': 'SIKKIM',
    '12': 'ARUNACHAL PRADESH',
    '13': 'NAGALAND',
    '14': 'MANIPUR',
    '15': 'MIZORAM',
    '16': 'TRIPURA',
    '17': 'MEGHALAYA',
    '18': 'ASSAM',
    '19': 'WEST BENGAL',
    '20': 'JHARKHAND',
    '21': 'ODISHA',
    '22': 'CHATTISGARH',
    '23': 'MADHYA PRADESH',
    '24': 'GUJARAT',
    '26': 'DADRA AND NAGAR HAVELI AND DAMAN AND DIU',
    '27': 'MAHARASHTRA',
    '28': 'ANDHRA PRADESH (BEFORE DIVISION)',
    '29': 'KARNATAKA',
    '30': 'GOA',
    '31': 'LAKSHADWEEP',
    '32': 'KERALA',
    '33': 'TAMIL NADU',
    '34': 'PUDUCHERRY',
    '35': 'ANDAMAN AND NICOBAR ISLANDS',
    '36': 'TELANGANA',
    '37': 'ANDHRA PRADESH (NEWLY ADDED)',
    '38': 'LADAKH',
    '97': 'OTHER TERRITORY',
    '99': 'CENTRE JURISDICTION'
  };

  // Default terms and conditions options
  const defaultTermsOptions = [
    "Payment due within 30 days of invoice date",
    "Payment due within 15 days of invoice date", 
    "Payment due within 7 days of invoice date",
    "Payment due immediately upon receipt",
    "Late payment charges may apply after due date",
    "All disputes must be reported within 5 days of invoice receipt",
    "Goods once sold will not be taken back",
    "Subject to local jurisdiction only",
    "Interest @18% per annum will be charged on delayed payments",
    "This is a computer generated invoice and does not require signature"
  ];

  const [form, setForm] = useState({
    // Company Details
    companyName: "",
    companyAddress: "",
    companyContact: "",
    companyEmail: "",
    gstNumber: "",
    logo: null,

    // Invoice Details  
    invoiceNumber: "",
    invoiceDate: "",
    dueDate: "",
    poNumber: "",
    eWayBill: "",
    modeOfTransport: "",
    vehicleNumber: "",

    // Billing Details
    billingTo: "",
    billingAddress: "",
    billingMobile: "",
    billingGstNumber: "",

    // Shipping Details
    sameAsBilling: true,
    shippingTo: "",
    shippingAddress: "",
    shippingMobile: "",
    shippingGstNumber: "",

    // Items
    items: [
      {
        hscNumber: "",
        description: "",
        quantity: 1,
        unitPrice: 0,
        taxableValue: 0,
        taxRate: 0, // Default 5%
        cgst: 0,
        sgst: 0,
        igst: 0,
        taxAmount: 0,
        totalAmount: 0
      }
    ],

    // Totals
    totalTaxableValue: 0,
    totalCgst: 0,
    totalSgst: 0,
    totalIgst: 0,
    totalTaxAmount: 0,
    grandTotal: 0,

    // Bank Details
    accountHolderName: "",
    ifscCode: "",
    bankName: "",
    branchName: "",

    // Terms and Conditions
    termsType: "default",
    selectedTerms: [],
    customTerms: ""
  });

  const taxRateOptions = [0, 5, 12, 18, 28];

  const getStateCode = (gstNumber) => {
    if (!gstNumber || gstNumber.length < 2) return null;
    return gstNumber.substring(0, 2);
  };

  const determineTaxType = () => {
    const companyStateCode = getStateCode(form.gstNumber);
    const billingStateCode = getStateCode(form.billingGstNumber);
    const shippingStateCode = getStateCode(form.shippingGstNumber);

    if (companyStateCode && billingStateCode && companyStateCode === billingStateCode) {
      if (!shippingStateCode || shippingStateCode === billingStateCode || form.sameAsBilling) {
        return 'CGST_SGST';
      }
    }

    return 'IGST';
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        setLogoPreview(base64);
        setForm(prev => ({
          ...prev,
          logo: base64
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
  
    setForm((prev) => {
      let updated = { ...prev, [name]: type === "checkbox" ? checked : value };
  
      if (name === "sameAsBilling") {
        if (checked) {
          updated = {
            ...updated,
            shippingTo: prev.billingTo,
            shippingAddress: prev.billingAddress,
            shippingMobile: prev.billingMobile,
            shippingGstNumber: prev.billingGstNumber,
          };
        } else {
          updated = {
            ...updated,
            shippingTo: "",
            shippingAddress: "",
            shippingMobile: "",
            shippingGstNumber: "",
          };
        }
      }
  
      if ((prev.sameAsBilling && name.startsWith("billing")) || 
          (name === "sameAsBilling" && checked)) {
        if (
          ["billingTo", "billingAddress", "billingMobile", "billingGstNumber"].includes(
            name
          )
        ) {
          updated = {
            ...updated,
            [`shipping${name.replace("billing", "")}`]: value,
          };
        }
      }

      // Recalculate taxes when GST numbers change
      if (name === 'gstNumber' || name === 'billingGstNumber' || name === 'shippingGstNumber') {
        updated = recalculateAllTaxes(updated);
      }
  
      return updated;
    });
  };

  const recalculateAllTaxes = (formData) => {
    const taxType = determineTaxType();
    const newItems = formData.items.map(item => {
      const taxableValue = item.quantity * item.unitPrice;
      let cgst = 0, sgst = 0, igst = 0;

      if (taxType === 'CGST_SGST') {
        cgst = (taxableValue * item.taxRate) / 200; // Half of tax rate
        sgst = (taxableValue * item.taxRate) / 200; // Half of tax rate
      } else {
        igst = (taxableValue * item.taxRate) / 100; // Full tax rate
      }

      const taxAmount = cgst + sgst + igst;
      const totalAmount = taxableValue + taxAmount;

      return {
        ...item,
        taxableValue,
        cgst,
        sgst,
        igst,
        taxAmount,
        totalAmount
      };
    });

    // Calculate totals
    const totalTaxableValue = newItems.reduce((sum, item) => sum + item.taxableValue, 0);
    const totalCgst = newItems.reduce((sum, item) => sum + item.cgst, 0);
    const totalSgst = newItems.reduce((sum, item) => sum + item.sgst, 0);
    const totalIgst = newItems.reduce((sum, item) => sum + item.igst, 0);
    const totalTaxAmount = totalCgst + totalSgst + totalIgst;
    const grandTotal = totalTaxableValue + totalTaxAmount;

    return {
      ...formData,
      items: newItems,
      totalTaxableValue,
      totalCgst,
      totalSgst,
      totalIgst,
      totalTaxAmount,
      grandTotal
    };
  };
  
  const handleItemChange = (index, field, value) => {
    const newItems = [...form.items];
    newItems[index] = {
      ...newItems[index],
      [field]: field === 'quantity' || field === 'unitPrice' || field === 'taxRate' ? parseFloat(value) || 0 : value
    };
    
    // Calculate taxable value
    newItems[index].taxableValue = newItems[index].quantity * newItems[index].unitPrice;
    
    // Determine tax type and calculate taxes
    const taxType = determineTaxType();
    
    if (taxType === 'CGST_SGST') {
      newItems[index].cgst = (newItems[index].taxableValue * newItems[index].taxRate) / 200;
      newItems[index].sgst = (newItems[index].taxableValue * newItems[index].taxRate) / 200;
      newItems[index].igst = 0;
    } else {
      newItems[index].cgst = 0;
      newItems[index].sgst = 0;
      newItems[index].igst = (newItems[index].taxableValue * newItems[index].taxRate) / 100;
    }
    
    // Calculate tax amount
    newItems[index].taxAmount = newItems[index].cgst + newItems[index].sgst + newItems[index].igst;
    
    // Calculate total amount
    newItems[index].totalAmount = newItems[index].taxableValue + newItems[index].taxAmount;
    
    // Calculate totals
    const totalTaxableValue = newItems.reduce((sum, item) => sum + item.taxableValue, 0);
    const totalCgst = newItems.reduce((sum, item) => sum + item.cgst, 0);
    const totalSgst = newItems.reduce((sum, item) => sum + item.sgst, 0);
    const totalIgst = newItems.reduce((sum, item) => sum + item.igst, 0);
    const totalTaxAmount = totalCgst + totalSgst + totalIgst;
    const grandTotal = totalTaxableValue + totalTaxAmount;
    
    setForm(prev => ({
      ...prev,
      items: newItems,
      totalTaxableValue,
      totalCgst,
      totalSgst,
      totalIgst,
      totalTaxAmount,
      grandTotal
    }));
  };

  const addItem = () => {
    const newItem = {
      hscNumber: "",
      description: "",
      quantity: 1,
      unitPrice: 0,
      taxableValue: 0,
      taxRate: 5,
      cgst: 0,
      sgst: 0,
      igst: 0,
      taxAmount: 0,
      totalAmount: 0
    };

    setForm(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
  };

  const removeItem = (index) => {
    if (form.items.length <= 1) return;
    
    const newItems = form.items.filter((_, i) => i !== index);
    const totalTaxableValue = newItems.reduce((sum, item) => sum + item.taxableValue, 0);
    const totalCgst = newItems.reduce((sum, item) => sum + item.cgst, 0);
    const totalSgst = newItems.reduce((sum, item) => sum + item.sgst, 0);
    const totalIgst = newItems.reduce((sum, item) => sum + item.igst, 0);
    const totalTaxAmount = totalCgst + totalSgst + totalIgst;
    const grandTotal = totalTaxableValue + totalTaxAmount;
    
    setForm(prev => ({
      ...prev,
      items: newItems,
      totalTaxableValue,
      totalCgst,
      totalSgst,
      totalIgst,
      totalTaxAmount,
      grandTotal
    }));
  };

  const handleTermsChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setForm(prev => ({
        ...prev,
        selectedTerms: [...prev.selectedTerms, value]
      }));
    } else {
      setForm(prev => ({
        ...prev,
        selectedTerms: prev.selectedTerms.filter(term => term !== value)
      }));
    }
  };

  const clearSelectedTerms = () => {
    setForm(prev => ({
      ...prev,
      selectedTerms: []
    }));
  };

  const validateGSTStateCode = (gstNumber) => {
    if (!gstNumber || gstNumber.length < 2) return false;
    const stateCode = gstNumber.substring(0, 2);
    return STATE_CODES.hasOwnProperty(stateCode);
  };

  const validateForm = () => {
    const requiredFields = [
      'companyName', 'companyAddress', 'companyContact', 'companyEmail', 'gstNumber',
      'invoiceNumber', 'invoiceDate', 'billingTo', 'billingAddress'
    ];
    
    for (const field of requiredFields) {
      if (!form[field]) {
        alert(`Please fill in the required field: ${field}`);
        return false;
      }
    }
    //Validate state code 
    if (!validateGSTStateCode(form.gstNumber)) {
      alert("Invalid GST Number: State code is not valid.");
      return false;
    }
    if (form.billingGstNumber && !validateGSTStateCode(form.billingGstNumber)) {
      alert("Invalid Billing GST Number: State code is not valid.");
      return false;
    }
    if (form.shippingGstNumber && !validateGSTStateCode(form.shippingGstNumber)) {
      alert("Invalid Shipping GST Number: State code is not valid.");
      return false;
    }
    
    // Validate items
    for (const item of form.items) {
      if (!item.hscNumber || !item.description || item.quantity <= 0 || item.unitPrice <= 0) {
        alert("Please fill in all item fields with valid values");
        return false;
      }
    }
    
    return true;
  };

  // const handleGenerate = () => {
  //   if (!validateForm()) {
  //     return;
  //   }
    
  //   // Store in memory for navigation
  //   const invoiceData = {
  //     ...form,
  //     timestamp: new Date().toISOString()
  //   };
    
  //   navigate("/templates", { 
  //     state: { 
  //       form: invoiceData
  //     } 
  //   });
  // };

  // Add this to your ProfessionalInvoiceForm component

// Generate unique ID function
const generateUniqueId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Enhanced handleGenerate function
const handleGenerate = async () => {
  if (!validateForm()) {
    return;
  }
  
  // Generate unique ID for the invoice
  const invoiceId = generateUniqueId();
  
  // Create invoice data with unique ID and metadata
  const invoiceData = {
    id: invoiceId,
    ...form,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'generated'
  };
  
  try {
    // Store invoice data
    if (window.db) {
      // Store in Electron database
      await window.db.saveInvoice(invoiceData);
    } else {
      // Store in localStorage
      const savedInvoices = JSON.parse(localStorage.getItem('invoices')) || [];
      savedInvoices.push(invoiceData);
      localStorage.setItem('invoices', JSON.stringify(savedInvoices));
    }
    
    // Navigate to template selection
    navigate("/templates", { 
      state: { 
        form: invoiceData,
        isNew: true
      } 
    });
  } catch (error) {
    console.error("Error saving invoice:", error);
    alert("Error saving invoice. Please try again.");
  }
};

  return (
    <div className="container ">
      <div className="invoice-form-header">
        <h1><i className="fas fa-file-invoice"></i> Professional Invoice Generator</h1>
        <p>Create detailed, professional invoices with all necessary fields</p>
      </div>

      <div className="invoice-form-content">
        <form className="invoice-form">
          {/* Company Details Section */}
          <div className="form-section">
            <div className="section-header">
              <h2><i className="fas fa-building"></i> Company Details</h2>
            </div>
            <div className="section-content">
              <div className="form-row">
                <div className="form-group logo-upload-group">
                  <label>Company Logo</label>
                  <div className="logo-upload-container" onClick={() => fileInputRef.current.click()}>
                    {logoPreview ? (
                      <img src={logoPreview} alt="Logo Preview" className="logo-preview" />
                    ) : (
                      <div className="logo-placeholder">
                        <i className="fas fa-camera"></i>
                        <span>Click to upload logo</span>
                      </div>
                    )}
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleLogoUpload}
                    accept="image/*"
                    style={{ display: 'none' }}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Company Name *</label>
                  <input 
                    type="text" 
                    name="companyName"
                    value={form.companyName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>GST Number *</label>
                  <input 
                    type="text" 
                    name="gstNumber"
                    value={form.gstNumber}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label>Address *</label>
                  <textarea 
                    name="companyAddress"
                    rows="3"
                    value={form.companyAddress}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Contact *</label>
                  <input 
                    type="tel" 
                    name="companyContact"
                    value={form.companyContact}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input 
                    type="email" 
                    name="companyEmail"
                    value={form.companyEmail}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Invoice Details Section */}
          <div className="form-section">
            <div className="section-header">
              <h2><i className="fas fa-receipt"></i> Invoice Details</h2>
            </div>
            <div className="section-content">
              <div className="form-row">
                <div className="form-group">
                  <label>Invoice Number *</label>
                  <input 
                    type="text" 
                    name="invoiceNumber"
                    value={form.invoiceNumber}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Date *</label>
                  <input 
                    type="date" 
                    name="invoiceDate"
                    value={form.invoiceDate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>PO Number</label>
                  <input 
                    type="text" 
                    name="poNumber"
                    value={form.poNumber}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>E-Way Bill</label>
                  <input 
                    type="text" 
                    name="eWayBill"
                    value={form.eWayBill}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Mode of Transport</label>
                  <select 
                    name="modeOfTransport"
                    value={form.modeOfTransport}
                    onChange={handleChange}
                  >
                    <option value="">Select Mode</option>
                    <option value="Road">Road</option>
                    <option value="Rail">Rail</option>
                    <option value="Air">Air</option>
                    <option value="Ship">Ship</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Vehicle Number</label>
                  <input 
                    type="text" 
                    name="vehicleNumber"
                    value={form.vehicleNumber}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Billing and Shipping Details */}
          <div className="form-section">
            <div className="section-header">
              <h2><i className="fas fa-address-card"></i> Billing & Shipping Details</h2>
            </div>
            <div className="section-content two-column">
              <div className="column">
                <h3>Billing To</h3>
                <div className="form-group mt-3 pt-4">
                  <label>Company Name *</label>
                  <input 
                    type="text" 
                    name="billingTo"
                    value={form.billingTo}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Address *</label>
                  <textarea 
                    name="billingAddress"
                    rows="3"
                    value={form.billingAddress}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Mobile</label>
                  <input 
                    type="tel" 
                    name="billingMobile"
                    value={form.billingMobile}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>GST Number</label>
                  <input 
                    type="text" 
                    name="billingGstNumber"
                    value={form.billingGstNumber}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="column">
                <h3>Shipping To</h3>
                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      name="sameAsBilling"
                      checked={form.sameAsBilling}
                      onChange={handleChange}
                    />
                    <span>Same as Billing Address</span>
                  </label>
                </div>
                <div className="form-group">
                  <label>Company Name</label>
                  <input 
                    type="text" 
                    name="shippingTo"
                    value={form.shippingTo}
                    onChange={handleChange}
                    disabled={form.sameAsBilling}
                  />
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <textarea 
                    name="shippingAddress"
                    rows="3"
                    value={form.shippingAddress}
                    onChange={handleChange}
                    disabled={form.sameAsBilling}
                  />
                </div>
                <div className="form-group">
                  <label>Mobile</label>
                  <input 
                    type="tel" 
                    name="shippingMobile"
                    value={form.shippingMobile}
                    onChange={handleChange}
                    disabled={form.sameAsBilling}
                  />
                </div>
                <div className="form-group">
                  <label>GST Number</label>
                  <input 
                    type="text" 
                    name="shippingGstNumber"
                    value={form.shippingGstNumber}
                    onChange={handleChange}
                    disabled={form.sameAsBilling}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Items Section */}
          <div className="form-section">
            <div className="section-header">
              <h2><i className="fas fa-list"></i> Items</h2>
            </div>
            <div className="section-content">
              <div className="items-table-container">
                <table className="items-table">
                  <thead>
                  <tr>
                <th className="col-hsn">HSN Code</th>
                <th className="col-desc">Description</th>
                <th className="col-qty">Qty</th>
                <th className="col-price">Unit Price</th>
                <th className="col-value">Taxable Value</th>
                <th className="col-tax">Tax %</th>
                <th className="col-cgst">CGST</th>
                <th className="col-sgst">SGST</th>
                <th className="col-igst">IGST</th>
                <th className="col-total">Total Amount</th>
                <th className="col-action">Action</th>
              </tr>
                  </thead>
                  <tbody>
                    {form.items.map((item, index) => (
                      <tr key={index}>
                        <td className="col-hsn">
                          <input

                            type="text"
                            value={item.hscNumber}
                            onChange={(e) => handleItemChange(index, 'hscNumber', e.target.value)}
                            required
                          />
                        </td>
                        <td>
                          <input
                          className="col-desc"
                            type="text"
                            value={item.description}
                            onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                            required
                          />
                        </td>
                        <td className="col-qty">
                          <input

                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                            required
                          />
                        </td>
                        <td className="col-price">
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.unitPrice}
                            onChange={(e) => handleItemChange(index, 'unitPrice', e.target.value)}
                            required
                          />
                        </td>
                        <td className="col-value">
                          
                          <span className="calculated-value">₹{item.taxableValue.toFixed(2)}</span>
                        </td>
                        <td className="col-tax">
                            <select
                              value={item.taxRate}
                              onChange={(e) => handleItemChange(index, 'taxRate', e.target.value)}
                              style={{
                                width: '80px',       // Wider dropdown
                                padding: '4px 6px',  // Padding for better UX
                                fontSize: '14px',    // Larger font for readability
                                border: '1px solid #ccc',
                                borderRadius: '4px',
                                backgroundColor: '#fff'
                              }}
                            >
                              {taxRateOptions.map((rate) => (
                                <option key={rate} value={rate}>
                                  {rate}%
                                </option>
                              ))}
                            </select>
                          </td>

                        <td className="col-cgst">
                          <span className="calculated-value"   title={`Calculated from ${item.taxRate}% tax rate`}
>
                            {item.cgst > 0 ? `₹${item.cgst.toFixed(2)} (${(item.taxRate / 2).toFixed(1)}%)`: '-'}
                          </span>
                        </td>
                        <td className="col-sgst">
                          <span className="calculated-value">
                            {item.sgst > 0 ? `₹${item.sgst.toFixed(2)} (${(item.taxRate / 2).toFixed(1)}%) ` : '-'}
                          </span>
                        </td >
                        <td className="col-igst">
                          <span className="calculated-value">
                            {item.igst > 0 ? `₹${item.igst.toFixed(2)} (${(item.taxRate).toFixed(1)}%) ` : '-'}
                          </span>
                        </td>
                        <td>
                          <span className="calculated-value">₹{item.totalAmount.toFixed(2)}</span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="remove-item-btn"
                            onClick={() => removeItem(index)}
                            disabled={form.items.length <= 1}
                            title="Remove item"
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button 
                type="button" 
                className="add-item-btn"
                onClick={addItem}
              >
                <i className="bi bi-plus"></i> Add Item
              </button>

              {/* Totals */}
              <div className="totals-container">
                <div className="total-row">
                  <span>Total Taxable Value:</span>
                  <span>₹{form.totalTaxableValue.toFixed(2)}</span>
                </div>
                {form.totalCgst > 0 && (
                  <div className="total-row">
                    <span>Total CGST:</span>
                    <span>₹{form.totalCgst.toFixed(2)}</span>
                  </div>
                )}
                {form.totalSgst > 0 && (
                  <div className="total-row">
                    <span>Total SGST:</span>
                    <span>₹{form.totalSgst.toFixed(2)}</span>
                  </div>
                )}
                {form.totalIgst > 0 && (
                  <div className="total-row">
                    <span>Total IGST:</span>
                    <span>₹{form.totalIgst.toFixed(2)}</span>
                  </div>
                )}
                <div className="total-row">
                  <span>Total Tax Amount:</span>
                  <span>₹{form.totalTaxAmount.toFixed(2)}</span>
                </div>
                <div className="total-row grand-total">
                  <span>Grand Total:</span>
                  <span>₹{form.grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bank Details Section */}
          <div className="form-section">
            <div className="section-header">
              <h2><i className="fas fa-university"></i> Bank Details</h2>
            </div>
            <div className="section-content">
              <div className="form-row">
                <div className="form-group">
                  <label>Account Holder Name</label>
                  <input 
                    type="text" 
                    name="accountHolderName"
                    value={form.accountHolderName}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>IFSC Code</label>
                  <input 
                    type="text" 
                    name="ifscCode"
                    value={form.ifscCode}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Bank Name</label>
                  <input 
                    type="text" 
                    name="bankName"
                    value={form.bankName}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Branch Name</label>
                  <input 
                    type="text" 
                    name="branchName"
                    value={form.branchName}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Terms and Conditions Section */}
          <div className="form-section">
            <div className="section-header">
              <h2><i className="fas fa-file-contract"></i> Terms and Conditions</h2>
            </div>
            <div className="section-content">
              <div className="terms-type-selector">
                <label className="radio-label">
                  <input 
                    type="radio" 
                    name="termsType" 
                    value="default"
                    checked={form.termsType === 'default'}
                    onChange={handleChange}
                  />
                  <span>Select from Default Terms</span>
                </label>
                <label className="radio-label">
                  <input 
                    type="radio" 
                    name="termsType" 
                    value="custom"
                    checked={form.termsType === 'custom'}
                    onChange={handleChange}
                  />
                  <span>Enter Custom Terms</span>
                </label>
              </div>

              {form.termsType === 'default' && (
                <div className="default-terms-container">
                  <div className="terms-header">
                    <h4>Select Terms</h4>
                    {form.selectedTerms.length > 0 && (
                      <button 
                        type="button" 
                        className="clear-terms-btn"
                        onClick={clearSelectedTerms}
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  <div className="terms-options">
                    {defaultTermsOptions.map((term, index) => (
                      <label key={index} className="checkbox-label term-option">
                        <input 
                          type="checkbox" 
                          value={term}
                          onChange={handleTermsChange}
                          checked={form.selectedTerms.includes(term)}
                        />
                        <span>{term}</span>
                      </label>
                    ))}
                  </div>
                  
                  {form.selectedTerms.length > 0 && (
                    <div className="selected-terms">
                      <h4>Selected Terms:</h4>
                      <ul>
                        {form.selectedTerms.map((term, index) => (
                          <li key={index}>{term}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {form.termsType === 'custom' && (
                <div className="custom-terms-container">
                  <div className="form-group full-width">
                    <label>Custom Terms and Conditions</label>
                    <textarea 
                      name="customTerms"
                      rows="5"
                      value={form.customTerms}
                      onChange={handleChange}
                      placeholder="Enter your custom terms and conditions here..."
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button 
              type="button" 
              className="cancel-btn"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
            <button 
              type="button" 
              className="generate-btn"
              onClick={handleGenerate}
            >
              Generate Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
