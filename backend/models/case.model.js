// backend/models/case.model.js
const db = require("../config/db");

/**
 * Create case from overdue invoice
 */
exports.createCase = (data) => {
  const query = `
    INSERT INTO cases
    (invoice_id, amount, ageing, status)
    VALUES (?, ?, ?, ?)
  `;
  return db.execute(query, [
    data.invoice_id,
    data.amount,
    data.ageing,
    "NEW"
  ]);
};

/**
 * Get all cases
 */
exports.getAllCases = () => {
  return db.execute(`SELECT * FROM cases`);
};

/**
 * Assign DCA to case
 */
exports.assignDCA = (caseId, dcaId) => {
  const query = `
    UPDATE cases
    SET dca_id = ?, status = 'ASSIGNED'
    WHERE id = ?
  `;
  return db.execute(query, [dcaId, caseId]);
};

/**
 * Close case
 */
exports.closeCase = (caseId) => {
  return db.execute(
    `UPDATE cases SET status = 'CLOSED' WHERE id = ?`,
    [caseId]
  );
};
