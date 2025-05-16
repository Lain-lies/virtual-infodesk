const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token = "ya29.a0AW4XtxhkL_tRQxD94fw4p5dYsShE1zMDTar_0uvezWsTsp25gbH0ca55KRX-8KTRb4OwA2ypzjMbb5i4znpRKNuxHttHv8uEYLCDspKoD8c_xFpYSDW1gFPG_MO2j37NUhTsexM9_AE4aKyF32t48Y6g0xZjOo5YJ5mbVUvl2osdu7UaCgYKAckSARcSFQHGX2MixRQBv9f3oD5nx9AaILuHBA0182";

app.post("/dialogflow", async (req, res) => {
  const dialogflowUrl = `https://dialogflow.googleapis.com/v2/projects/virtual-desk-virh/agent/sessions/123456789:detectIntent`;

  try {
    const response = await axios.post(dialogflowUrl, req.body, {
    headers: {
        Authorization: `Bearer ${token}`,
        "x-goog-user-project": "virtual-desk-virh",
        "Content-Type": "application/json; charset=utf-8"
        },
    });

    res.json(response.data);
  } catch (error) {
    console.error("Error calling Dialogflow:", error.message);
    res.status(500).json({ error: "Failed to fetch from Dialogflow" });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server listening at http://localhost:${PORT}`);
});
