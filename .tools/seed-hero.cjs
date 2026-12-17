const Database = require('D:/Oretto/node_modules/.pnpm/better-sqlite3@11.10.0/node_modules/better-sqlite3');
const db = new Database('D:/Oretto/oretto.db');
db.pragma('journal_mode = WAL');
const row = db.prepare('SELECT * FROM homepage_hero WHERE id = 1').get();
if (!row) {
  db.prepare("INSERT INTO homepage_hero (id, slides) VALUES (1, '[]')").run();
  console.log('Inserted default homepage_hero row');
} else {
  console.log('Row already exists:', row);
}
db.close();
