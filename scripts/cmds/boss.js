const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "boss",
    aliases: ["owner", "sumon"],
    version: "1.0",
    author: "Ahmed Sumon",
    shortDescription: "Boss information",
    longDescription: "Shows boss information",
    category: "info",
    guide: "{pn}boss"
  },

  onStart: async function ({ api, event }) {
    const msg = ` ╭━━━━━━━━━━━━━━━━━━╮
┃ 👑 𝗕𝗢𝗦𝗦 𝗜𝗡𝗙𝗢
╰━━━━━━━━━━━━━━━━━━╯
👤 𝗡𝗮𝗺𝗲 : 𝙰𝚢𝚊𝚗 𝙰𝚑𝚖𝚎𝚍
📘 𝗙𝗮𝗰𝗲𝗯𝗼𝗼𝗸 : Ay An
📸 𝗜𝗻𝘀𝘁𝗮𝗴𝗿𝗮𝗺 : naafiq. uchiha
🎵 𝗧𝗶𝗸𝗧𝗼𝗸 : Dibona
▶️ 𝗬𝗼𝘂𝗧𝘂𝗯𝗲 : nai
👥 𝗚𝗖 𝗧𝗧 : @𝘇𝗲𝗻𝘃𝗼_𝗼𝗳𝗳𝗶𝗰𝗶𝗮𝗹
💬 𝗪𝗵𝗮𝘁𝘀𝗔𝗽𝗽 : 01902997786
╭━━━━━━━━━━━━━━━━━━╮
┃ 💙 𝙰𝚢𝚊𝚗 𝙰𝚑𝚖𝚎𝚍
┃ 👑 𝗕𝗼𝘀𝘀 𝗢𝗳 𝗧𝗵𝗲 𝗕𝗼𝘁
╰━━━━━━━━━━━━━━━━━━╯ `;

    try {
      const cacheDir = path.join(__dirname, "cache");
      const videoPath = path.join(cacheDir, "boss.mp4");
      if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });

      const videoLink = "https://files.catbox.moe/b2wchu.mp4";

      const res = await axios.get(videoLink, { responseType: "arraybuffer" });
      fs.writeFileSync(videoPath, Buffer.from(res.data));

      api.sendMessage(
        {
          body: msg,
          attachment: fs.createReadStream(videoPath)
        },
        event.threadID,
        () => fs.unlinkSync(videoPath),
        event.messageID
      );
    } catch (e) {
      api.sendMessage(msg, event.threadID, event.messageID);
      console.log("BOSS ERROR:", e.message);
    }
  }
};
