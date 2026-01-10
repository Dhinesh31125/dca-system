const db = require("../config/db");
const { createCase } = require("./case.controller");

exports.ingestInvoice = (req, res) => {
  const invoice = req.body;

  if (invoice.days_overdue < 30) {
    return res.json({ message: "Not eligible for DCA" });
  }

  createCase(invoice);
  res.json({ message: "Invoice converted to case" });
};
