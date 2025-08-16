import Database from 'better-sqlite3';

let db: Database.Database | null = null;

function getDb() {
  if (!db) {
    db = new Database('./mumslikeme.sqlite');
    db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE,
        subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }
  return db;
}

export function addUser(email: string) {
  const database = getDb();
  const stmt = database.prepare('INSERT OR IGNORE INTO users (email) VALUES (?)');
  const result = stmt.run(email);
  return result;
}

export function getAllUsers() {
  const database = getDb();
  const stmt = database.prepare('SELECT * FROM users');
  const users = stmt.all();
  return users;
}