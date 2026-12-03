# Day 11 Mini-Project — Employee Management

A responsive, browser-based employee directory built with HTML, CSS, and vanilla JavaScript. It starts with five sample employees and supports adding, searching, filtering, and deleting employees.

## Run the project

No packages, build tools, server, or database are required.

1. Open the `Day-11-Frontend` folder in File Explorer or your editor.
2. Open `index.html` in a modern browser (for example, double-click it or use **Open with**).
3. Use the search box to find employees by name, or choose a department from the filter.
4. Fill out all four fields in **A new face?** and select **Add teammate**. Every field is required; the name and email must be valid, and an email already in the list cannot be reused.
5. Select the **×** button on a row to delete that employee. The total count updates immediately.
6. To check the responsive layout, resize the browser or open Developer Tools' device toolbar and choose a narrow viewport (for example, 375 px).

Alternatively, from the repository root, start a local static server with Python:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000/Day-11-Frontend/` in your browser. Stop the server with **Ctrl+C** in the terminal.

## Notes

- Employee data is held in a JavaScript array. Refreshing the page restores the five sample employees; changes are intentionally not saved.
- Validation runs in the browser and is for practice only. It is not a substitute for server-side validation when this interface is later connected to an API.
- The interface uses a Google Fonts stylesheet when internet access is available; system fonts are used as a fallback.
