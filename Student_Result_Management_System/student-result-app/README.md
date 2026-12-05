# Student Result Management System

React project for the assignment: add, list, edit, delete and view student details. State is managed using useState. Fetch API communicates with JSON Server; there is no useEffect or automatic fetch.

## Requirements
- Node.js 18 or newer and npm

## Run in VS Code
1. Extract the ZIP and open the `student-result-app` folder in VS Code.
2. Open a terminal in this folder and run `npm install`.
3. Start the database in that terminal: `npm run server`.
4. Open a second terminal in the same folder and run `npm run dev`.
5. Open the local URL printed by Vite (usually http://localhost:5173). Keep both terminals running.
6. Click **Load Students**. Use Add, View, Edit and Delete. After a change, click **Load Students** again as required in the assignment.

The database runs at http://localhost:3001/students. Data is saved in `db.json`; two example students are included. If port 3001 is occupied, free that port before starting the server. Marks are validated from 0 to 100; grade is entered manually.

## Files
- `src/App.jsx`: application state, actions, and screen selection.
- `src/components/StudentList.jsx`: records and action buttons.
- `src/components/StudentForm.jsx`: add/edit form and validation.
- `src/components/StudentDetails.jsx`: read-only details.
- `src/services/studentService.js`: GET, POST, PUT and DELETE requests.
- `db.json`: local JSON Server database.
