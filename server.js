const express = require("express");
const fetch = require("node-fetch");

const app = express();
const PORT = 3000;

// JSON API
app.get("/price", async (req, res) => {
  try {
    const apiRes = await fetch("https://api.coindesk.com/v1/bpi/currentprice.json");
    const data = await apiRes.json();

    res.json({
      usd: data.bpi.USD.rate,
      time: data.time.updated
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
