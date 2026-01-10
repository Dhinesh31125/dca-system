const db = require("../config/db");
const { assignDCA } = require("../services/assignment.service");

exports.createCase = (invoice) => {
  const sql = `
    INSERT INTO cases (invoice_id, amount, status)
    VALUES (?, ?, 'OPEN')
  `;
  db.query(sql, [invoice.id, invoice.amount], () => {
    assignDCA(invoice.id);
  });
};

exports.getCases = (req, res) => {
  db.query("SELECT * FROM cases", (err, rows) => {
    res.json(rows);
  });
};
