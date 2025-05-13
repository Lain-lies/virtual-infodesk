const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token = "ya29.a0AW4Xtxj-BLGU9JgvMS-ZFn7us6GWvygb8eVkp5LTg_3Ad6WrsayeRs-cMibqx9ZL8go8dLkUu6fxZLamWelvQBxW-8Xue6QSc-C-NnVs3trhGQtoPyxktstCuc0Kl8sO3PGLUsF9QAPb9brSzNeNn4tagMzFS55jZ_jaXuXEHioxhpcaCgYKAVwSARcSFQHGX2MiS0GSOg7J0cBH5MHBRWHK-w0182";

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
