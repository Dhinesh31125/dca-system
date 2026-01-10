const db = require("../config/db");
const { getScore } = require("./ai.service");

exports.assignDCA = async (caseId) => {
  const score = await getScore({ caseId });

  const dcaId = score > 70 ? 1 : 2;

  db.query(
    "UPDATE cases SET dca_id=? WHERE id=?",
    [dcaId, caseId]
  );
};
