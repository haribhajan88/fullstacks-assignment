import React from 'react';
import { useState } from 'react';
import StudentList from './components/StudentList.jsx';
import StudentForm from './components/StudentForm.jsx';
import StudentDetails from './components/StudentDetails.jsx';
import { getStudents, addStudent, updateStudent, deleteStudent } from './services/studentService.js';

export default function App() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [mode, setMode] = useState('list');
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  async function load() {
    setLoading(true);
    setMessage('');

    try {
      setStudents(await getStudents());
      setLoaded(true);
    } catch {
      setMessage('Could not load students. Make sure JSON Server is running on port 3001.');
    } finally {
      setLoading(false);
    }
  }

  function list() {
    setMode('list');
    setSelected(null);
  }

  async function save(data) {
    setSaving(true);
    setMessage('');

    try {
      if (selected) {
        await updateStudent(selected.id, data);
      } else {
        await addStudent(data);
      }

      alert('Student saved successfully. Click Load Students to refresh the list.');
      setStudents([]);
      setLoaded(false);
      list();
    } catch {
      setMessage('Could not save the student. Check that JSON Server is running.');
    } finally {
      setSaving(false);
    }
  }

  async function remove(student) {
    if (!window.confirm(`Delete ${student.name}?`)) return;

    setMessage('');

    try {
      await deleteStudent(student.id);
      alert('Student deleted successfully. Click Load Students to refresh the list.');
      setStudents([]);
      setLoaded(false);
    } catch {
      setMessage('Could not delete the student. Check that JSON Server is running.');
    }
  }

  return (
    <main className="container">
      <header>
        <div className="eyebrow">STUDENT PORTAL</div>
        <h1>Result Management System</h1>
        <p>Manage student records and results in one place.</p>
      </header>

      {message && (
        <p className="notice" role="alert">
          {message}
        </p>
      )}

      {mode === 'list' && (
        <StudentList
          students={students}
          loaded={loaded}
          loading={loading}
          onLoad={load}
          onAdd={() => {
            setSelected(null);
            setMode('form');
          }}
          onEdit={(student) => {
            setSelected(student);
            setMode('form');
          }}
          onView={(student) => {
            setSelected(student);
            setMode('details');
          }}
          onDelete={remove}
        />
      )}

      {mode === 'form' && (
        <StudentForm
          student={selected}
          saving={saving}
          onSave={save}
          onCancel={list}
        />
      )}

      {mode === 'details' && (
        <StudentDetails student={selected} onBack={list} />
      )}

      <footer>React + JSON Server · Student Result Management</footer>
    </main>
  );
}
