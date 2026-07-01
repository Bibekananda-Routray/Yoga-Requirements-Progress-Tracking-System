const axios = require('axios');

const testLogin = async () => {
  try {
    const res = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'routraybibekananda8@gmail.com',
      password: 'wrongpassword'
    });
    console.log('Success:', res.data);
  } catch (err) {
    console.log('Error caught!');
    console.log('err.response exists:', !!err.response);
    if (err.response) {
      console.log('err.response.data:', err.response.data);
      console.log('err.response.data.message:', err.response.data.message);
    } else {
      console.log('Error message:', err.message);
    }
  }
};

testLogin();
