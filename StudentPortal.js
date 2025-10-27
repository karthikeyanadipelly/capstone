import React from 'react';

const enrolledCourses = [
  { id: 'CS101', name: 'Intro to Computer Science' },
  { id: 'MA207', name: 'Discrete Mathematics' },
];

export default function StudentPortal() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <span style={styles.logo}>SRU</span>
        <span style={styles.universityText}>SR UNIVERSITY</span>
      </header>
      <main style={styles.main}>
        <h1 style={styles.title}>Student Portal</h1>
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Enrolled Courses</h2>
          <ul>
            {enrolledCourses.map(course => (
              <li key={course.id} style={styles.courseItem}>
                {course.name} ({course.id})
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#f8faff', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", color: '#17408f' },
  header: { backgroundColor: '#17408f', color: '#fff', display: 'flex', alignItems: 'center', padding: '18px 36px', gap: '14px' },
  logo: { fontWeight: 'bold', fontSize: 32 },
  universityText: { fontSize: 18, letterSpacing: '2px' },
  main: { padding: '40px 60px' },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 14 },
  section: { marginTop: 32 },
  sectionTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 18 },
  courseItem: { padding: '10px 0', fontSize: 18 },
};
