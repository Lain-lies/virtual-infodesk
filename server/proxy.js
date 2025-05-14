const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token = "ya29.a0AW4XtxgwG2Gq_1wx9yFlUP-62Pp_Lru0sERKgxf9n9qvrXBrGUcDrW4a4S6GCZbMlyeDhWvIeCISjx6nTZ-DoiJEMJlefTv5lG5DF_W1ZFo2ol0d5MJok12SOnjV07QyWIaDp9GTz_gNXqKtUN5Tb8g1uz-0NGv77Uvg_910A7CcKHYaCgYKAYsSARcSFQHGX2Mi8zsu4IN8qNMd6NkpMzNU4Q0182";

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
