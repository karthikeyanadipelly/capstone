import React from 'react';
import { useNavigate } from 'react-router-dom';

const studentImageURL = process.env.PUBLIC_URL + '/student.png';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={styles.root}>
      <header style={styles.header}>
        <span style={styles.logo}>SRU</span>
        <span style={styles.universityText}>SR UNIVERSITY</span>
      </header>
      <main style={styles.main}>
        <section style={styles.left}>
          <h1 style={styles.heading}>SRU Centralized Academic Portal</h1>
          <p style={styles.subheading}>Please select your role to login</p>
          <div style={styles.buttonGroup}>
            <button
              style={styles.button}
              onClick={() => navigate('/student-login')}
            >
              Student
            </button>
            <button
              style={styles.button}
              onClick={() => navigate('/coordinator-login')}
            >
              Course Coordinator
            </button>
          </div>
        </section>
        <section style={styles.right}>
          <img src={studentImageURL} alt="Student" style={styles.image} />
        </section>
      </main>
    </div>
  );
}

const styles = {
  root: {
    minHeight: '100vh',
    background: '#17408f',
    color: '#17408f',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'Segoe UI, Arial, sans-serif',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    background: '#17408f',
    padding: '20px 38px',
    gap: '14px',
    fontWeight: 'bold',
    fontSize: '22px',
    letterSpacing: '1.5px',
    color: '#fff',
  },
  logo: {
    fontWeight: 'bold',
    fontSize: 32,
    color: '#fff',
  },
  universityText: {
    color: '#fff',
    fontSize: 18,
    letterSpacing: '2px',
  },
  main: {
    display: 'flex',
    flex: 1,
    background: '#fff',
    color: '#17408f',
    padding: '38px 80px',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    flex: 1,
    paddingRight: '40px',
  },
  heading: {
    fontSize: '38px',
    fontWeight: 'bold',
    marginBottom: '22px',
    color: '#17408f',
  },
  subheading: {
    fontSize: '19px',
    fontWeight: 'bold',
    marginBottom: '18px',
    color: '#17408f',
  },
  buttonGroup: {
    display: 'flex',
    gap: '24px',
  },
  button: {
    background: '#17408f',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '20px',
    fontWeight: 'bold',
    padding: '16px 38px',
    cursor: 'pointer',
    boxShadow: '0 2px 8px #bacedf',
    transition: 'background 0.2s',
  },
  right: {
    flex: '0 0 320px',
  },
  image: {
    width: '300px',
    height: '350px',
    borderRadius: '24px',
    objectFit: 'cover',
    border: '4px solid #17408f',
    background: '#eee',
  },
};
