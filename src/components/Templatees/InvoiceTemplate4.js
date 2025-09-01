import React from 'react';

const InvoiceTemplate4 = ({ invoiceData = {} }) => {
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

  // Default data structure
  const data = {
    // Company Details
    companyName: '',
    companyAddress: '',
    companyContact: '',
    companyEmail: '',
    companyWebsite: '',
    gstNumber: '',
    logo: '',
    // Invoice Details
    invoiceNumber: '',
    invoiceDate: '',
    poNumber: '',
    eWayBill: '',
    modeOfTransport: '',
    vehicleNumber: '',
    // Billing Details
    billingTo: '',
    billingAddress: '',
    billingMobile: '',
    billingGstNumber: '',
    // Shipping Details
    shippingTo: '',
    shippingAddress: '',
    shippingMobile: '',
    shippingGstNumber: '',
    // Items
    items: [],
    // Bank Details
    accountHolderName: '',
    ifscCode: '',
    bankName: '',
    branchName: '',
    // Terms
    selectedTerms: [],
    customTerms: '',
    termsType: 'default',
    ...invoiceData
  };

  // Calculate totals from items
  const totals = data.items.reduce(
    (acc, item) => {
      const quantity = Number(item.quantity) || 0;
      const unitPrice = Number(item.unitPrice) || 0;
      const taxRate = Number(item.taxRate) || 0;
      const taxableValue = quantity * unitPrice;
      const taxAmount = taxableValue * taxRate / 100;
      const totalAmount = taxableValue + taxAmount;
      acc.totalTaxableValue += taxableValue;
      acc.totalTaxAmount += taxAmount;
      acc.grandTotal += totalAmount;
      return acc;
    },
    { totalTaxableValue: 0, totalTaxAmount: 0, grandTotal: 0 }
  );

  const styles = {
    container: {
      maxWidth: '210mm',
      margin: '0 auto',
      padding: '15mm',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: '#ffffff',
      boxShadow: '0 0 10px rgba(0,0,0,0.1)',
      minHeight: '297mm',
      color: '#333'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '25px',
      paddingBottom: '20px',
      borderBottom: '2px solid #e0e0e0'
    },
    companySection: {
      flex: '1',
      maxWidth: '50%'
    },
    invoiceSection: {
      flex: '1',
      maxWidth: '45%',
      textAlign: 'right'
    },
    logo: {
      maxHeight: '80px',
      maxWidth: '200px',
      objectFit: 'contain',
      marginBottom: '15px'
    },
    logoPlaceholder: {
      width: '200px',
      height: '80px',
      backgroundColor: '#3498db',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '15px',
      borderRadius: '5px'
    },
    companyName: {
      fontSize: '22px',
      fontWeight: 'bold',
      color: '#2c3e50',
      marginBottom: '10px'
    },
    companyDetails: {
      fontSize: '12px',
      lineHeight: '1.8',
      color: '#555'
    },
    invoiceTitle: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#3498db',
      marginBottom: '20px'
    },
    amountDue: {
      backgroundColor: '#3498db',
      color: 'white',
      padding: '12px 20px',
      borderRadius: '5px',
      marginBottom: '15px',
      display: 'inline-block'
    },
    invoiceDetails: {
      fontSize: '12px',
      lineHeight: '1.8'
    },
    sectionTitle: {
      backgroundColor: '#f8f9fa',
      padding: '10px 15px',
      fontWeight: 'bold',
      fontSize: '14px',
      borderLeft: '4px solid #3498db',
      marginBottom: '10px'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginBottom: '25px'
    },
    tableHeader: {
      backgroundColor: '#3498db',
      color: 'white'
    },
    tableCell: {
      border: '1px solid #ddd',
      padding: '12px',
      fontSize: '12px'
    },
    totalRow: {
      backgroundColor: '#f8f9fa',
      fontWeight: 'bold'
    },
    bankDetails: {
      backgroundColor: '#f8f9fa',
      padding: '15px',
      borderRadius: '5px',
      marginBottom: '20px',
      fontSize: '12px'
    },
    termsSection: {
      marginTop: '20px',
      padding: '15px',
      backgroundColor: '#fefefe',
      border: '1px solid #e0e0e0',
      borderRadius: '5px'
    },
    signatureSection: {
      marginTop: '40px',
      textAlign: 'right',
      paddingTop: '50px',
    //   borderTop: '1px solid #ddd'
    }
  };
  const isIGST = data.items.some(item => item.igst > 0);
  const tax = Number(data.items[0]?.taxRate) || 0;


  return (
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.header}>
        {/* Company Information */}
        <div style={styles.companySection}>
          {data.logo ? (
            <img src={data.logo} alt="Company Logo" style={styles.logo} />
          ) : (
            <div style={styles.logoPlaceholder}>LOGO</div>
          )}
          
          <div style={styles.companyName}>
            {data.companyName || 'Your Company Name'}
          </div>
          
          <div style={styles.companyDetails}>
            <div style={{ marginBottom: '5px' }}>
              {data.companyAddress ? 
                data.companyAddress.split('\n').map((line, i) => <div key={i}>{line}</div>) :
                <>
                  <div>123 Business Street</div>
                  <div>City, State 12345</div>
                </>
              }
            </div>
            <div><strong>Website:</strong> {data.companyWebsite || 'www.yourcompany.com'}</div>
            <div><strong>Contact:</strong> {data.companyContact || '+91 98765 43210'}</div>
            <div><strong>Email:</strong> {data.companyEmail || 'info@yourcompany.com'}</div>
            <div><strong>GST No:</strong> {data.gstNumber || '27AAFCV2449G1Z7'}</div>
          </div>
        </div>

        {/* Invoice Information */}
        <div style={styles.invoiceSection}>
          <div style={styles.invoiceTitle}>TAX INVOICE</div>
          
          {/* <div style={styles.amountDue}>
            <div style={{ fontSize: '14px', marginBottom: '5px' }}>Amount Due</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
              ₹{totals.grandTotal.toFixed(2)}
            </div>
          </div> */}

          <div style={styles.invoiceDetails}>
            <table style={{ width: '100%', textAlign: 'left' }}>
              <tbody>
                <tr>
                  <td style={{ padding: '3px' }}><strong>Invoice No:</strong></td>
                  <td style={{ padding: '3px', textAlign: 'right' }}>{data.invoiceNumber || 'INV-001'}</td>
                </tr>
                <tr>
                  <td style={{ padding: '3px' }}><strong>Invoice Date:</strong></td>
                  <td style={{ padding: '3px', textAlign: 'right' }}>{formatDate(data.invoiceDate) || formatDate(new Date())}</td>
                </tr>
                <tr>
                  <td style={{ padding: '3px' }}><strong>PO Number:</strong></td>
                  <td style={{ padding: '3px', textAlign: 'right' }}>{data.poNumber || 'PO-001'}</td>
                </tr>
                <tr>
                  <td style={{ padding: '3px' }}><strong>E-Way Bill:</strong></td>
                  <td style={{ padding: '3px', textAlign: 'right' }}>{data.eWayBill || 'N/A'}</td>
                </tr>
                <tr>
                  <td style={{ padding: '3px' }}><strong>Transport:</strong></td>
                  <td style={{ padding: '3px', textAlign: 'right' }}>{data.modeOfTransport || 'Road'}</td>
                </tr>
                <tr>
                  <td style={{ padding: '3px' }}><strong>Vehicle No:</strong></td>
                  <td style={{ padding: '3px', textAlign: 'right' }}>{data.vehicleNumber || 'N/A'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Billing and Shipping Information */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '25px' }}>
        <div style={{ flex: 1 }}>
          <div style={styles.sectionTitle}>Bill To</div>
          <div style={{ padding: '15px', fontSize: '12px' }}>
            <div style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '5px' }}>
              {data.billingTo || 'Customer Name'}
            </div>
            <div style={{ marginBottom: '5px' }}>
              {data.billingAddress ? 
                data.billingAddress.split('\n').map((line, i) => <div key={i}>{line}</div>) :
                'Customer Address'
              }
            </div>
            <div><strong>Phone:</strong> {data.billingMobile || '+91 00000 00000'}</div>
            <div><strong>GSTIN:</strong> {data.billingGstNumber || 'Customer GST'}</div>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <div style={styles.sectionTitle}>Ship To</div>
          <div style={{ padding: '15px', fontSize: '12px' }}>
            <div style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '5px' }}>
              {data.shippingTo || data.billingTo || 'Shipping Name'}
            </div>
            <div style={{ marginBottom: '5px' }}>
              {(data.shippingAddress || data.billingAddress) ? 
                (data.shippingAddress || data.billingAddress).split('\n').map((line, i) => <div key={i}>{line}</div>) :
                'Shipping Address'
              }
            </div>
            <div><strong>Phone:</strong> {data.shippingMobile || data.billingMobile || '+91 00000 00000'}</div>
            <div><strong>GSTIN:</strong> {data.shippingGstNumber || data.billingGstNumber || 'Shipping GST'}</div>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.tableHeader}>
            <th style={{ ...styles.tableCell, width: '5%' }}>S.No</th>
            <th style={{ ...styles.tableCell, width: '30%' }}>Item Description</th>
            <th style={{ ...styles.tableCell, width: '10%' }}>HSC</th>
            <th style={{ ...styles.tableCell, width: '4%' }}>Qty</th>
            <th style={{ ...styles.tableCell, width: '10%' }}>Rate (₹)</th>
            <th style={{ ...styles.tableCell, width: '15%' }}>Taxable Value (₹)</th>
            <th style={{ ...styles.tableCell, width: '4%' }}>Tax (%)</th>
            {!isIGST  && ( <>
            <th style={{ ...styles.tableCell, width: '4%' }}>CGST (%)</th>
            <th style={{ ...styles.tableCell, width: '4%' }}>SGST (%)</th> </>)}
            {isIGST && (
            <th style={{ ...styles.tableCell, width: '4%' }}>IGST (%)</th>
            )}
            <th style={{ ...styles.tableCell, width: '12%' }}>Total (₹)</th>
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
              <tr key={index}>
                <td style={{ ...styles.tableCell, textAlign: 'center' }}>{index + 1}</td>
                <td style={styles.tableCell}>{item.description || 'Item Description'}</td>
                <td style={{ ...styles.tableCell, textAlign: 'center' }}>{item.hsnCode || 'HSN'}</td>
                <td style={{ ...styles.tableCell, textAlign: 'center' }}>{quantity}</td>
                <td style={{ ...styles.tableCell, textAlign: 'right' }}>{unitPrice.toFixed(2)}</td>
                <td style={{ ...styles.tableCell, textAlign: 'right' }}>{taxableValue.toFixed(2)}</td>
                <td style={{ ...styles.tableCell, textAlign: 'center' }}>{taxRate}%</td>
                {!isIGST  && ( <>
                <td style={{ ...styles.tableCell, textAlign: 'center' }}>{taxRate/2}%</td>
                <td style={{ ...styles.tableCell, textAlign: 'center' }}>{taxRate/2}%</td> </>)}
                {isIGST && (
                <td style={{ ...styles.tableCell, textAlign: 'center' }}>{taxRate}%</td> )}
                <td style={{ ...styles.tableCell, textAlign: 'right', fontWeight: 'bold' }}>{totalAmount.toFixed(2)}</td>
              </tr>
            );
          }) : (
            <tr>
              <td colSpan="8" style={{ ...styles.tableCell, textAlign: 'center', padding: '20px' }}>
                No items added
              </td>
            </tr>
          )}
          
          {/* Total Row */}
          <tr  style={styles.totalRow}>
            <td colSpan={isIGST ? 5 : 5} style={{ ...styles.tableCell, textAlign: 'right' }}>Total</td>
            <td style={{ ...styles.tableCell, textAlign: 'right' }}>{totals.totalTaxableValue.toFixed(2)}</td>
            <td style={{ ...styles.tableCell, textAlign: 'right' }}></td>
            {!isIGST && (<>
            <td style={{ ...styles.tableCell, textAlign: 'right' }}>{tax ? `${(tax / 2).toFixed(1)}%` : '-'}</td>
            <td style={{ ...styles.tableCell, textAlign: 'right' }}>{tax ? `${(tax / 2).toFixed(1)}%` : '-'}</td>
            </>)}
            {isIGST &&(
            <td style={{ ...styles.tableCell, textAlign: 'right' }}>{tax ? `${(tax).toFixed(1)}%` : '-'}</td>)}
            <td style={{ ...styles.tableCell, textAlign: 'right' }}>{totals.grandTotal.toFixed(2)}</td>
          </tr>
          <tr style={{ backgroundColor: '#e8f4f8', fontSize: '12px' }}>
  <td colSpan="11" style={{ border: '1px solid #ccc', padding: '8px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <strong>Tax Summary:</strong>
        {data.totalCgst > 0 && (
          <span style={{ padding: '8px', marginLeft: '2px' }}>CGST: ₹{data.totalCgst.toFixed(2)}</span>
        )}
        {data.totalSgst > 0 && (
          <span style={{ padding: '8px', marginLeft: '2px' }}>SGST: ₹{data.totalSgst.toFixed(2)}</span>
        )}
        {data.totalIgst > 0 && (
          <span style={{ padding: '8px', marginLeft: '2px' }}>IGST: ₹{data.totalIgst.toFixed(2)}</span>
        )}
        <span style={{ padding: '8px', marginLeft: '2px' }}>Total Tax: ₹{data.totalTaxAmount ? data.totalTaxAmount.toFixed(2) : '0.00'}</span>
      </div>
      <div>
        <strong>Invoice Amount: ₹{data.grandTotal ? data.grandTotal.toFixed(2) : '0.00'}</strong>
      </div>
    </div>
  </td>
</tr>
        </tbody>
      </table>

      {/* Footer Section */}
      <div style={{ display: 'flex', gap: '30px' }}>
        {/* Left Column */}
        <div style={{ flex: 1 }}>
          {/* Bank Details */}
          <div style={styles.bankDetails}>
            <div style={{ fontWeight: 'bold', marginBottom: '10px', fontSize: '14px' }}>Bank Details</div>
            <div><strong>Account Name:</strong> {data.companyName || 'Your Company Name'}</div>
            <div><strong>Bank Name:</strong> {data.bankName || 'Bank Name'}</div>
            <div><strong>Account Number:</strong> {data.accountHolderName || '000000000000'}</div>
            <div><strong>Branch:</strong> {data.branchName || 'Branch Name'}</div>
            <div><strong>IFSC Code:</strong> {data.ifscCode || 'IFSC0000000'}</div>
          </div>

          {/* Terms & Conditions */}
          <div style={styles.termsSection}>
            <div style={{ fontWeight: 'bold', marginBottom: '10px', fontSize: '14px' }}>Terms & Conditions</div>
            <div style={{ fontSize: '11px', lineHeight: '1.6' }}>
              {data.termsType === 'custom' && data.customTerms ? (
                <div>{data.customTerms}</div>
              ) : data.selectedTerms && data.selectedTerms.length > 0 ? (
                data.selectedTerms.map((term, index) => (
                  <div key={index}>{index + 1}. {term}</div>
                ))
              ) : (
                <>
                  <div>1. Payment due within 30 days</div>
                  <div>2. Interest charged on late payments</div>
                  <div>3. Goods remain property of seller until paid in full</div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Summary */}
        <div style={{ minWidth: '300px' }}>
          <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '5px' }}>
            <table style={{ width: '100%', fontSize: '13px' }}>
              <tbody>
                <tr>
                  <td style={{ padding: '8px' }}>Subtotal:</td>
                  <td style={{ padding: '8px', textAlign: 'right' }}>₹{totals.totalTaxableValue.toFixed(2)}</td>
                </tr>
                <tr>
                  <td style={{ padding: '8px' }}>Tax Amount:</td>
                  <td style={{ padding: '8px', textAlign: 'right' }}>₹{totals.totalTaxAmount.toFixed(2)}</td>
                </tr>
                <tr style={{ borderTop: '2px solid #3498db' }}>
                  <td style={{ padding: '8px', fontWeight: 'bold', fontSize: '15px' }}>Grand Total:</td>
                  <td style={{ padding: '8px', textAlign: 'right', fontWeight: 'bold', fontSize: '15px' }}>
                    ₹{totals.grandTotal.toFixed(2)}
                  </td>
                </tr>
                <tr>
                  <td colSpan="2" style={{ padding: '8px', fontSize: '11px', fontStyle: 'italic' }}>
                    Amount in words: {numberToWords(totals.grandTotal)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Signature Section */}
          <div style={styles.signatureSection}>
            <div style={{ fontSize: '12px', marginBottom: '5px' }}>
              For {data.companyName || 'Your Company Name'}
            </div>
            <div style={{ fontSize: '11px', color: '#666', marginTop: '10px' }}>
              Authorized Signatory
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceTemplate4;
