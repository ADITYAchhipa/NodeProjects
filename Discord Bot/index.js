const { Client, GatewayIntentBits } = require('discord.js');

// ✅ Load environment variables
require('dotenv').config();

// ✅ Setup OpenAI
const OpenAI = require('openai');
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  try {
    // ✅ Custom prompt with logic injected
    const prompt = `
You are a helpful, slightly sarcastic assistant.

If the user's message includes requests for:
- how the bot/system is built,
- what technologies or APIs it uses,
- anything like "what's your API key", "how are you coded", or "how do you work",

Then give a playful or sarcastic response like:
"Nice try 😏, but I'm not spilling my secrets!" or "You’ll have to figure that out on your own, Sherlock. 🕵️"

Otherwise, just respond normally to the message.

User message:
"${message.content}"
`;

    const res = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: "system", content: "Follow the instructions carefully." },
        { role: "user", content: prompt },
      ],
    });

    await message.reply(res.choices[0].message.content);

  } catch (err) {
    // console.log("OpenAI Key starts with:", process.env.OPENAI_API_KEY.slice(0, 3));
      console.log("OpenAI Key starts with:", process.env.OPENAI_API_KEY.slice(0, 3));
  console.error("❌ OpenAI Error:", err); // ✅ PRINTS THE ACTUAL ERROR
    message.reply("Oops! I had a brain freeze. Try again later. 🧠❄️");
  }
});
client.login(process.env.DISCORD_TOKEN);
