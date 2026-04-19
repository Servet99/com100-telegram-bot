const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;8781012092:AAFQzYbzg3T3VyKC_NsSDKPSAC4Mmk9SHvs
const CHAT_ID = process.env.CHAT_ID;-4927463108

app.get("/", (req, res) => {
  res.send("Bot çalışıyor.");
});

app.post("/comm100", async (req, res) => {
  try {
    const data = req.body;

    console.log("Gelen veri:", JSON.stringify(data, null, 2));

    const visitorName =
      data.visitorName ||
      data.visitor?.name ||
      data.chat?.visitorName ||
      data.sender?.name ||
      "Bilinmiyor";

    const messageText =
      data.message ||
      data.lastMessage ||
      data.chat?.lastMessage ||
      data.content ||
      "Mesaj bulunamadı";

    const text = `📩 Yeni Comm100 Chat\n\n👤 Ziyaretçi: ${visitorName}\n💬 Mesaj: ${messageText}`;

    await axios.post(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      chat_id: CHAT_ID,
      text: text
    });

    res.status(200).send("OK");
  } catch (error) {
    console.error("Hata:", error.response?.data || error.message);
    res.status(500).send("ERROR");
  }
});

app.listen(PORT, () => {
  console.log(`Server çalışıyor: http://localhost:${PORT}`);
});