const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const Message = require('./models/Message');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Connect MongoDB (replace with your connection string)
mongoose.connect('mongodb://127.0.0.1:27017/portfolioDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('MongoDB Connected'))
  .catch(err => console.error(err));

// Route to save messages
app.post('/contact', async (req, res) => {
    const { name, email, subject, message } = req.body;
    try {
        const newMessage = new Message({ name, email, subject, message });
        await newMessage.save();
        res.status(200).json({ success: true, message: 'Message saved!' });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error saving message.' });
    }
});

// Start server
app.listen(5000, () => console.log('Server running on http://localhost:5000'));
