const axios = require("axios");
const express = require("express");
const app = express();

app.use(express.json());

app.post("/webhook", async (req, res) => {
  const text = req.body.message?.text;
  const from = req.body.message?.from;

  await axios.post(`https://api.ultramsg.com/YOUR_INSTANCE_ID/messages/chat`, {
    to: from,
    token: "YOUR_TOKEN",
    body: "🤖 بوت DAEDLINE شغال!\n✅ تم استقبال رسالتك.",
  });

  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log("✅ Server Started on port 3000");
});
