const mineflayer = require('mineflayer');

function startBot() {
  const bot = mineflayer.createBot({
    host: 'mangosmp.mcsh.gg',
    username: 'AFKBot',
    version: false
  });

  bot.on('spawn', () => {
    console.log('AFKBot joined!');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
      bot.look(Math.random() * Math.PI * 2, 0);
    }, 30000);
  });

  bot.on('end', () => {
    console.log('Bot disconnected, reconnecting in 10 sec...');
    setTimeout(startBot, 10000);
  });

  bot.on('kicked', (reason) => {
    console.log('Kicked:', reason);
  });

  bot.on('error', (err) => {
    console.log('Error:', err.message);
  });
}

startBot();
