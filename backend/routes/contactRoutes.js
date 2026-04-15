const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

router.post('/', async (req, res) => {
  const { email, message } = req.body;
  
  if (!email || !message) {
    return res.status(400).json({ message: 'Email and message are required' });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: email,
      to: 'nitinjogi6360@gmail.com',
      subject: `New Message from Coffee Haven Visitor: ${email}`,
      text: `You have received a new message from ${email}:\n\n${message}\n\n---\nSent via Coffee Haven Contact Form`
    };

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail(mailOptions);
      res.status(200).json({ message: 'Message securely sent to Owner!' });
    } else {
      console.log('--- SIMULATED EMAIL ---');
      console.log(`To: nitinjogi6360@gmail.com`);
      console.log(`From: ${email}`);
      console.log(`Message: ${message}`);
      console.log('-----------------------');
      res.status(200).json({ message: 'Message logged locally! (Add SMTP config to .env to push live)' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Warning: Failed to dispatch email. Check SMTP credentials.' });
  }
});

module.exports = router;
