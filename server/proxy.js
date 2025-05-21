const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token = "ya29.a0AW4XtxjyF9KRPosRaSuO7KKASP0kG8YAu99749sm2Y3HeqHTteRU3GgfLa2sljbbm-bhN4c0kgEeKSFZlY7CV1v88DpMAbYqdj6if2dflLuODI2tHwuajW1p70ff-57CyqvzaWJKgWB_iwBL_n6ztrBNv6nnHvX3alSYqpvk0JsrWiuVaCgYKAaYSARcSFQHGX2MiMNXxucIuE8moAwchI5b6ZA0183";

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
