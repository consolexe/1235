Quick prototype to stream MP4 files

Setup

- Ensure Node.js is installed.
- Install dependencies:

```bash
npm install
```

Database

- Create a MySQL database (example name `movies_db`).
- Create a `movies` table with at least `id` (INT) and `filename` (VARCHAR):

```sql
CREATE DATABASE IF NOT EXISTS movies_db;
USE movies_db;

CREATE TABLE IF NOT EXISTS movies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  filename VARCHAR(255) NOT NULL
);
```

- Add a row pointing to your MP4 file name (the file should be placed in `movies/` folder):

```sql
INSERT INTO movies (filename) VALUES ('example.mp4');
```

Configuration

- You can set DB credentials via environment variables or copy `.env.example` to `.env` and set values.
- On Windows CMD example:

```cmd
set DB_HOST=127.0.0.1
set DB_USER=root
set DB_PASSWORD=your_password
set DB_NAME=movies_db
npm start
```

Run

- Start the server:

```bash
npm start
```

Endpoints

- Stream by DB id: `GET /movies/:id` — looks up filename in DB and streams it.
- Stream by filename: `GET /movie/:filename` — directly streams `movies/<filename>`.

Notes

- Place MP4 files into a `movies` directory next to `server.js`.
- The server already handles HTTP range requests for seeking.
