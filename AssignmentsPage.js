import React, { useState } from 'react';

const mockAssignments = [
  { id: 1, title: 'Java Basics Assignment', uploaded: '2025-03-01', dueDate: '2025-03-10' },
  { id: 2, title: 'SQL Queries Assignment', uploaded: '2025-04-01', dueDate: '2025-04-15' },
];

export default function AssignmentsPage() {
  const [submissions, setSubmissions] = useState({});

  function handleSubmit(e, assignmentId) {
    e.preventDefault();
    // For demo, just mark as submitted
    setSubmissions(prev => ({ ...prev, [assignmentId]: true }));
    alert('Assignment submitted!');
  }

  return (
    <div style={styles.container}>
      <h2>Assignments</h2>
      <ul style={styles.list}>
        {mockAssignments.map(assignment => (
          <li key={assignment.id} style={styles.listItem}>
            <div>
              <strong>{assignment.title}</strong><br />
              Uploaded: {assignment.uploaded} | Due: {assignment.dueDate}
            </div>
            {submissions[assignment.id] ? (
              <div style={{ color: 'green', marginTop: 8 }}>Submitted</div>
            ) : (
              <form onSubmit={(e) => handleSubmit(e, assignment.id)} style={{ marginTop: 8 }}>
                <input type="file" required />
                <button type="submit" style={styles.submitBtn}>Submit Assignment</button>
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
