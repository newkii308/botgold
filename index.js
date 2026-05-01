require("dotenv").config();

const { Client, GatewayIntentBits } = require("discord.js");
const { getGoldPrice } = require("./goldService");
const { sendGoldPrice } = require("./sendGoldPrice");

const REQUIRED_ENV = ["TOKEN", "CHANNEL_ID"];
const missing = REQUIRED_ENV.filter((key) => !process.env[key]);
if (missing.length > 0) {
  console.error(`❌ ขาด environment variable: ${missing.join(", ")}`);
  process.exit(1);
}

const INTERVAL_MINUTES = parseInt(process.env.INTERVAL_MINUTES || "15", 10);
const INTERVAL_MS = INTERVAL_MINUTES * 60 * 1000;

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
  ],
});

async function postGoldPrice() {
  try {
    const channel = await client.channels.fetch(process.env.CHANNEL_ID);
    if (!channel || !channel.isTextBased()) {
      console.error("❌ ไม่พบ channel");
      return;
    }
    console.log("🔍 กำลังดึงราคาทอง...");
    const goldData = await getGoldPrice();
    console.log(`💰 XAUUSD: $${goldData.price} (${goldData.source})`);
    await sendGoldPrice(channel, goldData);
    console.log(`✅ ส่งราคาทองสำเร็จ — ${new Date().toLocaleTimeString("th-TH")}`);
  } catch (error) {
    console.error("❌ เกิดข้อผิดพลาด:", error.message);
  }
}

client.once("ready", async () => {
  console.log("─────────────────────────────────────");
  console.log(`🤖 Bot พร้อมใช้งาน: ${client.user.tag}`);
  console.log(`📢 Channel ID    : ${process.env.CHANNEL_ID}`);
  console.log(`⏱  แจ้งราคาทุก  : ${INTERVAL_MINUTES} นาที`);
  console.log("─────────────────────────────────────");
  await postGoldPrice();
  setInterval(postGoldPrice, INTERVAL_MS);
});

client.on("error", (error) => {
  console.error("❌ Discord Error:", error.message);
});

process.on("unhandledRejection", (reason) => {
  console.error("❌ Unhandled Rejection:", reason);
});

console.log("🚀 กำลังเชื่อมต่อ Discord...");
client.login(process.env.TOKEN);
