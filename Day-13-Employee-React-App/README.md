# Employee Management System

A React employee directory with a dashboard, add form, name search, department filter, duplicate-email validation, and employee deletion. The sample records and changes are kept in React state and reset when the page is refreshed.

## Requirements

- Node.js 18 or newer
- npm (included with Node.js)

Check your installation:

```powershell
node --version
npm --version
```

## Run locally

1. Open a terminal in the `Day-13-employee-react-app` folder.
2. Install project dependencies:

   ```powershell
   npm install
   ```

3. Start the development server:

   ```powershell
   npm run dev
   ```

4. Open the local URL printed by Vite (normally `http://localhost:5173/`).
5. To stop the server, press **Ctrl+C** in the terminal.

## Test the app

- Confirm the dashboard starts with five sample employees.
- Add an employee with a name, valid email, and department; confirm the total and department count update.
- Try adding an email already in the directory (including with different capitalization); it should be rejected.
- Search for a name, then filter by department.
- Delete an employee and confirm the dashboard count changes.
- Try a narrow browser viewport to verify the responsive layout.

## Production build

Run `npm run build` to create the production bundle in `dist/`. Run `npm run preview` to serve that build locally.
