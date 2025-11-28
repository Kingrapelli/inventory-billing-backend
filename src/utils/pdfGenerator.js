// src/utils/pdfGenerator.js
const PDFDocument = require('pdfkit');

function generateInvoicePdf(res, bill, customer, items) {
    const doc = new PDFDocument({ margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
        'Content-Disposition',
        `attachment; filename=invoice_${bill.invoiceNumber}.pdf`
    );

    doc.pipe(res);

    // Header
    doc
        .fontSize(22)
        .text("Smart Inventory & Billing System", { align: "center" })
        .moveDown();

    // Invoice Info
    doc.fontSize(14).text(`Invoice Number: ${bill.invoiceNumber}`);
    doc.text(`Date: ${bill.createdAt.toDateString()}`);

    doc.moveDown();

    // Customer Info
    doc.fontSize(16).text("Customer Details");
    doc.fontSize(14).text(`Name: ${customer.name}`);
    if (customer.phone) doc.text(`Phone: ${customer.phone}`);
    if (customer.email) doc.text(`Email: ${customer.email}`);
    if (customer.address) doc.text(`Address: ${customer.address}`);
    doc.moveDown();

    // Table Header
    doc.fontSize(16).text("Items");
    doc.moveDown();

    doc.fontSize(14);

    items.forEach((item) => {
        doc.text(
            `${item.product.name}  |  Qty: ${item.quantity}  |  Price: ₹${item.unitPrice}  |  Total: ₹${item.lineTotal}`
        );
    });

    doc.moveDown();

    doc.fontSize(16).text(`Grand Total: ₹${bill.totalAmount}`, {
        align: "right",
    });

    doc.end();
}

module.exports = generateInvoicePdf;
