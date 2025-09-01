import React from 'react';

const InvoiceTemplate5 = ({ invoiceData = {} }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const numberToWords = (amount) => {
    if (amount === 0) return 'Zero Rupees Only';
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', 'Ten', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    
    const convertLessThanOneThousand = (num) => {
      let words = '';
      if (num >= 100) {
        words += ones[Math.floor(num / 100)] + ' Hundred ';
        num %= 100;
      }
      if (num >= 20) {
        words += tens[Math.floor(num / 10)] + ' ';
        num %= 10;
      } else if (num >= 10) {
        words += teens[num - 10] + ' ';
        num = 0;
      }
      if (num > 0) {
        words += ones[num] + ' ';
      }
      return words;
    };

    let words = '';
    let rupees = Math.floor(amount);
    let paise = Math.round((amount - rupees) * 100);

    if (rupees >= 10000000) {
      words += convertLessThanOneThousand(Math.floor(rupees / 10000000)) + 'Crore ';
      rupees %= 10000000;
    }
    if (rupees >= 100000) {
      words += convertLessThanOneThousand(Math.floor(rupees / 100000)) + 'Lakh ';
      rupees %= 100000;
    }
    if (rupees >= 1000) {
      words += convertLessThanOneThousand(Math.floor(rupees / 1000)) + 'Thousand ';
      rupees %= 1000;
    }
    if (rupees > 0) {
      words += convertLessThanOneThousand(rupees);
    }
    words += 'Rupees';
    if (paise > 0) {
      words += ' and ';
      if (paise >= 20) {
        words += tens[Math.floor(paise / 10)] + ' ';
        paise %= 10;
      } else if (paise >= 10) {
        words += teens[paise - 10] + ' ';
        paise = 0;
      }
      if (paise > 0) {
        words += ones[paise] + ' ';
      }
      words += 'Paise';
    }
    return words + ' Only';
  };

  const calculateTotals = (items) => {
    let totalTaxableValue = 0;
    let totalTaxAmount = 0;
    let grandTotal = 0;
    
    if (items && items.length > 0) {
      items.forEach(item => {
        const quantity = Number(item.quantity) || 0;
        const unitPrice = Number(item.unitPrice) || 0;
        const taxRate = Number(item.taxRate) || 0;
        const taxableValue = quantity * unitPrice;
        const taxAmount = taxableValue * taxRate / 100;
        
        totalTaxableValue += taxableValue;
        totalTaxAmount += taxAmount;
      });
      
      grandTotal = totalTaxableValue + totalTaxAmount;
    }
    
    return {
      totalTaxableValue,
      totalTaxAmount,
      grandTotal
    };
  };

  const data = {
    companyName: '',
    companyAddress: '',
    companyContact: '',
    companyEmail: '',
    companyWebsite: '',
    gstNumber: '',
    logo: '',
    invoiceNumber: '',
    invoiceDate: '',
    dueDate: '',
    poNumber: '',
    eWayBill: '',
    modeOfTransport: '',
    vehicleNumber: '',
    billingTo: '',
    billingAddress: '',
    billingMobile: '',
    billingGstNumber: '',
    shippingTo: '',
    shippingAddress: '',
    shippingMobile: '',
    shippingGstNumber: '',
    bankName: '',
    accountHolderName: '',
    branchName: '',
    ifscCode: '',
    termsType: 'default',
    selectedTerms: [],
    customTerms: '',
    items: [],
    ...invoiceData
  };

  const totals = calculateTotals(data.items);

  return (
    <div className='invoice-template-1 p-4' style={{
      maxWidth: '800px',
      margin: '0 auto',
      backgroundColor: '#fff',
      boxShadow: '0 0 20px rgba(0,0,0,0.1)',
      fontFamily: "'Helvetica Neue', Arial, sans-serif",
    }}>
      {/* Modern Header with Gradient */}
      <div style={{
        background: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',
        color: 'white',
        padding: '10px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '300px',
          height: '100%',
          opacity: 0.1,
          background: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)'
        }}></div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
          {/* Company Info with Logo */}
          <div>
            {data.logo ? (
              <img src={data.logo} alt="Logo" style={{ 
                maxHeight: '70px', 
                maxWidth: '180px', 
                objectFit: 'contain',
                marginBottom: '15px',
                filter: 'brightness(0) invert(1)'
              }} />
            ) : (
              <div style={{ 
                fontSize: '28px', 
                fontWeight: 'bold',
                marginBottom: '15px',
                letterSpacing: '1px'
              }}>
                {data.companyName || 'COMPANY NAME'}
              </div>
            )}
            
            <div style={{ fontSize: '13px', lineHeight: '1.8', opacity: 0.9 }}>
              <div>{data.companyAddress || '123 Business Street, City, State 12345'}</div>
              <div>Website: {data.companyWebsite || 'www.company.com'}</div>
              <div>Contact: {data.companyContact || '+91 98765 43210'}</div>
              <div>Email: {data.companyEmail || 'info@company.com'}</div>
              <div>GST: {data.gstNumber || '27AAFCV2449G1Z7'}</div>
            </div>
          </div>

          {/* Invoice Title and Number */}
          <div style={{ textAlign: 'right' }}>
            <h1 style={{ 
              margin: 0, 
              fontSize: '36px', 
              fontWeight: '300',
              letterSpacing: '2px',
              marginBottom: '10px'
            }}>
              INVOICE
            </h1>
            <div style={{ 
              fontSize: '24px', 
              fontWeight: 'bold',
              marginBottom: '20px'
            }}>
              #{data.invoiceNumber || 'INV-001'}
            </div>
            <div style={{ 
              backgroundColor: 'rgba(255,255,255,0.2)', 
              padding: '15px 25px',
              borderRadius: '30px',
              fontSize: '20px',
              fontWeight: 'bold'
            }}>
              ₹{totals.grandTotal.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Invoice Details Strip */}
      <div style={{
        backgroundColor: '#ecf0f1',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '13px',
        borderBottom: '1px solid #ddd'
      }}>
        <div style={{ display: 'flex', gap: '40px' }}>
          <div><strong>Invoice Date:</strong> {formatDate(data.invoiceDate) || formatDate(new Date())}</div>
          <div><strong>Due Date:</strong> {formatDate(data.dueDate) || formatDate(new Date(Date.now() + 15 * 24 * 60 * 60 * 1000))}</div>
          <div><strong>PO Number:</strong> {data.poNumber || 'N/A'}</div>
        </div>
        <div style={{ display: 'flex', gap: '40px' }}>
          <div><strong>E-Way Bill:</strong> {data.eWayBill || 'N/A'}</div>
          <div><strong>Transport:</strong> {data.modeOfTransport || 'Road'}</div>
          <div><strong>Vehicle:</strong> {data.vehicleNumber || 'N/A'}</div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: '30px' }}>
        {/* Bill To and Ship To - Modern Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
          {/* Bill To Card */}
          <div style={{
            backgroundColor: '#f8f9fa',
            borderRadius: '10px',
            padding: '20px',
            position: 'relative',
            borderLeft: '4px solid #3498db'
          }}>
            <h3 style={{ 
              margin: '0 0 15px 0', 
              color: '#3498db',
              fontSize: '16px',
              fontWeight: '600'
            }}>
              BILL TO
            </h3>
            <div style={{ fontSize: '14px', lineHeight: '1.8' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{data.billingTo || 'Client Name'}</div>
              <div style={{ color: '#666', marginBottom: '5px' }}>
                {data.billingAddress || 'Client Address'}
              </div>
              <div style={{ color: '#666' }}>Phone: {data.billingMobile || 'N/A'}</div>
              <div style={{ color: '#666' }}>GSTIN: {data.billingGstNumber || 'N/A'}</div>
            </div>
          </div>

          {/* Ship To Card */}
          <div style={{
            backgroundColor: '#f8f9fa',
            borderRadius: '10px',
            padding: '20px',
            position: 'relative',
            // borderLeft: '4px solid '#2ecc71'
          }}>
            <h3 style={{ 
              margin: '0 0 15px 0', 
              color: '#2ecc71',
              fontSize: '16px',
              fontWeight: '600'
            }}>
              SHIP TO
            </h3>
            <div style={{ fontSize: '14px', lineHeight: '1.8' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                {data.shippingTo || data.billingTo || 'Shipping Name'}
              </div>
              <div style={{ color: '#666', marginBottom: '5px' }}>
                {data.shippingAddress || data.billingAddress || 'Shipping Address'}
              </div>
              <div style={{ color: '#666' }}>Phone: {data.shippingMobile || data.billingMobile || 'N/A'}</div>
              <div style={{ color: '#666' }}>GSTIN: {data.shippingGstNumber || data.billingGstNumber || 'N/A'}</div>
            </div>
          </div>
        </div>

        {/* Modern Items Table */}
        <div style={{ marginBottom: '30px' }}>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
            <thead>
              <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
                <th style={{ padding: '15px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>#</th>
                <th style={{ padding: '15px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>Description</th>
                <th style={{ padding: '15px', textAlign: 'center', fontSize: '13px', fontWeight: '600' }}>HSN/SAC</th>
                <th style={{ padding: '15px', textAlign: 'center', fontSize: '13px', fontWeight: '600' }}>Qty</th>
                <th style={{ padding: '15px', textAlign: 'right', fontSize: '13px', fontWeight: '600' }}>Rate</th>
                <th style={{ padding: '15px', textAlign: 'right', fontSize: '13px', fontWeight: '600' }}>Taxable</th>
                <th style={{ padding: '15px', textAlign: 'center', fontSize: '13px', fontWeight: '600' }}>Tax%</th>
                <th style={{ padding: '15px', textAlign: 'right', fontSize: '13px', fontWeight: '600' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {data.items && data.items.length > 0 ? data.items.map((item, index) => {
                const quantity = Number(item.quantity) || 0;
                const unitPrice = Number(item.unitPrice) || 0;
                const taxRate = Number(item.taxRate) || 0;
                const taxableValue = quantity * unitPrice;
                const taxAmount = taxableValue * taxRate / 100;
                const totalAmount = taxableValue + taxAmount;
                
                return (
                  <tr key={index} style={{ 
                    borderBottom: '1px solid #ecf0f1',
                    backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8f9fa'
                  }}>
                    <td style={{ padding: '15px', fontSize: '13px' }}>{index + 1}</td>
                    <td style={{ padding: '15px', fontSize: '13px' }}>
                      <div style={{ fontWeight: '600' }}>{item.description || 'Item Description'}</div>
                      {item.details && <div style={{ fontSize: '11px', color: '#666', marginTop: '3px' }}>{item.details}</div>}
                    </td>
                    <td style={{ padding: '15px', textAlign: 'center', fontSize: '13px' }}>{item.hscNumber || item.hsnCode || '-'}</td>
                    <td style={{ padding: '15px', textAlign: 'center', fontSize: '13px' }}>{quantity}</td>
                    <td style={{ padding: '15px', textAlign: 'right', fontSize: '13px' }}>₹{unitPrice.toFixed(2)}</td>
                    <td style={{ padding: '15px', textAlign: 'right', fontSize: '13px' }}>₹{taxableValue.toFixed(2)}</td>
                    <td style={{ padding: '15px', textAlign: 'center', fontSize: '13px' }}>                  <div>{taxAmount.toFixed(2)}</div>
                        {taxRate}%</td>
                    <td style={{ padding: '15px', textAlign: 'right', fontSize: '13px', fontWeight: '600' }}>₹{totalAmount.toFixed(2)}</td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan="8" style={{ 
                    padding: '40px', 
                    textAlign: 'center', 
                    color: '#999',
                    fontSize: '14px'
                  }}>
                    No items added
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Summary Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          {/* Bank Details and Terms */}
          <div>
            {/* Bank Details Card */}
            <div style={{
              backgroundColor: '#e8f4f8',
              borderRadius: '10px',
              padding: '20px',
              marginBottom: '20px'
            }}>
              <h4 style={{ 
                margin: '0 0 15px 0', 
                color: '#2c3e50',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <span style={{ fontSize: '20px' }}>🏦</span> Bank Details
              </h4>
              <div style={{ fontSize: '13px', lineHeight: '1.8', color: '#555' }}>
                <div><strong>Account Name:</strong> {data.companyName || 'Company Name'}</div>
                <div><strong>Bank:</strong> {data.bankName || 'Bank Name'}</div>
                <div><strong>Account No:</strong> {data.accountHolderName || '000000000000'}</div>
                <div><strong>Branch:</strong> {data.branchName || 'Branch Name'}</div>
                <div><strong>IFSC:</strong> {data.ifscCode || 'IFSC0000000'}</div>
              </div>
            </div>

            {/* Terms Card */}
            <div style={{
              backgroundColor: '#fff3cd',
              borderRadius: '10px',
              padding: '20px'
            }}>
              <h4 style={{ 
                margin: '0 0 15px 0', 
                color: '#856404',
                fontSize: '16px'
              }}>
                Terms & Conditions
              </h4>
              <div style={{ fontSize: '12px', lineHeight: '1.6', color: '#856404' }}>
                {data.termsType === 'custom' && data.customTerms ? (
                  <div>{data.customTerms}</div>
                ) : data.selectedTerms && data.selectedTerms.length > 0 ? (
                  data.selectedTerms.map((term, index) => (
                    <div key={index}>• {term}</div>
                  ))
                ) : (
                  <>
                    <div>• Payment due within 15 days</div>
                    <div>• Late payment charges: 2% per month</div>
                    <div>• Goods remain our property until full payment</div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Total Summary */}
          <div>
            <div style={{
              backgroundColor: '#f8f9fa',
              borderRadius: '10px',
              padding: '20px',
              border: '2px solid #e9ecef'
            }}>
              <table style={{ width: '100%', fontSize: '14px' }}>
                <tbody>
                  <tr>
                    <td style={{ padding: '10px 0' }}>Subtotal</td>
                    <td style={{ padding: '10px 0', textAlign: 'right' }}>₹{totals.totalTaxableValue.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '10px 0' }}>Tax Amount</td>
                    <td style={{ padding: '10px 0', textAlign: 'right' }}>₹{totals.totalTaxAmount.toFixed(2)}</td>
                  </tr>
                  <tr style={{ 
                    borderTop: '2px solid #dee2e6',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#2c3e50'
                  }}>
                    <td style={{ padding: '15px 0' }}>Total Amount</td>
                    <td style={{ padding: '15px 0', textAlign: 'right' }}>₹{totals.grandTotal.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
              
              <div style={{
                backgroundColor: '#e8f4f8',
                padding: '15px',
                borderRadius: '8px',
                marginTop: '15px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>Amount in words:</div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#2c3e50' }}>
                  {numberToWords(totals.grandTotal)}
                </div>
              </div>
            </div>

            {/* Signature Section */}
            <div style={{
              marginTop: '30px',
              textAlign: 'center',
              padding: '20px',
              borderTop: '2px dashed #dee2e6'
            }}>
              <div style={{ marginBottom: '40px' }}>
                <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>Authorized Signature</div>
                <div style={{ fontSize: '14px', fontWeight: '600' }}>
                  For {data.companyName || 'Company Name'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '20px',
        textAlign: 'center',
        fontSize: '12px'
      }}>
        <div>Thank you for your business!</div>
        <div style={{ marginTop: '5px', opacity: 0.8 }}>
          This is a computer-generated invoice and does not require a physical signature.
        </div>
      </div>
    </div>
  );
};

export default InvoiceTemplate5;
