const db = require("../config/db");

module.exports = (req, res) => {
  const { user_id, range } = req.query;

  if (!user_id) {
    return res.status(400).json({
      status: "error",
      message: "user_id required",
    });
  }

  let groupFormat = "%Y-%m-%d"; // default harian
  if (range === "weekly") groupFormat = "%Y-%u"; // mingguan
  if (range === "monthly") groupFormat = "%Y-%m"; // bulanan

  const sql = `
    SELECT 
      DATE_FORMAT(record_date, ?) AS label,
      AVG(sugar_level) AS sugar_level
    FROM blood_sugar
    WHERE user_id = ?
    GROUP BY label
    ORDER BY label ASC
  `;

  db.query(sql, [groupFormat, user_id], (err, results) => {
    if (err) {
      console.error("CHART ERROR:", err);
      return res.status(500).json({
        status: "error",
        message: err.sqlMessage,
      });
    }

    res.json(results);
  });
};
