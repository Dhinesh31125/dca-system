const router = require("express").Router();
const { ingestInvoice } = require("../controllers/invoice.controller");

router.post("/ingest", ingestInvoice);
module.exports = router;
