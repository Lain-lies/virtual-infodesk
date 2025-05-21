const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token = "ya29.a0AW4XtxjxaKZSp1hScK5QErXv1-vW0klaovwzzbOvoQm7fBomNb4ebc_c40OF48uRg9u7M8tqzuF1pCnEbq89KtOVUCRA32hAp26f4t9_ijNhtQgCA2SW7b6-VihnLnytimtmRo6ryh_-5DimilgW2IUHbJuhMn7iMeqT5EQBszZYFVlmaCgYKARsSARcSFQHGX2MiDw7WYrYrxMCASB7u1qN_NQ0183";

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
