const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token =
  "ya29.a0AW4XtxgzqUQv-J7lkuYoUJDxrtD2tP5EvGDvI9Hpkmel1RJW7WyWI4M-_s-MaiTo6S124xeS0c_x0M4YGaFLL9I2ISe2Z52Jejk8D7oxrBLdnEIT2ulO4d7K_dXqj-hVQO0BjqIniMDyoa7jN40NnG5_a226PYtJfat0m4gxhbrudgaCgYKAQUSARcSFQHGX2MibHijPNyJbg-WDKrNY6Zn1w0181";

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
