// src/utils/generateInvoiceNumber.js
module.exports = function generateInvoiceNumber(lastInvoiceNumber) {
    const year = new Date().getFullYear();

    if (!lastInvoiceNumber) {
        return `INV-${year}-0001`;
    }

    const parts = lastInvoiceNumber.split('-');
    const num = parseInt(parts[2]) + 1;

    return `INV-${year}-${String(num).padStart(4, '0')}`;
};
