const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
    console.log('--- SCAN THE QR CODE BELOW ---');
});

client.on('ready', () => {
    console.log('\n=========================================');
    console.log('MagabaSmart is ONLINE and ready for Mbare!');
    
    // THIS PRINTS THE NUMBER
    const botNumber = client.info.wid.user; 
    console.log('LOGGED IN AS: ' + botNumber);
    console.log('========================================= \n');
});

client.on('message', async (msg) => {
    if (msg.body.toLowerCase() === '!ping') {
        msg.reply('pong! I am active.');
    }
});

client.initialize();
