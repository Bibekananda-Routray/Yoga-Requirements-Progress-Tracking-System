const mongoose = require('mongoose');
require('dotenv').config({ path: './.env' });
const connectDB = require('./config/database');
const User = require('./models/User');

const resetPassword = async () => {
  try {
    await connectDB();
    const email = 'routraybibekananda8@gmail.com';
    const user = await User.findOne({ email });
    if (user) {
      user.password = 'Yoga123!@#';
      await user.save();
      console.log('Password reset to Yoga123!@#');
    } else {
      console.log('User not found');
    }
  } catch (err) {
    console.error('Error:', err);
  } finally {
    mongoose.connection.close();
  }
};

resetPassword();
