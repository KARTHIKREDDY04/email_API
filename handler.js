'use strict';
require('dotenv').config();
const nodemailer = require('nodemailer');

module.exports.sendEmail = async (event) => {
  try {
    const body = JSON.parse(event.body);
    const { receiver_email, subject, body_text } = body;

    // 🔹 Input validation
    if (!receiver_email || !subject || !body_text) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required fields: receiver_email, subject, body_text' }),
      };
    }

    // 🔹 Configure transporter (using Gmail SMTP for testing)
    let transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SENDER_EMAIL,
        pass: process.env.SENDER_PASSWORD,
      },
    });

    // 🔹 Send email
    let info = await transporter.sendMail({
      from: process.env.SENDER_EMAIL,
      to: receiver_email,
      subject,
      text: body_text,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Email sent successfully', info }),
    };
  } catch (err) {
    console.error('Email error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal Server Error', details: err.message }),
    };
  }
};
