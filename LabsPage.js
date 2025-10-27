import React, { useState } from 'react';

const mockLabs = [
  { id: 1, title: 'Java Lab 1', uploaded: '2025-03-05', dueDate: '2025-03-12' },
  { id: 2, title: 'Database Design Lab', uploaded: '2025-04-05', dueDate: '2025-04-20' },
];

export default function LabsPage() {
  const [submissions, setSubmissions] = useState({});

  function handleSubmit(e, labId) {
    e.preventDefault();
    setSubmissions(prev => ({ ...prev, [labId]: true }));
    alert('Lab submitted!');
  }

  return (
    <div style={styles.container}>
      <h2>Labs</h2>
      <ul style={styles.list}>
        {mockLabs.map(lab => (
          <li key={lab.id} style={styles.listItem}>
            <div>
              <strong>{lab.title}</strong><br />
              Uploaded: {lab.uploaded} | Due: {lab.dueDate}
            </div>
            {submissions[lab.id] ? (
              <div style={{ color: 'green', marginTop: 8 }}>Submitted</div>
            ) : (
              <form onSubmit={(e) => handleSubmit(e, lab.id)} style={{ marginTop: 8 }}>
                <input type="file" required />
                <button type="submit" style={styles.submitBtn}>Submit Lab</button>
              </form>
            )}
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
    padding: '12px 0',
  },
  submitBtn: {
    marginLeft: 10,
    padding: '6px 12px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};
