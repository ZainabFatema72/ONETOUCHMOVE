
import axios from 'axios';

const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post('http://localhost:8080/api/auth/login', {
      email,
      password
    });
    
    // Server se token milega
    console.log("Token:", response.data); 
    localStorage.setItem('token', response.data); // Token save kar liya
    alert("Login Successful!");
  } catch (error) {
    alert("Invalid credentials!");
  }
};