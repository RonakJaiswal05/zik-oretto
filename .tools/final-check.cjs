const Database = require('better-sqlite3');
const db = new Database('D:/Oretto/oretto.db');
db.pragma('journal_mode = WAL');
console.log('furniture_products:', JSON.stringify(db.prepare("SELECT COUNT(*) c FROM furniture_products").get()));
console.log('clothing_products:', JSON.stringify(db.prepare("SELECT COUNT(*) c FROM clothing_products").get()));
console.log('categories:', JSON.stringify(db.prepare("SELECT COUNT(*) c FROM categories").get()));
console.log('media:', JSON.stringify(db.prepare("SELECT COUNT(*) c FROM media").get()));
console.log('admin_users:', JSON.stringify(db.prepare("SELECT id,email,created_at FROM admin_users").all()));
db.close();
