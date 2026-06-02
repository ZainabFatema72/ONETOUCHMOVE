import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', { email, password });
      localStorage.setItem('token', response.data);
      setMessage("✅ Login Successful!");
    } catch (error) {
      setMessage(" Login Failed!");
    }
  };

const fetchSecureData = async () => {
  // LocalStorage se wo token nikalo jo login pe mila tha
  const token = localStorage.getItem('token');

  try {
    const response = await axios.get('http://localhost:8080/api/test/data', {
      headers: {
        // JWT Authorization ka standard format 'Bearer ' hota hai
        'Authorization': `Bearer ${token}` 
      }
    });
    
    // Agar success hua toh message show karo
    console.log("Response:", response.data);
    setMessage("Data: " + response.data); 
  } catch (error) {
    console.error("Error:", error);
    setMessage("Data Load Failed! Token expired ya invalid ho sakta hai.");
  }
};

  return (
    <div className="login-container">
      <h2>One Touch Move</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      <button onClick={fetchSecureData} style={{backgroundColor: '#27ae60'}}>Load Data</button>
      <h3>{message}</h3>
    </div>
  );
}

export default App;