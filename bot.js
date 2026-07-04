require("dotenv").config();
const { Telegraf } = require("telegraf");
const fs = require("fs");
const express = require("express");

const bot = new Telegraf(process.env.BOT_TOKEN);
const app = express();

const company = require("./company.json");

// 🌐 Preview server
app.use(express.static(__dirname));

app.listen(3000, () => {
  console.log("🌐 Preview running: http://localhost:3000");
});

// 💎 PREMIUM WEBSITE ENGINE
function generateWebsite(prompt) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${company.name}</title>

  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }

    body {
      background: radial-gradient(circle at top, #1a1a1a, #0f0f0f);
      color: white;
    }

    .hero {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 40px;
    }

    .hero h1 {
      font-size: 52px;
    }

    .hero p {
      max-width: 700px;
      margin-top: 15px;
      opacity: 0.75;
      font-size: 18px;
    }

    .btn {
      margin-top: 25px;
      padding: 14px 28px;
      border: none;
      border-radius: 12px;
      background: ${company.colors.accent};
      color: white;
      cursor: pointer;
      transition: 0.3s;
    }

    .btn:hover {
      transform: scale(1.05);
    }

    .section {
      padding: 80px 20px;
      text-align: center;
    }

    .card {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.08);
      padding: 30px;
      border-radius: 16px;
      max-width: 800px;
      margin: auto;
      margin-top: 20px;
      backdrop-filter: blur(10px);
    }

    footer {
      text-align: center;
      padding: 40px;
      opacity: 0.5;
      border-top: 1px solid rgba(255,255,255,0.1);
    }
  </style>
</head>

<body>

  <div class="hero">
    <h1>${company.name}</h1>
    <p>${prompt}</p>
    <button class="btn">Get Started</button>
  </div>

  <div class="section">
    <h2>About</h2>
    <div class="card">
      <p>Novaryan Labs builds intelligent systems that turn ideas into real digital products.</p>
    </div>
  </div>

  <div class="section">
    <h2>Features</h2>
    <div class="card">
      <p>⚡ Fast • 🎨 Premium UI • 📱 Responsive • 🧠 AI Powered</p>
    </div>
  </div>

  <div class="section">
    <h2>Launch Now</h2>
    <div class="card">
      <p>Turn your idea into a live website instantly.</p>
      <button class="btn">Create</button>
    </div>
  </div>

  <footer>
    © ${company.name} • Novaryan AI Engine
  </footer>

</body>
</html>
`;
}

// 🚀 BOT START
bot.start((ctx) => {
  ctx.reply("🚀 Novaryan WebBot Ready\nSend a prompt to generate a premium website.");
});

// 🤖 HANDLE TEXT
bot.on("text", (ctx) => {
  const prompt = ctx.message.text;

  const html = generateWebsite(prompt);

  fs.writeFileSync("index.html", html);

  ctx.reply(
`✨ Website Generated Successfully

🌐 Preview: http://localhost:3000
📄 File saved: index.html

Send another prompt to regenerate.`
  );
});

bot.launch();

console.log("🤖 Novaryan WebBot Running...");