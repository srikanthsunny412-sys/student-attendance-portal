import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginForm({ role }) {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, role }),
      });

      const data = await response.json();
      console.log('Login response data:', data);

      if (response.ok && data.success) {
        // Navigate to dashboard, passing rollNo and name as state
        navigate(`/dashboard/${data.role}`, { state: { rollNo: data.rollNo, name: data.name || '' } });
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network or server error');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Username"
        required
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        required
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;
