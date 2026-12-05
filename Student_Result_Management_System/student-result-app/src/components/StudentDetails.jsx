import React from 'react';

export default function StudentDetails({ student, onBack }) {
  return (
    <section className="card narrow">
      <h2>Student details</h2>
      <p>Complete result information</p>

      <dl>
        <dt>Name</dt>
        <dd>{student.name}</dd>
        <dt>Section</dt>
        <dd>{student.section}</dd>
        <dt>Marks</dt>
        <dd>{student.marks} / 100</dd>
        <dt>Grade</dt>
        <dd>{student.grade}</dd>
      </dl>

      <button className="secondary" onClick={onBack}>
        Back to List
      </button>
    </section>
  );
}
