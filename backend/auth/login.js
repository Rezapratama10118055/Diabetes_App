const jwt = require("jsonwebtoken");
const db = require("../config/db");

module.exports = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [email], (err, results) => {
    if (err) return res.status(500).json({ status: "error" });

    if (results.length === 0) {
      return res.json({ status: "error", message: "User not found" });
    }

    const user = results[0];

    // ⚠️ sementara plain text
    if (password !== user.password) {
      return res.json({ status: "error", message: "Wrong password" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      status: "success",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  });
};
