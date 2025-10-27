import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const studentImageURL = process.env.PUBLIC_URL + '/student.png';

export default function CoordinatorLoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!username || !password) {
      alert('Please enter username and password');
      return;
    }
    // TODO: add API login logic here
    navigate('/coordinator');
  }

  return (
    <div style={styles.root}>
      <header style={styles.header}>
        <span style={styles.logo}>SRU</span>
        <span style={styles.universityText}>SR UNIVERSITY</span>
      </header>
      <div style={styles.container}>
        <div style={styles.loginBox}>
          <h2 style={styles.heading}>Course Coordinator Login</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input}
              required
            />
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />
            <button type="submit" style={styles.button}>Sign in</button>
          </form>
        </div>
        <div style={styles.imageWrapper}>
          <img src={studentImageURL} alt="Student" style={styles.image} />
        </div>
      </div>
    </div>
  );
}

const styles = {
  root: {
    minHeight: '100vh',
    backgroundColor: '#17408f',
    color: '#17408f',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#17408f',
    padding: '18px 36px',
    gap: '14px',
    fontWeight: 'bold',
    fontSize: '22px',
    letterSpacing: '1.5px',
    color: '#fff',
  },
  logo: {
    fontWeight: 'bold',
    fontSize: 30,
    color: '#fff',
  },
  universityText: {
    color: '#fff',
    fontSize: 18,
    letterSpacing: '2px',
  },
  container: {
    minHeight: '80vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  loginBox: {
    backgroundColor: '#fff',
    borderRadius: 22,
    boxShadow: '0 2px 32px #28498e33',
    padding: 48,
    width: 380,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#17408f',
    marginBottom: 32,
    textAlign: 'center',
    letterSpacing: 2,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
    color: '#17408f',
  },
  input: {
    padding: '12px 15px',
    fontSize: 16,
    borderRadius: 6,
    border: '2px solid #bacedf',
    marginBottom: 18,
    outline: 'none',
    backgroundColor: '#f7faff',
  },
  button: {
    backgroundColor: '#17408f',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    border: 'none',
    borderRadius: 10,
    padding: '14px',
    cursor: 'pointer',
    boxShadow: '0 2px 8px #bacedf',
  },
  imageWrapper: {
    marginLeft: 50,
    display: 'flex',
    alignItems: 'center',
  },
  image: {
    width: 300,
    height: 350,
    borderRadius: 22,
    objectFit: 'cover',
    border: '4px solid #17408f',
    background: '#eee',
  },
};
