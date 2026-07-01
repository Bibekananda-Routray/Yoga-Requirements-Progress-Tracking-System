require('dotenv').config({ path: './.env' });
const mongoose = require('mongoose');
const User = require('./models/User');
const connectDB = require('./config/database');

const checkUser = async () => {
  try {
    await connectDB();
    const user = await User.findOne({ email: 'routraybibekananda8@gmail.com' }).select('+password');
    if (!user) {
      console.log('User not found');
    } else {
      console.log('User found:', user.email);
      console.log('Has password:', !!user.password);
      console.log('Password hash:', user.password);
    }
  } catch (err) {
    console.error('Script Error:', err);
  } finally {
    mongoose.connection.close();
  }
};

checkUser();
