ASSIGNMENT 10 - HOW TO RUN

1. Install Node.js. Open this folder in VS Code and open its terminal.
2. Run: npm install
3. In six separate terminals, run one command in each:
   npm run q1
   npm run q2
   npm run q3
   npm run q4
   npm run q5
   npm run q6
4. Open the required Q1 to Q6 index.html file in a browser, preferably using VS Code Live Server.

Ports: Q1 3001, Q2 3002, Q3 3003, Q4 3004, Q5 3005, Q6 3006.
Each command uses its own db.json. Changes made through PATCH or POST are saved to that question's db.json.
Internet is required for the jQuery and Axios CDN scripts and product images. JSON Server version 0.17.4 is pinned because Q1 uses its full-text q search.
Q3 dropdown filters by priority or completed status. Q6's duplicate check is illustrative; it is not an atomic uniqueness guarantee for simultaneous registrations.
