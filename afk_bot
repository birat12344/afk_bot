require('http').createServer((req,res)=>{res.end('Bot is online')}).listen(process.env.PORT || 10000);
const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'afkbk1.mcsh.gg',
  port: 25565,
  username: 'AFKBot',
  version: '1.20.1'
});

bot.on('spawn', () => {
  console.log('AFKBot joined!');
  setInterval(() => {
    bot.setControlState('jump', true);
    setTimeout(() => bot.setControlState('jump', false), 500);
    const yaw = Math.random() * Math.PI * 2;
    bot.look(yaw, 0, true);
    bot.swingArm('right');
    console.log('Jump + Look kiya');
  }, 30000);
});

bot.on('end', () => {
  setTimeout(() => process.exit(1), 5000);
});
bot.on('error', (err) => console.log(err));
