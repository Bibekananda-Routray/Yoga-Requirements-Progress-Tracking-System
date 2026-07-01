require('dotenv').config();
const nodemailer = require('nodemailer');

const testEmail = async () => {
  console.log('SMTP_EMAIL:', process.env.SMTP_EMAIL);
  console.log('SMTP_PASSWORD:', process.env.SMTP_PASSWORD ? '***SET***' : '***NOT SET***');
  console.log('FROM_EMAIL:', process.env.FROM_EMAIL);
  console.log('FROM_NAME:', process.env.FROM_NAME);
  console.log('');

  try {
    const transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD
      }
    });

    // Verify the connection
    console.log('Verifying SMTP connection...');
    await transporter.verify();
    console.log('SMTP connection verified successfully!');

    // Try sending a test email
    console.log('Sending test email...');
    const info = await transporter.sendMail({
      from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
      to: 'routraybibekananda8@gmail.com',
      subject: 'YogaFlow Test Email',
      text: 'If you received this, your email setup is working!'
    });

    console.log('Email sent successfully! Message ID:', info.messageId);
  } catch (error) {
    console.error('ERROR:', error.message);
    console.error('Full error:', error);
  }
};

testEmail();
