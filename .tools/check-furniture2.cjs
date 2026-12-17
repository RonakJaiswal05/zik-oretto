const Database = require('D:/Oretto/node_modules/.pnpm/better-sqlite3@11.10.0/node_modules/better-sqlite3');
const db = new Database('D:/Oretto/oretto.db', { readonly: true });
const cols = db.prepare("PRAGMA table_info(furniture_products)").all();
console.log('columns:', JSON.stringify(cols.map(c=>c.name)));
const count = db.prepare("SELECT COUNT(*) as c FROM furniture_products").get();
console.log('count:', JSON.stringify(count));
const rows = db.prepare("SELECT * FROM furniture_products LIMIT 5").all();
console.log('rows:', JSON.stringify(rows, null, 2));
db.close();
