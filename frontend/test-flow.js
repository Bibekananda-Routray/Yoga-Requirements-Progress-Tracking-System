const axios = require('axios');

const testRegisterAndLogin = async () => {
  try {
    const email = 'testuser' + Date.now() + '@example.com';
    const password = 'password123';
    
    console.log('Registering...');
    await axios.post('http://localhost:5000/api/auth/register', {
      name: 'Test User',
      email,
      password,
      confirmPassword: password
    });

    console.log('Logging in...');
    const res = await axios.post('http://localhost:5000/api/auth/login', {
      email,
      password
    });
    console.log('Login successful:', res.data.token ? 'Has token' : 'No token');
  } catch (err) {
    console.log('Error:', err.response ? err.response.data : err.message);
  }
};

testRegisterAndLogin();
