const jwt = require("jsonwebtoken");

exports.login = (req, res) => {
  const { email, role } = req.body;

  const token = jwt.sign(
    { email, role },
    "SECRET_KEY",
    { expiresIn: "1d" }
  );

  res.json({ token, role });
};
