# Employee Management System — REST API Edition

A React employee management frontend with Dashboard, Employees, and Add Employee pages. It fetches records from a REST API, supports searching/filtering and deleting employees, and submits new employees with `POST`.

The default API is JSONPlaceholder (`https://jsonplaceholder.typicode.com`). It is a public demo API: it accepts create and delete requests, but does not persist those changes. The initial employee list is fetched from the API.

## Requirements

- Node.js 20 or newer
- npm (included with Node.js)
- Internet access when using the default JSONPlaceholder API

Check your installation:

```powershell
node --version
npm --version
```

## Run locally

1. Open a terminal in the `Day-13-employee-react-app` folder.
2. Install project dependencies (including React Router):

   ```powershell
   npm install
   ```

3. Start the development server:

   ```powershell
   npm run dev
   ```

4. Open the local URL printed by Vite (normally `http://localhost:5173/`).
5. Use the navigation bar to visit Dashboard, Employees, or Add Employee.
6. To stop the server, press **Ctrl+C** in the terminal.

The browser must be online to reach the default demo API. To use a different backend, create a `.env` file in the project folder and set its API root:

```text
VITE_API_BASE_URL=http://localhost:8080
```

The frontend expects these endpoints relative to that root:

- `GET /users` — return a JSON array with each employee's `id`, `name`, `email`, and `department` (or `company.name`).
- `POST /users` — create an employee from a JSON body such as `{ "name": "Alex Morgan", "email": "alex@example.com", "department": "IT" }` and return the created record, including its `id`.
- `DELETE /users/:id` — delete an employee and return a successful HTTP status (a `204 No Content` response is supported).

Restart Vite after changing `.env`. A backend must also allow cross-origin requests from the Vite development server.

## Test the app

- Open Dashboard and confirm its totals load from the API.
- Open Employees; search by name and filter by department.
- Add an employee with a name, valid email, and department; confirm it appears in the directory.
- Try adding an email already in the loaded directory (including with different capitalization); it should be rejected.
- Delete an employee and confirm it disappears from the current directory view.
- Try a narrow browser viewport to verify the responsive layout.

With JSONPlaceholder, created/deleted records are only simulated by the API and will not persist after reloading. Use your own backend URL to verify persistent REST operations.

## Production build

Run `npm run build` to create the production bundle in `dist/`. Run `npm run preview` to serve that build locally.
