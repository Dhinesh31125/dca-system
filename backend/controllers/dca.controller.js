// backend/controllers/dca.controller.js
const DCA = require("../models/dca.model");

/**
 * Create new DCA
 */
exports.createDCA = async (req, res) => {
  try {
    await DCA.createDCA(req.body);
    res.status(201).json({
      success: true,
      message: "DCA created successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create DCA",
      error: error.message
    });
  }
};

/**
 * Get all DCAs
 */
exports.getAllDCAs = async (req, res) => {
  try {
    const [rows] = await DCA.getAllDCAs();
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch DCAs"
    });
  }
};

/**
 * Assign case to DCA
 */
exports.assignCase = async (req, res) => {
  const { caseId, dcaId } = req.body;

  try {
    await DCA.assignCaseToDCA(caseId, dcaId);
    res.json({
      success: true,
      message: "Case assigned to DCA successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to assign case",
      error: error.message
    });
  }
};
