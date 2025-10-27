import React, { useState } from 'react';

const initialCourses = [
  { id: 'CS101', name: 'Intro to Computer Science', instructor: 'Dr. Rao', color: '#e76f51', icon: '💻' },
  { id: 'MA207', name: 'Discrete Mathematics', instructor: 'Prof. Sharma', color: '#264653', icon: '🧮' },
  { id: 'PHY203', name: 'Applied Physics E1', instructor: 'Dr. Singh', color: '#2a9d8f', icon: '📘' },
  { id: 'CN789', name: 'Computer Networks', instructor: 'Ms. Kaur', color: '#a348a6', icon: '🌐' },
  { id: 'COMM04', name: 'Communication', instructor: 'Prof. Mishra', color: '#e63946', icon: '🗣️' },
  { id: '', name: 'create new course', instructor: 'Prof. Mishra', color: '#3992e6ff', icon: '+' },
];

export default function Dashboard({ isCoordinator = false }) {
  const [courses, setCourses] = useState(initialCourses);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCourseId, setNewCourseId] = useState('');
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseInstructor, setNewCourseInstructor] = useState('');
  const [newCourseColor, setNewCourseColor] = useState('#0070f3');

  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!newCourseId.trim() || !newCourseName.trim()) {
      alert('Please enter the Course ID and Name');
      return;
    }
    const newCourse = {
      id: newCourseId.trim(),
      name: newCourseName.trim(),
      instructor: newCourseInstructor.trim() || 'TBD',
      color: newCourseColor,
      icon: '📘',
    };
    setCourses([...courses, newCourse]);
    setNewCourseId('');
    setNewCourseName('');
    setNewCourseInstructor('');
    setNewCourseColor('#0070f3');
    setShowAddForm(false);
  };

  return (
    <div style={styles.root}>
      <header style={styles.header}>
        <span style={styles.logo}>SRU</span>
        <span style={styles.universityText}>SR UNIVERSITY</span>
      </header>
      <main style={styles.main}>
        <h1 style={styles.title}>{isCoordinator ? 'Course Coordinator Dashboard' : 'Dashboard'}</h1>
        <section style={styles.grid}>
          {courses.map(course => (
            <div key={course.id} style={{ ...styles.card, backgroundColor: course.color }}>
              <div style={styles.icon}>{course.icon}</div>
              <div>
                <div style={styles.cardTitle}>{course.name}</div>
                <div style={styles.cardSub}>{course.id} {isCoordinator && `| ${course.instructor}`}</div>
              </div>
            </div>
          ))}
        </section>

        {isCoordinator && (
          <>
            <button
              style={styles.addButton}
              onClick={() => setShowAddForm(!showAddForm)}
            >
              {showAddForm ? 'Cancel' : '+ Add Course'}
            </button>

            {showAddForm && (
              <form onSubmit={handleAddCourse} style={styles.form}>
                <input
                  style={styles.input}
                  placeholder="Course ID"
                  value={newCourseId}
                  onChange={(e) => setNewCourseId(e.target.value)}
                />
                <input
                  style={styles.input}
                  placeholder="Course Name"
                  value={newCourseName}
                  onChange={(e) => setNewCourseName(e.target.value)}
                />
                <input
                  style={styles.input}
                  placeholder="Instructor Name (optional)"
                  value={newCourseInstructor}
                  onChange={(e) => setNewCourseInstructor(e.target.value)}
                />
                <input
                  type="color"
                  value={newCourseColor}
                  onChange={(e) => setNewCourseColor(e.target.value)}
                  title="Pick Course Color"
                  style={{ ...styles.input, padding: '2px', height: '40px' }}
                />
                <button type="submit" style={styles.createBtn}>Add Course</button>
              </form>
            )}
          </>
        )}
      </main>
    </div>
  );
}

const styles = {
  root: {
    minHeight: '100vh',
    backgroundColor: '#f8faff',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: '#17408f',
  },
  header: {
    backgroundColor: '#17408f',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    padding: '18px 36px',
    gap: '14px',
  },
  logo: {
    fontWeight: 'bold',
    fontSize: 32,
  },
  universityText: {
    fontSize: 18,
    letterSpacing: '2px',
  },
  main: {
    padding: '40px 60px',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 26,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: 32,
    marginBottom: 36,
  },
  card: {
    borderRadius: 18,
    boxShadow: '0 4px 18px rgba(39, 64, 143, 0.08)',
    padding: 32,
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    gap: 18,
    minHeight: 130,
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  icon: {
    fontSize: 46,
    marginBottom: 10,
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 22,
    marginBottom: 6,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  cardSub: {
    fontSize: 15,
    opacity: 0.75,
    letterSpacing: 1,
  },
  addButton: {
    display: 'block',
    margin: '0 auto 24px',
    backgroundColor: '#17408f',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    padding: '14px 38px',
    borderRadius: 10,
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 2px 10px #c7d6ff',
    transition: 'background-color 0.3s',
  },
  form: {
    maxWidth: 500,
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    padding: 24,
    border: '2px solid #17408f',
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  input: {
    fontSize: 16,
    padding: '12px 14px',
    borderRadius: 8,
    border: '2px solid #bacedf',
    outline: 'none',
  },
  createBtn: {
    backgroundColor: '#17408f',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
    padding: '14px 22px',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    boxShadow: '0 1px 8px #c7d6ff',
  }
};
