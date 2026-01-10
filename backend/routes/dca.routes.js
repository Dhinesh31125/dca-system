// backend/routes/dca.routes.js
const express = require("express");
const router = express.Router();
const dcaController = require("../controllers/dca.controller");

/**
 * DCA Management Routes
 */

// Create DCA
router.post("/", dcaController.createDCA);

// Get all DCAs
router.get("/", dcaController.getAllDCAs);

// Assign case to DCA
router.post("/assign", dcaController.assignCase);

module.exports = router;
