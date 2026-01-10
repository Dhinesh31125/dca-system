// backend/utils/apiClient.js
const axios = require("axios");

const AI_BASE_URL = process.env.AI_SERVICE_URL || "http://localhost:5000";

/**
 * Send case data to AI service for scoring & assignment
 */
exports.getAIScore = async (caseData) => {
  try {
    const response = await axios.post(
      `${AI_BASE_URL}/ai/score`,
      caseData
    );
    return response.data;
  } catch (error) {
    console.error("AI Service Error:", error.message);
    throw new Error("Failed to fetch AI score");
  }
};
