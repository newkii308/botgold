const { EmbedBuilder } = require("discord.js");

async function sendGoldPrice(channel, goldData) {
  const { price, currency, timestamp, source } = goldData;

  const timeStr = timestamp.toLocaleTimeString("th-TH", {
    timeZone: "Asia/Bangkok",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const dateStr = timestamp.toLocaleDateString("th-TH", {
    timeZone: "Asia/Bangkok",
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const priceStr = price.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const embed = new EmbedBuilder()
    .setColor(0xFFD700)
    .setTitle("📈 ราคาทองล่าสุด")
    .addFields(
      { name: "💰 XAUUSD", value: `**$${priceStr}** ${currency}/oz`, inline: true },
      { name: "🕐 เวลา", value: `${timeStr} น.`, inline: true },
      { name: "📅 วันที่", value: dateStr, inline: false }
    )
    .setFooter({ text: `แหล่งข้อมูล: ${source}` })
    .setTimestamp(timestamp);

  await channel.send({ embeds: [embed] });
}

module.exports = { sendGoldPrice };
