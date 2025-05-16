const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token = "ya29.a0AW4XtxhlPybW27rmJrIfhAsKWzm5yON596WwhmyxAY_BL_dogRm9tJ3H1EnCVdTytUwnzpjIjTYamLlUhl5dtmSYLCjxVYUAyikMwpJ-18osOEP5wSNKnWVSLnMOXFG9fjl9Vj6t-YA5E3q511gz9HYU7Nyo-qsh_DXSS-Jpn4YpKukaCgYKATQSARcSFQHGX2MiKxs2dQyoqde8Zv-O36T_aA0182";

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
