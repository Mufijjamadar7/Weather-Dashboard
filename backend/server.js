import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = 5000;

app.use(express.static("../frontend"));

app.get("/api/weather", async (req,res) => {
  const city = req.query.city;
  const apiKey = process.env.OPENWEATHER_API_KEY;
  try{
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
    const data = await response.json();
    res.json(data);
  } catch(e) {
    res.status(500).json({error:"Unable to fetch weather data"});
  }
});

app.listen(PORT,()=>console.log(`🌍 Server running on http://localhost:${PORT}`));
