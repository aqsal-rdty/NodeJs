// require('dotenv').config();
// const express = require('express');
// const axios = require('axios');
// const cors = require('cors');

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Fungsi untuk mengirim pesan WhatsApp
// async function sendWhatsAppMessage(phoneNumber, message) {
//     const token = process.env.WHATSAPP_TOKEN; //access token
//     const phoneId = process.env.WHATSAPP_PHONE_ID; //number id
//     const url = `https://graph.facebook.com/v18.0/${phoneId}/messages`;

//     const data = {
//         messaging_product: "whatsapp",
//         to: phoneNumber,
//         type: 'text',
//         text: { body: message }
//     };

//     try {
//         const response = await axios.post(url, data, { headers });
//         console.log('Message sent:', response.data);
//         return response.data;
//     } catch (error) {
//         console.error('Error sending message:', error.response ? error.response.data : error.message);
//         throw error;
//     }

// }

// // Endpoint untuk menerima request dari Laravel
// app.post('/send-message', async (req, res) => {
//     const { phoneNumber, message } = req.body;
//     try {
//         const response = await sendWhatsAppMessage(phoneNumber, message);
//         res.status(200).json(response);
//     } catch (error) {
//         res.status(500).json({ error: 'Failed to send message' });
//     }
// });

// // Jalankan server
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });