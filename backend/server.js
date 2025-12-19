require("dotenv").config();

const express = require("express");
const cors = require("cors");

const login = require("./auth/login");
const register = require("./auth/register");
const addBloodSugar = require("./blood_sugar/add");
const historyBloodSugar = require("./blood_sugar/history");
const latestBloodSugar = require("./blood_sugar/latest");
const aiRecommendation = require("./ai/recommendation");



const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/login", login);
app.post("/api/register", register);
app.post("/api/blood-sugar", addBloodSugar);
app.get("/api/blood-sugar/history", historyBloodSugar);
app.get("/api/blood-sugar/latest", latestBloodSugar);
app.get("/api/ai/recommendation", aiRecommendation);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
