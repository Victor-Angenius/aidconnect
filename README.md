# AidConnect (React + PHP backend)

Simple prototype matching the provided flowchart.  
Frontend: React (CRA).  
Backend: PHP scripts in `api/` that connect to MySQL.

## How to run (development)

1. Install PHP + MySQL (or use XAMPP/Laragon).
2. Put the `api/` folder into your PHP server's document root (e.g. `C:/laragon/www/aidconnect/api`) or ensure PHP can serve it.
3. Create a MySQL database and import `sql/create_tables.sql`.
4. Edit `api/db.php` and set DB credentials.
5. For React frontend:
   - `npm install`
   - `npm start`
   The React dev server will run (default :3000). API calls from React use relative paths like `/api/report.php`. If using different origins, adjust `fetch` URLs or enable CORS in PHP.

This package includes:
- `frontend/` — React source
- `api/` — PHP endpoints to save & list data
- `sql/create_tables.sql` — SQL to create required tables

Note: This is a prototype to match the flowchart. Map display uses a placeholder. Replace with Google Maps/Leaflet integration as needed.

**Note #2**: Comprehensive project insights—including the database script, system flowcharts, QA testing logs, and interface prototypes—are available inside the `documentation-aidconnect` folder.

