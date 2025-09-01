// utils/pdfGenerator.js
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function generateInvoicePDF(invoiceData, templateId) {
  const pdfDoc = await PDFDocument.create();
  
  // Set A4 size (595.28 x 841.89 points)
  const page = pdfDoc.addPage([595.28, 841.89]);
  const { width, height } = page.getSize();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  
  let yPosition = height - 50;
  
  // Add logo if exists
  if (invoiceData.logo) {
    try {
      const logoImage = await pdfDoc.embedJpg(invoiceData.logo);
      const logoDims = logoImage.scale(0.5);
      page.drawImage(logoImage, {
        x: 50,
        y: yPosition - 30,
        width: logoDims.width,
        height: logoDims.height,
      });
      yPosition -= 60;
    } catch (error) {
      console.warn("Could not embed logo:", error);
    }
  }
  
  // Business Information
  page.drawText(invoiceData.businessName, {
    x: 50,
    y: yPosition,
    size: 16,
    font: fontBold,
    color: rgb(0, 0, 0),
  });
  yPosition -= 20;
  
  page.drawText(invoiceData.website, {
    x: 50,
    y: yPosition,
    size: 10,
    font: font,
    color: rgb(0, 0, 0),
  });
  yPosition -= 15;
  
  page.drawText(invoiceData.email, {
    x: 50,
    y: yPosition,
    size: 10,
    font: font,
    color: rgb(0, 0, 0),
  });
  yPosition -= 15;
  
  page.drawText(invoiceData.businessAddress, {
    x: 50,
    y: yPosition,
    size: 10,
    font: font,
    color: rgb(0, 0, 0),
  });
  yPosition -= 15;
  
  page.drawText(`TAX ID: ${invoiceData.taxId}`, {
    x: 50,
    y: yPosition,
    size: 10,
    font: font,
    color: rgb(0, 0, 0),
  });
  yPosition -= 30;
  
  // Draw line separator
  page.drawLine({
    start: { x: 50, y: yPosition },
    end: { x: width - 50, y: yPosition },
    thickness: 1,
    color: rgb(0, 0, 0),
  });
  yPosition -= 30;
  
  // Billed To section
  page.drawText("Billed to", {
    x: 50,
    y: yPosition,
    size: 14,
    font: fontBold,
    color: rgb(0, 0, 0),
  });
  yPosition -= 20;
  
  page.drawText(invoiceData.customerName, {
    x: 50,
    y: yPosition,
    size: 12,
    font: fontBold,
    color: rgb(0, 0, 0),
  });
  yPosition -= 15;
  
  page.drawText(invoiceData.customerAddress, {
    x: 50,
    y: yPosition,
    size: 10,
    font: font,
    color: rgb(0, 0, 0),
  });
  yPosition -= 15;
  
  page.drawText(invoiceData.customerPhone || "", {
    x: 50,
    y: yPosition,
    size: 10,
    font: font,
    color: rgb(0, 0, 0),
  });
  yPosition -= 30;
  
  // Invoice details on right side
  const rightX = width - 200;
  let rightY = height - 50;
  
  page.drawText(`Invoice #: ${invoiceData.invoiceNumber}`, {
    x: rightX,
    y: rightY,
    size: 10,
    font: font,
    color: rgb(0, 0, 0),
  });
  rightY -= 15;
  
  if (invoiceData.reference) {
    page.drawText(`Reference: ${invoiceData.reference}`, {
      x: rightX,
      y: rightY,
      size: 10,
      font: font,
      color: rgb(0, 0, 0),
    });
    rightY -= 15;
  }
  
  page.drawText(`Total: $${invoiceData.grandTotal?.toFixed(2)}`, {
    x: rightX,
    y: rightY,
    size: 14,
    font: fontBold,
    color: rgb(1, 0.4, 0), // Orange color for total
  });
  rightY -= 30;
  
  // Continue with the rest of the invoice content...
  // Add items table, totals, etc.
  
  // Items table
  yPosition -= 50;
  page.drawText("ITEM DETAIL", {
    x: 50,
    y: yPosition,
    size: 14,
    font: fontBold,
    color: rgb(0, 0, 0),
  });
  yPosition -= 30;
  
  // Draw table headers
  page.drawText("Item Name", {
    x: 50,
    y: yPosition,
    size: 10,
    font: fontBold,
    color: rgb(0, 0, 0),
  });
  
  page.drawText("QTY", {
    x: 350,
    y: yPosition,
    size: 10,
    font: fontBold,
    color: rgb(0, 0, 0),
  });
  
  page.drawText("RATE", {
    x: 400,
    y: yPosition,
    size: 10,
    font: fontBold,
    color: rgb(0, 0, 0),
  });
  
  page.drawText("AMOUNT", {
    x: 480,
    y: yPosition,
    size: 10,
    font: fontBold,
    color: rgb(0, 0, 0),
  });
  
  yPosition -= 20;
  
  // Draw items
  invoiceData.items?.forEach((item) => {
    page.drawText(item.name, {
      x: 50,
      y: yPosition,
      size: 10,
      font: font,
      color: rgb(0, 0, 0),
    });
    
    page.drawText(item.quantity.toString(), {
      x: 350,
      y: yPosition,
      size: 10,
      font: font,
      color: rgb(0, 0, 0),
    });
    
    page.drawText(`$${item.amount.toFixed(2)}`, {
      x: 400,
      y: yPosition,
      size: 10,
      font: font,
      color: rgb(0, 0, 0),
    });
    
    page.drawText(`$${item.total.toFixed(2)}`, {
      x: 480,
      y: yPosition,
      size: 10,
      font: font,
      color: rgb(0, 0, 0),
    });
    
    yPosition -= 15;
    
    if (item.description) {
      page.drawText(item.description, {
        x: 50,
        y: yPosition,
        size: 8,
        font: font,
        color: rgb(0.4, 0.4, 0.4),
      });
      yPosition -= 12;
    }
    
    yPosition -= 5;
  });
  
  // Draw totals
  yPosition -= 20;
  
  page.drawText("Subtotal:", {
    x: 400,
    y: yPosition,
    size: 10,
    font: font,
    color: rgb(0, 0, 0),
  });
  
  page.drawText(`$${invoiceData.subtotal?.toFixed(2)}`, {
    x: 480,
    y: yPosition,
    size: 10,
    font: font,
    color: rgb(0, 0, 0),
  });
  
  yPosition -= 15;
  
  page.drawText("Tax (10%):", {
    x: 400,
    y: yPosition,
    size: 10,
    font: font,
    color: rgb(0, 0, 0),
  });
  
  page.drawText(`$${invoiceData.taxAmount?.toFixed(2)}`, {
    x: 480,
    y: yPosition,
    size: 10,
    font: font,
    color: rgb(0, 0, 0),
  });
  
  yPosition -= 20;
  
  page.drawText("Total:", {
    x: 400,
    y: yPosition,
    size: 12,
    font: fontBold,
    color: rgb(0, 0, 0),
  });
  
  page.drawText(`$${invoiceData.grandTotal?.toFixed(2)}`, {
    x: 480,
    y: yPosition,
    size: 12,
    font: fontBold,
    color: rgb(0, 0, 0),
  });
  
  // Footer
  yPosition = 50;
  
  page.drawText("Thanks for the business.", {
    x: width / 2 - 80,
    y: yPosition,
    size: 10,
    font: fontBold,
    color: rgb(0, 0, 0),
  });
  
  yPosition -= 15;
  
  page.drawText("Terms & Conditions", {
    x: width / 2 - 50,
    y: yPosition,
    size: 8,
    font: font,
    color: rgb(0.4, 0.4, 0.4),
  });
  
  yPosition -= 10;
  
  page.drawText("Please pay within 15 days of receiving this invoice.", {
    x: width / 2 - 120,
    y: yPosition,
    size: 8,
    font: font,
    color: rgb(0.4, 0.4, 0.4),
  });

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}