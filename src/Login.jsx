import { useState } from 'react';
import axiosInstance from './api/axiosInstance';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post('/api/auth/login', { email, password });
      console.log("Token mil gaya:", response.data);
      // Token ko localStorage mein save karo
      localStorage.setItem('token', response.data); 
    } catch (error) {
      alert("Login fail ho gaya!");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input type="email" onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
}
export default Login;