# Employee Management — Local Storage Edition

A responsive employee directory built with HTML, CSS, and vanilla JavaScript modules. It starts with five sample employees and supports adding, viewing, searching, filtering, editing, and deleting employee records. Records are saved in the browser's `localStorage`, including salary.

## Run the project

The project has no package or build-tool dependencies. Because the app uses JavaScript modules, run it from a local web server rather than opening the HTML file directly.

1. Open a terminal in the repository root.
2. Start Python's local web server:

   ```powershell
   py -m http.server 8000
   ```

3. Open `http://localhost:8000/Day-11-Frontend/` in a modern browser.
4. Add an employee with a unique, valid email and a salary of zero or more. The initial five sample records are stored automatically the first time the app runs.
5. Search by name, filter by department, and use **Edit** to update an employee. The total salary and employee count update with the records.
6. Select **×** to delete an employee and confirm the prompt.
7. Refresh the page to verify additions, edits, and deletions persist. Stop the server with **Ctrl+C** in the terminal.

To test the responsive layout, resize the browser or use Developer Tools' device toolbar and select a narrow viewport (for example, 375 px).

## Notes

- JavaScript modules are in `js/employeeService.js`, `js/employeeUI.js`, and `js/main.js`.
- Data is stored under the `people.employee-management.v1` key in this browser and origin. To reset to the five sample employees, remove that key in Developer Tools under **Application/Storage → Local Storage**.
- If saved JSON is corrupted or doesn't match the expected employee format, the app displays the sample team and an error message without changing the saved value. A subsequent successful add/edit/delete replaces the invalid data with the displayed records.
- Validation runs in the browser and is for practice only. It is not a substitute for server-side validation when this interface is later connected to an API.
- The interface uses a Google Fonts stylesheet when internet access is available; system fonts are used as a fallback.
