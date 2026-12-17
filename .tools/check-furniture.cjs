const Database = require('D:/Oretto/node_modules/.pnpm/better-sqlite3@11.10.0/node_modules/better-sqlite3');
const db = new Database('D:/Oretto/oretto.db', { readonly: true });
const rows = db.prepare("SELECT id, name, slug, status, published FROM furniture").all();
console.log('furniture rows:', JSON.stringify(rows, null, 2));
db.close();
