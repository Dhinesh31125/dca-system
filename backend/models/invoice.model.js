// backend/models/invoice.model.js
const db = require("../config/db");

/**
 * Create invoice (from FedEx billing)
 */
exports.createInvoice = (data) => {
  const query = `
    INSERT INTO invoices 
    (invoice_number, customer_name, amount, due_date, status)
    VALUES (?, ?, ?, ?, ?)
  `;
  return db.execute(query, [
    data.invoice_number,
    data.customer_name,
    data.amount,
    data.due_date,
    "OPEN"
  ]);
};

/**
 * Get overdue invoices
 */
exports.getOverdueInvoices = () => {
  const query = `
    SELECT * FROM invoices
    WHERE status = 'OVERDUE'
  `;
  return db.execute(query);
};

/**
 * Mark invoice as overdue
 */
exports.markAsOverdue = (invoiceId) => {
  return db.execute(
    `UPDATE invoices SET status = 'OVERDUE' WHERE id = ?`,
    [invoiceId]
  );
};
