module.exports = (req, res) => {
  const { sugar_level } = req.query;

  if (!sugar_level) {
    return res.status(400).json({
      status: "error",
      message: "sugar_level required",
    });
  }

  let result = {};

  if (sugar_level < 70) {
    result = {
      status: "Rendah",
      advice: "Perbanyak makanan manis alami",
      foods: ["Pisang","Madu","Roti gandum","Susu hangat"]
    };
  } else if (sugar_level <= 140) {
    result = {
      status: "Normal",
      advice: "Pertahankan pola makan sehat",
      foods: ["Nasi merah","Ayam rebus","Sayur hijau","Buah apel"]
    };
  } else {
    result = {
      status: "Tinggi",
      advice: "Kurangi gula & karbohidrat",
      foods: ["Brokoli","Ikan kukus","Telur rebus","Air putih"]
    };
  }

  res.json(result);
};
