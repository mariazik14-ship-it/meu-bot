const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const fs = require('fs');
const { exec } = require('child_process');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { args: ['--no-sandbox'] }
});

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot pronto! Manda vídeo + .s');
});

client.on('message', async msg => {
    // Se a pessoa mandar .s junto com vídeo
    if (msg.body === '.s' && msg.hasMedia) {
        const media = await msg.downloadMedia();
        fs.writeFileSync('video.mp4', media.data, 'base64');

        // Converte vídeo pra figurinha animada
        exec('ffmpeg -i video.mp4 -vf "scale=512:512:force_original_aspect_ratio=decrease,fps=15,pad=512:512:-1:-1:color=white@0.0,split[a][b];[a]palettegen=reserve_transparent=on:transparency_color=ffffff[p];[b][p]paletteuse" -loop 0 sticker.webp', async () => {
            const sticker = MessageMedia.fromFilePath('sticker.webp');
            await msg.reply(sticker, undefined, { sendMediaAsSticker: true });
        });
    }
});

client.initialize();
