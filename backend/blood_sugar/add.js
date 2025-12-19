const db = require("../config/db");

module.exports = (req, res) => {
  const { user_id, sugar_level, record_date, record_time, note } = req.body;

  if (!user_id || !sugar_level) {
    return res.status(400).json({
      status: "error",
      message: "Data tidak lengkap",
    });
  }

  const sql = `
    INSERT INTO blood_sugar
    (user_id, sugar_level, record_date, record_time, note)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [user_id, sugar_level, record_date, record_time, note],
    (err) => {
      if (err) {
        console.error("ADD BLOOD SUGAR ERROR:", err);
        return res.status(500).json({
          status: "error",
          message: err.sqlMessage,
        });
      }

      res.json({
        status: "success",
        message: "Data gula darah tersimpan",
      });
    }
  );
};
