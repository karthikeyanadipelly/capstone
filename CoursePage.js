import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function CoursePage() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  function goToSection(section) {
    navigate(`/course/${courseId}/${section}`);
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Course: {courseId.toUpperCase()}</h1>
      <div style={styles.sections}>
        <div style={styles.card} onClick={() => goToSection('lectures')}>
          Lectures
        </div>
        <div style={styles.card} onClick={() => goToSection('assignments')}>
          Assignments
        </div>
        <div style={styles.card} onClick={() => goToSection('labs')}>
          Labs
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: 20,
    maxWidth: 720,
    margin: '2rem auto',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    color: '#333',
  },
  header: {
    textAlign: 'center',
  },
  sections: {
    display: 'flex',
    justifyContent: 'space-around',
    marginTop: 40,
  },
  card: {
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#FF9900',
    color: '#232F3E',
    fontWeight: 'bold',
    fontSize: 18,
    cursor: 'pointer',
    width: 150,
    textAlign: 'center',
    boxShadow: '2px 2px 10px rgba(0,0,0,0.1)',
  },
};
