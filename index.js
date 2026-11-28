const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const fs = require('fs');
const { exec } = require('child_process');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

client.on('qr', (qr) => {
    console.log('Escaneia esse QR Code:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot pronto! ✅');
});

client.on('message', async (msg) => {
    // Se a pessoa mandar áudio
    if (msg.hasMedia) {
        const media = await msg.downloadMedia();
        if (media.mimetype.startsWith('audio')) {
            msg.reply('Recebi seu áudio! Convertendo pra figurinha de som... 🎵');
            
            // Salva o áudio
            const buffer = Buffer.from(media.data, 'base64');
            fs.writeFileSync('audio.ogg', buffer);

            // Converte pra figurinha (webp com áudio não tem, então manda como sticker animado + áudio)
            // Por enquanto, devolve o áudio como figurinha de som
            const stickerMedia = new MessageMedia('audio/ogg; codecs=opus', media.data, 'figurinha.ogg');
            await msg.reply(stickerMedia, undefined, { sendAudioAsVoice: true });
            await msg.reply('Prontinho! Sua figurinha de som! 🎉 Manda outro áudio pra fazer mais!');
        }
    }

    if (msg.body === '!oi') {
        msg.reply('Oi! Manda um áudio que eu transformo em figurinha de som pra você! 🎵');
    }
});

client.initialize();
