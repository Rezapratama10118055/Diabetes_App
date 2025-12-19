const db = require("../config/db");

module.exports = (req, res) => {
  const { name, email, password } = req.body;

  // 🔎 Validasi body
  if (!name || !email || !password) {
    return res.status(400).json({
      status: "error",
      message: "Name, email, and password are required",
    });
  }

  console.log("REGISTER BODY:", req.body);

  // 🔎 Cek email sudah ada atau belum
  const checkSql = "SELECT id FROM users WHERE email = ?";
  db.query(checkSql, [email], (err, results) => {
    if (err) {
      console.error("CHECK EMAIL ERROR:", err);
      return res.status(500).json({
        status: "error",
        message: err.sqlMessage,
      });
    }

    if (results.length > 0) {
      return res.status(400).json({
        status: "error",
        message: "Email already registered",
      });
    }

    // ✅ Insert user
    const insertSql =
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(insertSql, [name, email, password], (err) => {
      if (err) {
        console.error("REGISTER ERROR:", err);
        return res.status(500).json({
          status: "error",
          message: err.sqlMessage,
        });
      }

      res.json({
        status: "success",
        message: "Register success",
      });
    });
  });
};
