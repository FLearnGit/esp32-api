const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let latestData = {
  temperature: 0,
  humidity: 0,
  time: new Date(),
};

app.post("/api/temperature", (req, res) => {
  latestData = {
    ...req.body,
    time: new Date(),
  };

  console.log(latestData);

  res.json({
    success: true,
  });
});

app.get("/api/temperature", (req, res) => {
  res.json(latestData);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});