import React from 'react';

export default function StudentList({ students, loaded, loading, onLoad, onAdd, onEdit, onDelete, onView }) {
  return (
    <section className="card">
      <div className="section-head">
        <div>
          <h2>Student records</h2>
          <p>Load the latest results from the database.</p>
        </div>
        <div className="actions">
          <button className="secondary" onClick={onLoad} disabled={loading}>
            {loading ? 'Loading...' : 'Load Students'}
          </button>
          <button onClick={onAdd}>+ Add Student</button>
        </div>
      </div>

      {!loaded ? (
        <p className="empty">Click Load Students to see the records.</p>
      ) : students.length === 0 ? (
        <p className="empty">
          No student records found. Add a student to get started.
        </p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Section</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.section}</td>
                  <td>{student.marks}</td>
                  <td>
                    <span className="badge">{student.grade}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="link" onClick={() => onView(student)}>
                        View
                      </button>
                      <button className="link" onClick={() => onEdit(student)}>
                        Edit
                      </button>
                      <button
                        className="link danger"
                        onClick={() => onDelete(student)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
