import React from 'react';

const ProfessionalInvoiceTemplate = ({ invoiceData = {} }) => {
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
    <div className=' invoice-template-1 p-4' style={{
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
            //   backgroundColor: '#4a90e2', 
            //   color: 'white', 
              // padding: '8px 20px', 
              fontSize: '16px', 
              fontWeight: 'bold',
              
              // borderRadius: '4px'
            }}>
              TAX INVOICE
            </div>
            {/* <div style={{ fontSize: '12px' }}>
              <div><strong>Original for Recipient</strong></div>
              <div style={{ fontSize: '14px', fontWeight: 'bold' }}>{data.invoiceNumber || 'IN-1'}</div>
            </div>*/}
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
                <div style={{ textAlign: 'right', padding: '2px', fontWeight: 'bold' }}>{data.invoiceNumber || 'IN-1'}</div>
              </tr>
              
              <tr>
                <td style={{ textAlign: 'left', padding: '2px' }}>Invoice Date:</td>
                <td style={{ textAlign: 'right', padding: '2px', fontWeight: 'bold' }}>{formatDate(data.invoiceDate) || '02 - Oct - 2024'}</td>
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
                <td style={{ textAlign: 'left', padding: '2px' }}>Mode of Traveling:</td>
                <td style={{ textAlign: 'right', padding: '2px', fontWeight: 'bold' }}>{data.modeOfTransport || 'Road'}</td>
              </tr>
              <tr>
                <td style={{ textAlign: 'left', padding: '2px' }}>Vehicle Number:</td>
                <td style={{ textAlign: 'right', padding: '2px', fontWeight: 'bold' }}>{data.vehicleNumber}</td>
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
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{data.billingTo || 'Same State GST Client'}</div>
            {/* <div>{data.billingGstNumber || 'Kovid'}</div> */}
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

            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{data.shippingTo || data.billingTo || 'Same State Other State Shipping'}</div>
            <div style={{ marginTop: '5px' }}>
              {(data.shippingAddress || data.billingAddress) ? 
                (data.shippingAddress || data.billingAddress).split('\n').map((line, i) => <div key={i}>{line}</div>) :
                'Delhi Address, New Delhi, DL (07) 100100, IN'
              }
            </div>
            <div><strong>Phone:</strong> {data.billingMobile || '+91 123456789'} </div>
            <div><strong>GSTIN:</strong> {data.billingGstNumber || '27AAFCV2449G1Z7'} </div>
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
      <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center', width: '10%' }}>HSN</th>
      <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center', width: '8%' }}>Qty</th>
      <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right', width: '10%' }}>Price (₹)</th>
      <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right', width: '12%' }}>Taxable Value</th>
      <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center', width: '8%' }}>Tax %</th>
      {!isIGST && (
        <>
      <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right', width: '9%' }}>CGST (%)</th>
      <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right', width: '9%' }}>SGST (%)</th>
      </>)}
      {isIGST &&
      <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right', width: '9%' }}>IGST (%)</th> }
      <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right', width: '12%' }}>Amount (₹)</th>
    </tr>
  </thead>
  <tbody>
    {data.items && data.items.length > 0 ? data.items.map((item, index) => {
      const quantity = Number(item.quantity) || 0;
      const unitPrice = Number(item.unitPrice) || 0;
      const taxRate = Number(item.taxRate) || 0;
      const taxableValue = quantity * unitPrice;
      
      // Get CGST, SGST, IGST from item or calculate based on tax type
      const cgst = Number(item.cgst) || 0;
      const sgst = Number(item.sgst) || 0;
      const igst = Number(item.igst) || 0;
      
      const totalTax = cgst + sgst + igst;
      const totalAmount = taxableValue + totalTax;
      const isIGST = data.items.some(item => item.igst > 0);


      return (
        <tr key={index}>
          <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{index + 1}</td>
          <td style={{ border: '1px solid #ccc', padding: '8px' }}>
            <div style={{ fontWeight: 'bold' }}>{item.description || 'Item'}</div>
          </td>
          <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{item.hscNumber || item.hsnCode || ''}</td>
          <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{quantity}</td>
          <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>{unitPrice.toFixed(2)}</td>
          <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>{taxableValue.toFixed(2)}</td>
          <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{taxRate}%</td>
          {!isIGST && (
             <>
          <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>
            {/* {cgst > 0 ? cgst.toFixed(2) : '-'} <br /> */}
            {item.taxRate ? `${(item.taxRate / 2).toFixed(1)}%` : '-'}

          </td>
          <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>
            {/* {sgst > 0 ? sgst.toFixed(2) : '-'} */}
            {item.taxRate ? `${(item.taxRate / 2).toFixed(1)}%` : '-'}
          </td>
          </>
          )}
          {isIGST && (
          <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>
            {/* {igst > 0 ? igst.toFixed(2) : '-'} */}
            {item.taxRate ? `${(item.taxRate).toFixed(1)}%` : '-'}

          </td>
    )}
          <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right', fontWeight: 'bold' }}>{totalAmount.toFixed(2)}</td>
        </tr>
      );
    }) : (
      <tr>
        <td colSpan="11" style={{ border: '1px solid #ccc', padding: '20px', textAlign: 'center' }}>No items found</td>
      </tr>
    )}
    
    {/* Total Row */}
    <tr style={{ backgroundColor: '#f8f9fa', fontWeight: 'bold' }}>
      <td  colSpan={isIGST ? 5 : 5} style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>Total</td>
      <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>
        {data.totalTaxableValue ? data.totalTaxableValue.toFixed(2) : '0.00'}
      </td>
      <td style={{ border: '1px solid #ccc', padding: '8px' }}></td>
      {!isIGST && (
        <>
      <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>
        {/* {data.totalCgst > 0 ? data.totalCgst.toFixed(2) : '-'} */}
        {/* {tax ? `${(tax / 2).toFixed(1)}%` : '-'} */}

      </td>
      <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>
        {/* {data.totalSgst > 0 ? data.totalSgst.toFixed(2) : '-'} */}
        {/* {tax ? `${(tax / 2).toFixed(1)}%` : '-'} */}

      </td>
      </>)}
      {isIGST && (
      <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>
        {/* {data.totalIgst > 0 ? data.totalIgst.toFixed(2) : '-'} */}
        {/* {tax ? `${(tax ).toFixed(1)}%` : '-'} */}
      </td>
      )}
      <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>
        {data.grandTotal ? data.grandTotal.toFixed(2) : '0.00'}
      </td>
    </tr>
    
    {/* Tax Summary Row */}
    <tr style={{ backgroundColor: '#e8f4f8' }}>
      <td colSpan="11" style={{ border: '1px solid #ccc', padding: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong>Tax Summary:</strong>
            {data.totalCgst > 0 && (
              <span style={{ marginLeft: '20px' }}>CGST: ₹{data.totalCgst.toFixed(2)}</span>
            )}
            {data.totalSgst > 0 && (
              <span style={{ marginLeft: '20px' }}>SGST: ₹{data.totalSgst.toFixed(2)}</span>
            )}
            {data.totalIgst > 0 && (
              <span style={{ marginLeft: '20px' }}>IGST: ₹{data.totalIgst.toFixed(2)}</span>
            )}
            <span style={{ marginLeft: '20px' }}>Total Tax: ₹{data.totalTaxAmount ? data.totalTaxAmount.toFixed(2) : '0.00'}</span>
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
      <div style={{ display: 'flex', gap: '30px',marginBottom:'30px' }}>
        {/* Left Column - Bank Details */}
        <div style={{ flex: 1 }}>
          {/* Bank Details */}
          <div >
            <div style={{ fontSize: '10px', lineHeight: '2.2' }}>
              <div><strong>Account Holder Name:</strong> {data.accountHolderName || 'V K CONTROL SYSTEM PRIVATE LIMITED'}</div>
              <div><strong>Bank Name:</strong> {data.bankName || 'ICICI LTD.'}</div>
              {/* <div><strong>Account Number:</strong> {data.accountNumber || '696905600545'}</div> */}
              <div><strong>Branch Name:</strong> {data.branchName || 'JAY STHAMBH, AMRAVATI'}</div>
              <div><strong>IFSC Code:</strong> {data.ifscCode || 'ICIC0006969'}</div>
            </div>
          </div>

        

          

          {/* Terms & Conditions */}
          <div style={{ marginTop: '45px' }}>
            <div style={{ fontWeight: 'bold', fontSize: '10px',marginTop: '5px', marginBottom: '5px' }}>Terms & Conditions</div>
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
        <div style={{ minWidth: '300px',marginBottom:"40px" }}>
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
          {/* <div style={{ 
            textAlign: 'center', 
            marginTop: '40px',
            borderTop: '1px solid #ccc',
            paddingTop: '20px'
          }}>
            <div style={{ 
              fontStyle: 'italic', 
              fontSize: '14px', 
              marginBottom: '5px',
              fontFamily: 'cursive'
            }}>
              Signature
            </div> 
            <div style={{ fontSize: '8px', color: '#666' }}>
              For Company Name
            </div> */}
            <div className='text-end' style={{ fontSize: '12px', color: '#666' , marginTop: '50px'}}>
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

export default ProfessionalInvoiceTemplate;