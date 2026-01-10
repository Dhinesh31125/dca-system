const axios = require("axios");

exports.getScore = async (caseData) => {
  const res = await axios.post("http://localhost:8000/score", caseData);
  return res.data.score;
};
