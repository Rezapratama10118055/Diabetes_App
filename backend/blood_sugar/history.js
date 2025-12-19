const db = require("../config/db");

module.exports = (req, res) => {
  const { user_id } = req.query;

  if (!user_id) {
    return res.status(400).json({
      status: "error",
      message: "user_id required",
    });
  }

  const sql = `
    SELECT id, sugar_level, record_date, record_time, note
    FROM blood_sugar
    WHERE user_id = ?
    ORDER BY record_date DESC, record_time DESC
  `;

  db.query(sql, [user_id], (err, results) => {
    if (err) {
      console.error("HISTORY ERROR:", err);
      return res.status(500).json({
        status: "error",
        message: err.sqlMessage,
      });
    }

    res.json(results);
  });
};
