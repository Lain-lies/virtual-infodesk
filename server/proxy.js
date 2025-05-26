const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
const token =
  "ya29.a0AW4XtxhSy9IvCn5Lb-ErSYQHzn15IVzfku3joRfkiiYihtOKn0Jo0Q6HQokFBS9zEvPTpfBrenZYM8sFChw98U5BywDk6V1HuafLzyuTCjSpHOm3uMkDDg8tgQvZk9y2ZtGzzwCWP2lX1wA_4wqKeT4d3lwZgxKcZ2x8T8YFURDppq8XaCgYKASUSARcSFQHGX2MiXh-UtEtytvbNzrrnxb-Z3w0183";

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
