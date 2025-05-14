const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token = "ya29.a0AW4XtxiNP43d8xPCVIEV3qrKqXFzranHSeJWMXH_z2Js0NSPebHsq1SfAmK5zyE21vRhwFF2ucMc0ozDPui2Xj_Il6PJp0RWNnQl84FTPNoT8Hpq7YI_DWYxKePeaYC1g4hgCdIr8_S3C5ofn4JyyRGqYBkcojX0KdH5OvSrIzadOksaCgYKAfkSARcSFQHGX2MiKtTBInHJOifuaeXXWWPOvQ0182";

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
