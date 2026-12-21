const mineflayer = require('mineflayer');
const express = require('express');

// Ye Render ko jagaye rakhne ke liye hai
const app = express();
app.get('/', (req, res) => res.send('Bot is Alive!'));
app.listen(process.env.PORT || 3000);

function startBot() {
  const bot = mineflayer.createBot({
    host: 'mangosmp.mcsh.gg',
    username: 'AFKBot',
    version: false
  });

  bot.on('spawn', () => {
    console.log('AFKBot joined!');

    // Har 10 sec me jump + ghumna
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 600);
      bot.look(Math.random() * Math.PI * 2, 0);
      console.log('Jumped!');
    }, 10000);
  });

  bot.on('end', () => {
    console.log('Disconnected, 10 sec me wapas aa raha hu...');
    setTimeout(startBot, 10000);
  });

  bot.on('kicked', (reason) => console.log('Kicked:', reason));
  bot.on('error', (err) => console.log('Error:', err.message));
}

startBot();
