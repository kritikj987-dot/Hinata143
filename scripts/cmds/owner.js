const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "owner",
    version: "1.3.0",
    author: "Sumon",
    role: 0,
    shortDescription: "Owner information with image",
    category: "Information",
    guide: "{pn}owner"
  },

  onStart: async function ({ api, event }) {
    const ownerText = `╭─ 👑 Oᴡɴᴇʀ Iɴғᴏ 👑 ─╮
│ 👤 Nᴀᴍᴇ : 𝙰𝚢𝚊𝚗 𝙰𝚑𝚖𝚎𝚍 亗
│ 🧸 Nɪᴄᴋ : 𝙰𝚢𝚊𝚗
│ 🎂 Aɢᴇ : 19+
│ 💘 Rᴇʟᴀᴛɪᴏɴ : Sɪɴɢʟᴇ
│ 🎓 Pʀᴏғᴇssɪᴏɴ : vondami
│ 📚 Eᴅᴜᴄᴀᴛɪᴏɴ : SSC - 2024
│ 🏡 Lᴏᴄᴀᴛɪᴏɴ : Rajshahi 
├─ 🔗 Cᴏɴᴛᴀᴄᴛ ─╮
│ 📘 Facebook : fb.com/61596197752294
│ 💬 Messenger: m.me/61596197752294
│ 📞 WhatsApp : wa.me/01902997786
╰────────────────╯`;

    try {
      const cacheDir = path.join(__dirname, "cache");
      const imgPath = path.join(cacheDir, "owner.png");
      if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });

      const imgLink = "https://files.catbox.moe/up7yfc.jpg";
      const res = await axios.get(imgLink, { responseType: "arraybuffer" });
      fs.writeFileSync(imgPath, Buffer.from(res.data));

      api.sendMessage(
        {
          body: ownerText,
          attachment: fs.createReadStream(imgPath)
        },
        event.threadID,
        () => fs.unlinkSync(imgPath),
        event.messageID
      );
    } catch (e) {
      // pic na asleo lekha ta jeno ase
      api.sendMessage(ownerText + "\n\n[Pic load hoy nai, link check kor]", event.threadID, event.messageID);
      console.log("OWNER ERROR:", e.message);
    }
  }
};
