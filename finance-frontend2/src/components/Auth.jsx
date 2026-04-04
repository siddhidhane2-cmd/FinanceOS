import React, { useState } from 'react';
import { login, register } from '../services/api';

export default function Auth({ onLogin }) {
  // Toggle between Login and Sign Up forms
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      if (isLogin) {
        // --- LOGIN LOGIC ---
        const res = await login({ username, password });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role);
        onLogin(res.data.role);
      } else {
        // --- SIGN UP LOGIC ---
        const res = await register({ username, password });
        setMessage(res.data.message); // "User registered successfully"
        setIsLogin(true); // Automatically switch back to Login screen
      }
    } catch (err) {
      // Handle errors from Spring Boot
      setMessage(err.response?.data?.error || (isLogin ? "Login failed" : "Registration failed"));
    }
  };

  return (
    <div style={{ maxWidth: '350px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center' }}>{isLogin ? 'Login' : 'Create Account'}</h2>

      {/* Show success/error messages */}
      {message && (
        <p style={{ color: message.includes('success') ? 'green' : 'red', textAlign: 'center', fontSize: '14px' }}>
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Username</label><br/>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Password</label><br/>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <button
          type="submit"
          style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          {isLogin ? 'Login' : 'Sign Up'}
        </button>
      </form>

      {/* Toggle Switch */}
      <div style={{ marginTop: '15px', textAlign: 'center', fontSize: '14px' }}>
        {isLogin ? (
          <span>
            Don't have an account?{' '}
            <button onClick={() => { setIsLogin(false); setMessage(''); }} style={{ background: 'none', color: 'blue', border: 'none', cursor: 'pointer', padding: 0 }}>
              Sign Up
            </button>
          </span>
        ) : (
          <span>
            Already have an account?{' '}
            <button onClick={() => { setIsLogin(true); setMessage(''); }} style={{ background: 'none', color: 'blue', border: 'none', cursor: 'pointer', padding: 0 }}>
              Login
            </button>
          </span>
        )}
      </div>
    </div>
  );
}