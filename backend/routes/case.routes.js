const router = require("express").Router();
const { getCases } = require("../controllers/case.controller");
const { protect } = require("../middleware/auth.middleware");

router.get("/", protect(["ADMIN", "FINANCE"]), getCases);
module.exports = router;
