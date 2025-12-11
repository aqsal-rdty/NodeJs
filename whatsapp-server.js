const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

client.on('qr', (qrCode) => {
    console.log('Silakan pindai QR Code berikut dengan WhatsApp di ponsel Anda:');
    qrcode.generate(qrCode, { small: true });
});

client.on('ready', () => {
    console.log('Client WhatsApp siap!');
});

client.on('disconnected', () => {
    console.log('Client WhatsApp terputus. Mencoba menghubungkan kembali...');
    setTimeout(() => client.initialize(), 5000);
});

// Fungsi kirim pesan
async function sendWhatsAppMessage(phoneNumber, message) {
    const formatted = phoneNumber.includes('@c.us') ? phoneNumber : `${phoneNumber}@c.us`;
    for (let i = 0; i < 3; i++) {
        try {
            await client.sendMessage(formatted, message);
            console.log(`Pesan terkirim ke ${formatted}`);
            return { success: true };
        } catch (err) {
            console.error(`Gagal kirim, coba lagi (${i+1}/3):`, err.message);
            await new Promise(res => setTimeout(res, 3000));
        }
    }
    throw new Error(`Gagal mengirim pesan ke ${formatted} setelah 3 percobaan`);
}

// Endpoint API
app.post('/send-message', async (req, res) => {
    try {
        const { phoneNumber, message } = req.body;
        if (!phoneNumber || !message) {
            return res.status(400).json({ error: 'Nomor telepon dan pesan diperlukan' });
        }
        
        const result = await sendWhatsAppMessage(phoneNumber, message);
        res.json(result);
    } catch (error) {
        console.error('Error di endpoint /send-message:', error);
        res.status(500).json({ error: error.message });
    }
});

app.get('/status', (req, res) => {
    const isReady = client.info ? true : false;
    res.json({ 
        status: isReady ? 'ready' : 'not_ready',
        qrNeeded: !isReady
    });
});

// Inisialisasi client
client.initialize();

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});