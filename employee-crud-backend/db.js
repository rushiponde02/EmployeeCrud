const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./employees.db", (err) => {
  if (err) {
    console.error("Error opening database:", err);
  } else {
    db.run(
      `CREATE TABLE IF NOT EXISTS employees (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        position TEXT NOT NULL
      )`,
      (err) => {
        if (err) console.error("Error creating table:", err);
      }
    );
  }
});

module.exports = db;
