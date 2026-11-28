const TelegramBot = require('node-telegram-bot-api');
const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, 'Oi! Eu sou seu bot! Manda uma foto que eu viro figurinha!');
});

bot.on('photo', async (msg) => {
  bot.sendMessage(msg.chat.id, 'Recebi! Fazendo sua figurinha...');
  const fileId = msg.photo[msg.photo.length - 1].file_id;
  await bot.sendSticker(msg.chat.id, fileId);
});

console.log('BOT DE TELEGRAM LIGADO!');
