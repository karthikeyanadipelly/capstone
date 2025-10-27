import React from 'react';

const mockLectures = [
  { id: 1, title: 'Intro to Java', file: 'lecture_intro_java.pdf', uploaded: '2025-02-15' },
  { id: 2, title: 'OOP Principles', file: 'oop_principles.pdf', uploaded: '2025-02-22' },
];

export default function LecturesPage() {
  return (
    <div style={styles.container}>
      <h2>Lectures</h2>
      <ul style={styles.list}>
        {mockLectures.map(lecture => (
          <li key={lecture.id} style={styles.listItem}>
            <strong>{lecture.title}</strong> - Uploaded: {lecture.uploaded} - 
            <a href={`/${lecture.file}`} download style={styles.link}>
              Download
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    padding: 20,
    maxWidth: 720,
    margin: '2rem auto',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
  },
  list: {
    listStyle: 'none',
    paddingLeft: 0,
  },
  listItem: {
    borderBottom: '1px solid #ddd',
    padding: '8px 0',
  },
  link: {
    marginLeft: 10,
    color: '#0B79D0',
    textDecoration: 'none',
  },
};
