const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(path.join(__dirname, "invoices.db"));

db.prepare(`
  CREATE TABLE IF NOT EXISTS invoices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    filePath TEXT,
    createdAt TEXT
  )
`).run();

function addInvoice(title, filePath) {
    const stmt = db.prepare("INSERT INTO invoices (title, filePath, createdAt) VALUES (?, ?, ?)");
    stmt.run(title, filePath, new Date().toISOString());
}

function getInvoices() {
    return db.prepare("SELECT * FROM invoices").all();
}

module.exports = { addInvoice, getInvoices };
