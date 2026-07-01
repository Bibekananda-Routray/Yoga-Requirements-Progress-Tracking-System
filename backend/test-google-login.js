const mongoose = require('mongoose');
require('dotenv').config({ path: './.env' });
const connectDB = require('./config/database');
const User = require('./models/User');

const testGoogleUserLogin = async () => {
  try {
    await connectDB();
    const email = 'googleuser' + Date.now() + '@example.com';
    // Create a Google user
    await User.create({
      name: 'Google User',
      email,
      googleId: '1234567890',
      isVerified: true
    });

    console.log('Logging in...');
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password: 'somepassword'
        })
      });
      const data = await response.json();
      console.log('Response status:', response.status);
      console.log('Response data:', data);
    } catch (err) {
      console.log('Error caught!');
      console.log('Error message:', err.message);
    }
  } catch (err) {
    console.error('Setup Error:', err);
  } finally {
    mongoose.connection.close();
  }
};

testGoogleUserLogin();
