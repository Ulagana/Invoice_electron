const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");
const fs = require("fs");
const path = require("path");
const { app } = require("electron");

async function generateInvoicePDF(data) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([600, 800]);
  const { height } = page.getSize();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  page.drawText(`Invoice: ${data.subject}`, {
    x: 50,
    y: height - 50,
    size: 18,
    font,
    color: rgb(0, 0, 0),
  });

  const pdfBytes = await pdfDoc.save();
  const filePath = path.join(app.getPath("documents"), `invoice_${Date.now()}.pdf`);
  fs.writeFileSync(filePath, pdfBytes);

  return filePath;
}

module.exports = { generateInvoicePDF };
