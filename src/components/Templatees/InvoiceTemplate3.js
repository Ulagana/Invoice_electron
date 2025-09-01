import React from 'react';

const CorporateProfessionalInvoice = ({ invoiceData = {} }) => {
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

  // Default data structure to match the new form
  const data = {
    // Company Details
    companyName: '',
    companyAddress: '',
    companyContact: '',
    companyEmail: '',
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
  const isIGST = data.items.some(item => item.igst > 0);
  const tax = Number(data.items[0]?.taxRate) || 0;



  return (
    <div className='invoice-template-2' style={{
      maxWidth: '850px',
      margin: '0 auto',
      fontFamily: 'Georgia, serif',
      backgroundColor: '#fff',
      border: '1px solid #ddd',
      padding: '5px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          }}>
      {/* Corporate Header */}
      <div style={{ 
        backgroundColor: '#1e3a5f',
        color: 'white',
        padding: '30px',
        position: 'relative'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            {data.logo ? (
              <img 
                src={data.logo} 
                alt="Logo" 
                style={{ 
                  maxHeight: '60px',
                  filter: 'brightness(0) invert(1)'
                }} 
              />
            ) : (
              <h1 style={{ 
                margin: 0,
                fontSize: '28px',
                fontWeight: 'normal',
                letterSpacing: '1px'
              }}>
                {data.companyName || 'COMPANY NAME'}
              </h1>
            )}
          </div>
          <div style={{ 
            textAlign: 'right',
            fontSize: '32px',
            marginBottom:'12px',
            fontWeight: '300',
            letterSpacing: '2px'
          }}>
            INVOICE
          </div>
        </div>

        <div style={{ 
          position: 'absolute',
          bottom: '30px',
          right: '30px',
          backgroundColor: '#f8f9fa',
          color: '#1e3a5f',
          padding: '15px 30px',
          borderRadius: '5px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '12px', marginBottom: '5px' }}>Invoice Number</div>
          <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{data.invoiceNumber || 'INV-001'}</div>
        </div>
      </div>

      <div style={{ padding: '40px 30px 30px' }}>
        {/* Company and Date Info */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px' }}>
          <div style={{ fontSize: '12px', lineHeight: '1.8' }}>
            {data.companyAddress && data.companyAddress.split('\n').map((line, i) => <div key={i}>{line}</div>)}
            {data.companyWebsite && <div>Website: {data.companyWebsite}</div>}
            {data.companyContact && <div>Contact: {data.companyContact}</div>}
            {data.companyEmail && <div>Email: {data.companyEmail}</div>}
            {data.gstNumber && <div>GST Number: {data.gstNumber}</div>}
          </div>
          <div style={{ textAlign: 'right', fontSize: '12px' }}>
            <div><strong>Invoice Date:</strong> {formatDate(data.invoiceDate)}</div>
            <div><strong>Due Date:</strong> {formatDate(data.dueDate)}</div>
            {data.poNumber && <div><strong>PO Number:</strong> {data.poNumber}</div>}
            {data.eWayBill && <div><strong>E-Way Bill:</strong> {data.eWayBill}</div>}
            {data.modeOfTransport && <div><strong>Mode of Transport:</strong> {data.modeOfTransport}</div>}
            {data.vehicleNumber && <div><strong>Vehicle Number:</strong> {data.vehicleNumber}</div>}
          </div>
        </div>

        {/* Amount Due Box */}
        <div style={{ 
          backgroundColor: '#1e3a5f',
          color: 'white',
          padding: '15px 25px',
          marginBottom: '8px', 
          borderRadius: '8px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ fontSize: '18px' }}>Amount Due:</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>₹{totals.grandTotal.toFixed(2)}</div>
        </div>

        {/* Billing and Shipping */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '30px',
          marginBottom: '40px',
          backgroundColor: '#f8f9fa',
          padding: '20px',
          borderRadius: '8px'
        }}>
          <div>
            <h3 style={{
              margin: '0 0 15px 0',
              fontSize: '14px',
              color: '#1e3a5f',
              textTransform: 'uppercase'
            }}>
              Billing Information
            </h3>
            <div style={{ fontSize: '13px' }}>
              <strong>{data.billingTo}</strong>
              <div style={{ marginTop: '8px', color: '#666' }}>
                {data.billingAddress && data.billingAddress.split('\n').map((line, i) => <div key={i}>{line}</div>)}
                {data.billingMobile && <div>Phone: {data.billingMobile}</div>}
                {data.billingGstNumber && <div>GSTIN: {data.billingGstNumber}</div>}
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ 
              margin: '0 0 15px 0',
              fontSize: '14px',
              color: '#1e3a5f',
              textTransform: 'uppercase'
            }}>
              Shipping Information
            </h3>
            <div style={{ fontSize: '13px' }}>
              <strong>{data.shippingTo || data.billingTo}</strong>
              <div style={{ marginTop: '8px', color: '#666' }}>
                {(data.shippingAddress || data.billingAddress) && 
                  (data.shippingAddress || data.billingAddress).split('\n').map((line, i) => <div key={i}>{line}</div>)}
                {(data.shippingMobile || data.billingMobile) && <div>Phone: {data.shippingMobile || data.billingMobile}</div>}
                {(data.shippingGstNumber || data.billingGstNumber) && <div>GSTIN: {data.shippingGstNumber || data.billingGstNumber}</div>}
              </div>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <table style={{ 
          width: '100%',
          borderCollapse: 'collapse',
          marginBottom: '30px'
        }}>
          <thead>
  <tr style={{ backgroundColor: '#1e3a5f', color: 'white' }}>
    <th style={{ padding: '8px', fontSize: '12px', textAlign: 'left', width: '5%' }}>S.No</th>
    <th style={{ padding: '8px', fontSize: '12px', textAlign: 'left', width: '20%' }}>Des</th>
    <th style={{ padding: '8px', fontSize: '12px', textAlign: 'center', width: '10%' }}>HSC</th>
    <th style={{ padding: '8px', fontSize: '12px', textAlign: 'center', width: '8%' }}>Qty</th>
    <th style={{ padding: '8px', fontSize: '12px', textAlign: 'center', width: '12%' }}>Price (₹)</th>
    <th style={{ padding: '8px', fontSize: '12px', textAlign: 'center', width: '12%' }}>Taxable Value (₹)</th>
    <th style={{ padding: '6px', fontSize: '12px', textAlign: 'right', width: '8%' }}>Tax (%)</th>
    {!isIGST && (
      <>
        <th style={{ padding: '4px', fontSize: '11px', textAlign: 'right', width: '8%' }}>CGST (%)</th>
        <th style={{ padding: '4px', fontSize: '11px', textAlign: 'right', width: '8%' }}>SGST (%)</th>
      </>
    )}
    {isIGST && (
      <th style={{ padding: '4px', fontSize: '11px', textAlign: 'right', width: '10%' }}>IGST (%)</th>
    )}
    <th style={{ padding: '8px', fontSize: '12px', textAlign: 'center', width: '15%' }}>Amount (₹)</th>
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
              const isIGST = data.items.some(item => item.igst > 0);
              const formatCurrency = (amount) => {
                if (amount >= 10000000) { // 1 crore
                  return `₹${(amount / 10000000).toFixed(2)}Cr`;
                } else if (amount >= 100000) { // 1 lakh
                  return `₹${(amount / 100000).toFixed(2)}L`;
                } else if (amount >= 1000) { // 1 thousand
                  return `₹${(amount / 1000).toFixed(2)}K`;
                }
                return `₹${amount.toFixed(2)}`;
              };


              return (
                <tr key={index} style={{ borderBottom: '1px solid #e0e0e0' }}>
                  <td style={{ padding: '8px', fontSize: '12px' }}>{index + 1}</td>
                  <td style={{ padding: '8px', fontSize: '12px', width:'20%' }}>{item.description || 'Item Description'}</td>
                  <td style={{ padding: '8px', fontSize: '12px', textAlign: 'center' }}>{item.hscNumber || item.hsnCode || '-'}</td>
                  <td style={{ padding: '8px', fontSize: '12px', textAlign: 'center' }}>{quantity}</td>
                  <td style={{ padding: '8px', fontSize: '12px', textAlign: 'center' }}>₹{unitPrice.toFixed(2)}</td>
                  <td style={{ padding: '8px', fontSize: '12px', textAlign: 'center' }}>₹{taxableValue.toFixed(2)}</td>
                  <td style={{ padding: '6px', fontSize: '12px', textAlign: 'right' }}>
                    {/* <div>{taxAmount.toFixed(2)}</div> */}
                       {taxRate}%</td>
                       {!isIGST && (
                            <>
                          <td style={{ padding: '4px',  fontSize: '12px', textAlign: 'right' }}>
                            {/* {cgst > 0 ? cgst.toFixed(2) : '-'} <br /> */}
                            {item.taxRate ? `${(item.taxRate / 2).toFixed(1)}%` : '-'}

                          </td>
                          <td style={{ padding: '4px',  fontSize: '12px', textAlign: 'right' }}>
                            {/* {sgst > 0 ? sgst.toFixed(2) : '-'} */}
                            {item.taxRate ? `${(item.taxRate / 2).toFixed(1)}%` : '-'}
                          </td>
                          </>
                          )}
                          {isIGST && (
                          <td style={{padding: '4px', fontSize: '12px', textAlign: 'right' }}>
                            {/* {igst > 0 ? igst.toFixed(2) : '-'} */}
                            {item.taxRate ? `${(item.taxRate).toFixed(1)}%` : '-'}

                          </td>
                    )}
                  <td style={{ padding: '8px', fontSize: '12px', textAlign: 'center', fontWeight: 'bold' }}>₹{totalAmount.toFixed(2)}</td>
                </tr>
              );
            }) : (
              <tr>
                <td colSpan="8" style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                  No items added
                </td>
              </tr>
            )}

            {/* Total Row */}
            <tr style={{ backgroundColor: '#f8f9fa', fontWeight: 'bold', fontSize: '12px' }}>
  <td colSpan={isIGST ? 5 : 5} style={{ padding: '8px', textAlign: 'right' }}>Total Amount</td>
  <td style={{ padding: '8px', textAlign: 'right' }}>₹{totals.totalTaxableValue.toFixed(2)}</td>
  <td style={{ padding: '8px', textAlign: 'right' }}></td>
   {!isIGST &&  (
   <>  <td style={{ padding: '8px', textAlign: 'right' }}>{tax ? `${(tax / 2).toFixed(1)}%` : '-'}</td>
  <td style={{ padding: '8px', textAlign: 'right' }}>{tax ? `${(tax / 2).toFixed(1)}%` : '-'}</td> </>
   )}
   {isIGST && (
  <td style={{ padding: '8px', textAlign: 'right' }}>{tax ? `${(tax ).toFixed(1)}%` : '-'}</td>
   )}
  {/* <td style={{ padding: '8px', textAlign: 'right' }}>₹{totals.totalTaxAmount.toFixed(2)}</td> */}
  <td style={{ padding: '8px', textAlign: 'right' }}>₹{totals.grandTotal.toFixed(2)}</td>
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

        {/* Summary Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '30px'
        }}>
          {/* Bank Details */}
          <div style={{
            backgroundColor: '#f8f9fa',
            padding: '20px',
            borderRadius: '8px'
          }}>
            <h4 style={{ margin: '0 0 15px 0', color: '#1e3a5f' }}>Bank Details</h4>
            <div style={{ fontSize: '12px', lineHeight: '1.8' }}>
              <div><strong>Account Holder Name:</strong> {data.companyName || 'Company Name'}</div>
              <div><strong>Bank Name:</strong> {data.bankName || 'Bank Name'}</div>
              <div><strong>Account Number:</strong> {data.accountHolderName || '000000000000'}</div>
              <div><strong>Branch Name:</strong> {data.branchName || 'Branch Name'}</div>
              <div><strong>IFSC Code:</strong> {data.ifscCode || 'IFSC0000000'}</div>
            </div>
          </div>

          {/* Total */}
          <div style={{ textAlign: 'right' }}>
            <div style={{ 
              backgroundColor: '#1e3a5f',
              color: 'white',
              padding: '20px',
              borderRadius: '8px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Total Taxable Value:</span>
                <span>₹{totals.totalTaxableValue.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Total Tax Amount:</span>
                <span>₹{totals.totalTaxAmount.toFixed(2)}</span>
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                borderTop: '2px solid white',
                paddingTop: '10px',
                fontSize: '18px',
                fontWeight: 'bold'
              }}>
                <span>Total Value:</span>
                <span>₹{totals.grandTotal.toFixed(2)}</span>
              </div>
              <div style={{ marginTop: '15px', fontSize: '12px', textAlign: 'center' }}>
                <div><strong>Total Value (in words):</strong></div>
                <div style={{ marginTop: '5px' }}>₹ {numberToWords(totals.grandTotal)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Terms & Conditions */}
        <div style={{ marginTop: '30px', fontSize: '11px', color: '#666' }}>
          <h4 style={{ color: '#1e3a5f' }}>Terms & Conditions</h4>
          {data.termsType === 'custom' && data.customTerms ? (
            <div>{data.customTerms}</div>
          ) : data.selectedTerms && data.selectedTerms.length > 0 ? (
            data.selectedTerms.map((term, index) => (
              <div key={index}>• {term}</div>
            ))
          ) : (
            <>
              <div>• Check the invoice amount and confirm.</div>
              <div>• Payment should be made to the mentioned account only.</div>
              <div>• The 30-day return policy is applicable to non-broken products only.</div>
            </>
          )}
        </div>

        {/* Signature Section */}
        <div style={{ 
          // marginTop: '40px',
          textAlign: 'right',
          // paddingTop: '30px'
        }}>
          <div style={{ fontSize: '12px', color: '#666' }}>
            For {data.companyName || "Company Name"}
          </div>
          <div style={{ marginTop: '0px', fontSize: '12px' }}>
            ____________________________
          </div>
          <div style={{ fontSize: '12px', marginTop: '5px' }}>
            Authorized Signature
          </div>
        </div>
      </div>
    </div>

  );
};

export default CorporateProfessionalInvoice;
