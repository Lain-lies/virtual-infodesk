const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token = "ya29.a0AW4XtxgRWKRCa825g8OA5ETp-CIwe3sOePr5j1Z4p8utNwJPIf1vhRXXniXD3k-UW7VhJvmlGogiDycOctfRbZi5WLfyNXThKfHcqqhNtKRS_zMP13ZZXADc2Bpf-IWq-qnrhd4enS_RUUzdEerVXjDbfysAgo9SM2O1k5J8kgUxJErwaCgYKAe0SARcSFQHGX2MiSLBzYgE-qPksyHxNUUzhow0183";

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
