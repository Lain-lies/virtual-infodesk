const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token = "ya29.a0AZYkNZjjmVeso80UxnYnq5Al_5EhpWrqLto3q_BsGGwkyCyzICOE491ot8Cwsak3kld0Kt6MfgA-qbXZVqubyPsr_UYe6s2tRsR4pQ3zN25hWI1cDOlDAq_-LWoFLcx3632jgpvP5VFIZRheVLv-GD4bHutS9Xzc_9b3fPKRr5MRoQaCgYKAccSARcSFQHGX2MipyLtm1wGo_Crb4pwaqA7Nw0181";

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
