const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token = "ya29.a0AW4XtxizHR6etNMTXhnt-bXix7bimDFAMk1tbKgt5ibx0T3j5u88CTVNWyXmlVa5E45J4FzjsW7CcYaGLF5wI915lZFnYyyOqDHEaLOMATbrOzDd4y5Y_5OOWiMJh69lrcSkw-wh21ZDlOHPVJ381sN1W1jjMl8_4JXTPDsrsvqbtlAPaCgYKAQsSARcSFQHGX2Min24L1RzecZYeCmKaewyF0Q0183";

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
