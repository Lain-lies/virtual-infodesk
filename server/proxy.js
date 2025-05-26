const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token =
  "ya29.a0AW4Xtxh4UF8GyTLdboPgGNmndgD8x03l8aOrLWf_2pDLM-ta7T3HRb9agVBq3OkaI9Urwj_zSDhSFbuvQgQOpeEgadDPH4lp3V0vzDB9ZfmdVEF2xMQLXb3xwMEW4ONSSU0qCI8sSqBQ9v2Z6Swi5fe6UC6SU8iCMM_FjjwdgOaZ8ssaCgYKAY8SARcSFQHGX2MiR0oFEflBBdlTc3sf67pJ-A0182";

app.post("/dialogflow", async (req, res) => {
  const dialogflowUrl = `https://dialogflow.googleapis.com/v2/projects/virtual-desk-virh/agent/sessions/123456789:detectIntent`;

  try {
    const response = await axios.post(dialogflowUrl, req.body, {
      headers: {
        Authorization: `Bearer ${token}`,
        "x-goog-user-project": "virtual-desk-virh",
        "Content-Type": "application/json; charset=utf-8",
      },
    });

    console.log(response.data);
    res.json(response.data);
  } catch (error) {
    console.error("Error calling Dialogflow:", error.message);
    res.status(500).json({ error: "Failed to fetch from Dialogflow" });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server listening at http://localhost:${PORT}`);
});
