import React from 'react';

const InvoiceTemplate1 = ({ invoiceData = {} }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Function to convert numbers to words in Indian numbering system
  const numberToWords = (amount) => {
    if (amount === 0) return 'Zero Rupees Only';
    
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 
                  'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', 'Ten', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    
    // Helper function to convert numbers less than 1000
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
    
    // Handle crore
    if (rupees >= 10000000) {
      words += convertLessThanOneThousand(Math.floor(rupees / 10000000)) + 'Crore ';
      rupees %= 10000000;
    }
    
    // Handle lakh
    if (rupees >= 100000) {
      words += convertLessThanOneThousand(Math.floor(rupees / 100000)) + 'Lakh ';
      rupees %= 100000;
    }
    
    // Handle thousand
    if (rupees >= 1000) {
      words += convertLessThanOneThousand(Math.floor(rupees / 1000)) + 'Thousand ';
      rupees %= 1000;
    }
    
    // Handle hundreds and units
    if (rupees > 0) {
      words += convertLessThanOneThousand(rupees);
    }
    
    words += 'Rupees';
    
    // Handle paise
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

  // Calculate totals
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
    items: [{
      hscNumber: '',
      description: '',
      quantity: 1,
      unitPrice: 0,
      taxRate: 18,
      taxableValue: 0,
      taxAmount: 0,
      totalAmount: 0
    }],
    ...invoiceData
  };

  const totals = calculateTotals(data.items);

  return (
    <div className='invoice-template-1 p-4' style={{
      maxWidth: '800px',
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif',
      color: '#333',
      lineHeight: '1.9',
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '10px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start',
        marginBottom: '20px',
        paddingBottom: '15px',
        borderBottom: '1px solid #e0e0e0'
      }}>
        {/* Logo and Company Info */}
        <div style={{ display: 'block', textAlign: 'left' }}>
          {data.logo ? (
            <div style={{ marginBottom: '10px' }}>
              <img 
                src={data.logo} 
                alt="Logo" 
                style={{ 
                  maxHeight: '60px', 
                  maxWidth: '100px', 
                  objectFit: 'contain' 
                }} 
              />
            </div>
          ) : (
            <div style={{ 
              width: '120px', 
              height: '60px', 
              backgroundColor: '#4a90e2', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              marginBottom: '10px',
              borderRadius: '8px'
            }} />
          )}

          <div style={{ fontSize: '11.5px', lineHeight: '2.2' }}>
            <div style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '5px' }}>
              {data.companyName || 'V K Control System Private Limited'}
            </div>
            
            <div style={{ marginBottom: '8px' }}>
              {data.companyAddress ? 
                data.companyAddress.split('\n\n').map((line, i) => <div key={i}>{line}</div>) :
                <>
                  <div>Nirmal Vijay, Panchshil Square, Tajgran Road, Camp, Amravati, MH</div>
                  <div>(27) 444602, IN</div>
                </>
              }
            </div>

            <div>
              <strong>Website:</strong> {data.companyWebsite || 'www.geon.com'}
              <br />
              <strong>Contact:</strong> {data.companyContact || 'Vicky Kalbande'} <br />
              <strong>Email :</strong> {data.companyEmail || 'Vicky Kalbande'} <br />
              <strong>GST number :</strong> {data.gstNumber || 'Vicky Kalbande'} <br />
            </div>
          </div>
        </div>

        {/* Invoice Header */}
        <div style={{ textAlign: 'right', minWidth: '300px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div className='text-end' style={{ 
              fontSize: '16px', 
              fontWeight: 'bold',
            }}>
              TAX INVOICE
            </div>
          </div> 

          {/* Amount Due Box */}
          <div style={{ 
                backgroundColor: '#4a90e2', 
                color: 'white', 
                padding: '5px 10px', 
                marginBottom: '15px',
                borderRadius: '4px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div style={{ fontSize: '15px' }}>
                  Amount Due:
                </div>
                <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
                  ₹{totals.grandTotal.toFixed(2)}
                </div>
              </div>

          {/* Invoice Details */}
          <table style={{ width: '100%', fontSize: '10px', borderCollapse: 'collapse' }}>
            <tbody>
              <tr>
                <td style={{ textAlign: 'left', padding: '2px' }}>Invoice Number</td>
                <td style={{ textAlign: 'right', padding: '2px', fontWeight: 'bold' }}>{data.invoiceNumber || 'IN-1'}</td>
              </tr>
              
              <tr>
                <td style={{ textAlign: 'left', padding: '2px' }}>Issue Date:</td>
                <td style={{ textAlign: 'right', padding: '2px', fontWeight: 'bold' }}>{formatDate(data.invoiceDate) || '02 - Oct - 2024'}</td>
              </tr>
              <tr>
                <td style={{ textAlign: 'left', padding: '2px' }}>Due Date:</td>
                <td style={{ textAlign: 'right', padding: '2px', fontWeight: 'bold' }}>{formatDate(data.dueDate) || '17 - Oct - 2024'}</td>
              </tr>
              <tr>
                <td style={{ textAlign: 'left', padding: '2px' }}>PO Number:</td>
                <td style={{ textAlign: 'right', padding: '2px', fontWeight: 'bold' }}>{data.poNumber || 'P001'}</td>
              </tr>
              <tr>
                <td style={{ textAlign: 'left', padding: '2px' }}>E-Way Bill:</td>
                <td style={{ textAlign: 'right', padding: '2px', fontWeight: 'bold' }}>{data.eWayBill || 'P001'}</td>
              </tr>
              <tr>
                <td style={{ textAlign: 'left', padding: '2px' }}>Mode Traveling:</td>
                <td style={{ textAlign: 'right', padding: '2px', fontWeight: 'bold' }}>{data.modeOfTransport || 'Road'}</td>
              </tr>
              <tr>
                <td style={{ textAlign: 'left', padding: '2px' }}>Vehicle Number:</td>
                <td style={{ textAlign: 'right', padding: '2px', fontWeight: 'bold' }}>{data.vehicleNumber || 'MH27AB1234'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Client and Shipping Info */}
      <div style={{ display: 'flex', marginBottom: '20px', gap: '30px' }}>
        {/* Client Name */}
        <div style={{ flex: 1 }}>
          <div style={{ 
            backgroundColor: '#f8f9fa', 
            padding: '8px 10px', 
            fontWeight: 'bold', 
            fontSize: '11px',
            borderLeft: '4px solid #4a90e2'
          }}>
            Billing To
          </div>
          <div style={{ padding: '10px', fontSize: '10px' }}>
             <div>{data.companyName || 'DATA ORG'}</div> 
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{data.billingTo || 'Same State GST Client'}</div>
            <div style={{ marginTop: '5px' }}>
              {data.billingAddress ? 
                data.billingAddress.split('\n').map((line, i) => <div key={i}>{line}</div>) :
                'Hinjewadi - Wakad Road, Hinjewadi - Pune, MH (27) 444602, IN'
              }
            </div>
            <div><strong>Phone:</strong> {data.billingMobile || '+91 123456789'} </div>
            <div><strong>GSTIN:</strong> {data.billingGstNumber || '27AAFCV2449G1Z7'} </div>
          </div>
        </div>

        {/* Ship To */}
        <div style={{ flex: 1 }}>
          <div style={{ 
            backgroundColor: '#f8f9fa', 
            padding: '8px 10px', 
            fontWeight: 'bold', 
            fontSize: '11px',
            borderLeft: '4px solid #4a90e2'
          }}>
            Ship To
          </div>
          <div style={{ padding: '10px', fontSize: '10px' }}>
          <div>{data.companyName || 'DATA ORG'}</div> 

            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{data.shippingTo || data.billingTo || 'Same State Other State Shipping'}</div>
            <div style={{ marginTop: '5px' }}>
              {(data.shippingAddress || data.billingAddress) ? 
                (data.shippingAddress || data.billingAddress).split('\n').map((line, i) => <div key={i}>{line}</div>) :
                'Delhi Address, New Delhi, DL (07) 100100, IN'
              }
            </div>
            <div><strong>Phone:</strong> {data.shippingMobile || data.billingMobile || '+91 123456789'} </div>
            <div><strong>GSTIN:</strong> {data.shippingGstNumber || data.billingGstNumber || '27AAFCV2449G1Z7'} </div>
            <div style={{ marginTop: '8px' }}>
            </div>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9px', marginBottom: '20px' }}>
        <thead>
          <tr style={{ backgroundColor: '#4a90e2', color: 'white' }}>
            <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center', width: '5%' }}>S.No</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'left', width: '20%' }}>Item Description</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center', width: '10%' }}>HSN/SAC</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center', width: '8%' }}>Qty </th>
            <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right', width: '12%' }}>Price (₹)</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right', width: '12%' }}>Taxable Value (₹)</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center', width: '8%' }}>IGST (%)</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right', width: '12%' }}>Amount (₹)</th>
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
                <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{index + 1}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                  <div style={{ fontWeight: 'bold' }}>{item.description || 'Hard Rubber 18% Item'}</div>
                  <div style={{ fontSize: '8px', color: '#666' }}>other than waste and scrap; articles of hard rubber</div>
                </td>
                <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{item.hscNumber || item.hsnCode || '4017'}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>
                  <div>{quantity}</div>
                  <div style={{ fontSize: '8px' }}>MTS</div>
                </td>
                <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>{unitPrice.toFixed(2)}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>{taxableValue.toFixed(2)}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>
                <div>{taxAmount.toFixed(2)}</div>
                  <div>{taxRate}%</div>
                  <div style={{ fontSize: '8px' }}>18%</div>
                </td>
                <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right', fontWeight: 'bold' }}>{totalAmount.toFixed(2)}</td>
              </tr>
            );
          }) : (
            <tr>
              <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>1</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                <div style={{ fontWeight: 'bold' }}>Hard Rubber 18% Item</div>
                <div style={{ fontSize: '8px', color: '#666' }}>other than waste and scrap; articles of hard rubber</div>
              </td>
              <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>4017</td>
              <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>
                <div>1</div>
                <div style={{ fontSize: '8px' }}>MTS</div>
              </td>
              <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>1,00,000.00</td>
              <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>1,00,000.00</td>
              <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>
                <div>18.000</div>
                <div style={{ fontSize: '8px' }}>18%</div>
              </td>
              <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right', fontWeight: 'bold' }}>1,18,000.00</td>
            </tr>
          )}

          {/* Total Row */}
          <tr style={{ backgroundColor: '#f8f9fa', fontWeight: 'bold' }}>
            <td colSpan="5" style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>Total Amount</td>
            <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>{totals.totalTaxableValue > 0 ? totals.totalTaxableValue.toFixed(2) : '1,00,000.00'}</td>
            <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>{totals.totalTaxAmount > 0 ? totals.totalTaxAmount.toFixed(2) : '18,000.00'}</td>
            <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>{totals.grandTotal > 0 ? totals.grandTotal.toFixed(2) : '1,18,000.00'}</td>
          </tr>
        </tbody>
      </table>

      {/* Footer Section */}
      <div style={{ display: 'flex', gap: '30px', marginBottom: '30px' }}>
        {/* Left Column - Bank Details */}
        <div style={{ flex: 1 }}>
          {/* Bank Details */}
          <div >
            <div style={{ fontSize: '10px', lineHeight: '2.2' }}>
              <div><strong>Account Holder Name:</strong> {data.companyName || 'V K CONTROL SYSTEM PRIVATE LIMITED'}</div>
              <div><strong>Bank Name:</strong> {data.bankName || 'ICICI LTD.'}</div>
              <div><strong>Account Number:</strong> {data.accountHolderName || '696905600545'}</div>
              <div><strong>Branch Name:</strong> {data.branchName || 'JAY STHAMBH, AMRAVATI'}</div>
              <div><strong>IFSC Code:</strong> {data.ifscCode || 'ICIC0006969'}</div>
            </div>
          </div>

          {/* Terms & Conditions */}
          <div style={{ marginTop: '45px' }}>
            <div style={{ fontWeight: 'bold', fontSize: '10px', marginTop: '5px', marginBottom: '5px' }}>Terms & Conditions</div>
            <div style={{ fontSize: '9px', lineHeight: '1.5' }}>
              <div><em>Note for Invoice</em></div>
              {data.termsType === 'custom' && data.customTerms ? (
                <div>{data.customTerms}</div>
              ) : data.selectedTerms && data.selectedTerms.length > 0 ? (
                data.selectedTerms.map((term, index) => (
                  <div key={index}>{index + 1}. {term}</div>
                ))
              ) : (
                <>
                  <div>1. Check the invoice amount and confirm.</div>
                  <div>2. Payment should be made to the mentioned account only.</div>
                  <div>3. The 30-day return policy is applicable to non-broken products only.</div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Totals */}
        <div style={{ minWidth: '300px', marginBottom: "40px" }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '10px', marginBottom: '15px' }}>
            <tbody>
              <tr>
                <td style={{ padding: '5px', textAlign: 'right', fontWeight: 'bold' }}>Total Taxable Value</td>
                <td style={{ padding: '5px', textAlign: 'right', fontWeight: 'bold' }}>₹{totals.totalTaxableValue > 0 ? totals.totalTaxableValue.toFixed(2) : '1,00,000.00'}</td>
              </tr>
              <tr>
                <td style={{ padding: '5px', textAlign: 'right', fontWeight: 'bold' }}>Total Tax Amount</td>
                <td style={{ padding: '5px', textAlign: 'right', fontWeight: 'bold' }}>₹{totals.totalTaxAmount > 0 ? totals.totalTaxAmount.toFixed(2) : '18,000.00'}</td>
              </tr>
              <tr>
                <td style={{ padding: '5px', textAlign: 'right', fontWeight: 'bold' }}>Total Value (in figure)</td>
                <td style={{ padding: '5px', textAlign: 'right', fontWeight: 'bold' }}>₹{totals.grandTotal > 0 ? totals.grandTotal.toFixed(2) : '1,18,000'}</td>
              </tr>
              <tr>
                <td style={{ padding: '5px', textAlign: 'right', fontWeight: 'bold' }}>Total Value (in words)</td>
                <td style={{ padding: '5px', textAlign: 'right', fontWeight: 'bold', fontSize: '9px' }}>
                  ₹ {totals.grandTotal > 0 ? numberToWords(totals.grandTotal) : 'One Lakh Eighteen Thousand Only'}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Signature */}
          <div className='text-end' style={{ fontSize: '12px', color: '#666', marginTop: '50px' }}>
            For {data.companyName || "NTT ORG "}
          
            <p className='text-end' style={{ fontSize: '12px', marginTop: '5px' }}>
              Provider Signature
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceTemplate1;