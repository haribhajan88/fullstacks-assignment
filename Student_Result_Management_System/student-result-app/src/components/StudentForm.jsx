import React from 'react';
import { useState } from 'react';

export default function StudentForm({ student, saving, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: student?.name ?? '',
    section: student?.section ?? '',
    marks: student?.marks ?? '',
    grade: student?.grade ?? '',
  });
  const [error, setError] = useState('');

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function submit(event) {
    event.preventDefault();
    const marks = Number(form.marks);

    if (
      !form.name.trim() ||
      !form.section.trim() ||
      !form.grade.trim() ||
      form.marks === '' ||
      !Number.isFinite(marks) ||
      marks < 0 ||
      marks > 100
    ) {
      setError('Enter all fields. Marks must be between 0 and 100.');
      return;
    }

    setError('');
    onSave({
      name: form.name.trim(),
      section: form.section.trim(),
      marks,
      grade: form.grade.trim().toUpperCase(),
    });
  }

  return (
    <section className="card narrow">
      <h2>{student ? 'Edit student' : 'Add student'}</h2>
      <p>Enter the student's result information.</p>

      <form onSubmit={submit}>
        <label>
          Name
          <input
            name="name"
            value={form.name}
            onChange={change}
            required
            maxLength="100"
          />
        </label>

        <label>
          Section
          <input
            name="section"
            value={form.section}
            onChange={change}
            required
            maxLength="30"
          />
        </label>

        <label>
          Marks (out of 100)
          <input
            type="number"
            name="marks"
            min="0"
            max="100"
            step="any"
            value={form.marks}
            onChange={change}
            required
          />
        </label>

        <label>
          Grade
          <input
            name="grade"
            value={form.grade}
            onChange={change}
            required
            maxLength="10"
            placeholder="e.g. A"
          />
        </label>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <div className="actions">
          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save Student'}
          </button>
          <button
            className="secondary"
            type="button"
            onClick={onCancel}
            disabled={saving}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
