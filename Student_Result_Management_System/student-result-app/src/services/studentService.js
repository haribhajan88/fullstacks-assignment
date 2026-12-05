const API = 'http://localhost:3001/students';

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.status === 204 ? null : response.json();
}

const json = (method, data) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});

export const getStudents = () => request(API);
export const addStudent = (student) => request(API, json('POST', student));
export const updateStudent = (id, student) =>
  request(`${API}/${encodeURIComponent(id)}`, json('PUT', student));
export const deleteStudent = (id) =>
  request(`${API}/${encodeURIComponent(id)}`, { method: 'DELETE' });
