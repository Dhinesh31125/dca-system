const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const invoiceRoutes = require("./routes/invoice.routes");
const caseRoutes = require("./routes/case.routes");
const dcaRoutes = require("./routes/dca.routes");
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/cases", caseRoutes);
app.use("/api/dcas", dcaRoutes);

module.exports = app;
