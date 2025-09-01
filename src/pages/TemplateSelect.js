import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import InvoiceTemplates from "../components/InvoiceTemplates";
import { generateInvoicePDF as generatePDF } from "../utils/pdfGenerator";
import InvoiceTemplate1 from "../components/Templatees/InvoiceTemplate1";
import { saveAs } from "file-saver";

export default function TemplateSelect() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [showInvoice, setShowInvoice] = useState(false);
    const [invoiceData, setInvoiceData] = useState({});

    // Load data from location state or localStorage
    useEffect(() => {
        if (state?.form) {
            setInvoiceData(state.form);
            localStorage.setItem('currentInvoice', JSON.stringify(state.form));
        } else {
            const savedData = localStorage.getItem('currentInvoice');
            if (savedData) {
                setInvoiceData(JSON.parse(savedData));
            }
        }
    }, [state]);

    //   const handleDownload = async () => {
    //     if (!selectedTemplate) return alert("Select a template first!");
    //     try {
    //       const filePath = await generatePDF(invoiceData, selectedTemplate);
    //       await window.db.addInvoice(
    //         invoiceData.invoiceTitle || "Invoice", 
    //         filePath
    //       );
    //       navigate("/");
    //     } catch (error) {
    //       console.error("Error generating PDF:", error);
    //       alert("Failed to generate invoice. Please try again.");
    //     }
    //   };
    const handleDownload = async () => {
        if (!selectedTemplate) return alert("Select a template first!");
      
        try {
          let pdfBytes;
          
          if (window.electron) {
            // Use Electron's PDF generation
            pdfBytes = await window.electron.generatePDF(invoiceData);
          } else {
            // Use browser-based PDF generation
            pdfBytes = await generatePDF(invoiceData, selectedTemplate.id);
          }
          
          const blob = new Blob([pdfBytes], { type: "application/pdf" });
          saveAs(blob, `invoice_${invoiceData.invoiceNumber}.pdf`);
      
          // Save to database
          const invoiceToSave = {
            ...invoiceData,
            pdfPath: `invoice_${invoiceData.invoiceNumber}.pdf`,
            createdAt: new Date().toISOString()
          };
      
          if (window.db) {
            await window.db.addInvoice(invoiceToSave);
          }
          
          navigate("/dashboard");
        } catch (error) {
          console.error("Error generating PDF:", error);
          alert("Failed to generate invoice. Please try again.");
        }
      };

    const handleTemplateSelect = (template) => {
        setSelectedTemplate(template);
        setShowInvoice(true);
    };

    return (
        <div className="container mt-4">
            {/* <h4 className="mb-4">Select Invoice Template</h4> */}

            {!showInvoice && (
                <InvoiceTemplates
                    invoiceData={invoiceData}
                    onSelect={handleTemplateSelect}
                />
            )}

{showInvoice && selectedTemplate && (
  <div id="invoice-print-area" className="position-relative">
    <button
      className="btn btn-sm btn-danger position-absolute no-print"
      style={{ top: '10px', right: '10px', zIndex: 1000 }}
      onClick={() => setShowInvoice(false)}
    >
      <i className="bi bi-x-lg"></i> Close
    </button>
    <div className="invoice-print-area">
    {selectedTemplate.component &&
      React.createElement(selectedTemplate.component, { invoiceData })

    }
    </div>
  </div>
)}

<div className="mt-4 text-end mx-5 px-5 mb-3 no-print">
  {showInvoice && (
    <>
      <button className="btn btn-secondary me-2" onClick={() => navigate("/")}>
        Cancel
      </button>
      <button className="btn btn-primary" onClick={() => window.print()}>
        Print Invoice
      </button>
    </>
  )}

            </div>
        </div>
    );
}