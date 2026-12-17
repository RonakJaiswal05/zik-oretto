const Database = require('D:/Oretto/node_modules/.pnpm/better-sqlite3@11.10.0/node_modules/better-sqlite3');
const db = new Database('D:/Oretto/oretto.db', { readonly: true });
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
console.log(JSON.stringify(tables, null, 2));
db.close();
