const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sqlite3 = require('sqlite3');
const argon2 = require('argon2');

const DB = '/srv/sonic-liberation/data/directus/database.sqlite';
const email = 'fresh-admin@sonic.local';
const password = 'SonicAdmin!2026';
const role = 'fd7cf703-c8da-411d-912e-8d7861a658a8'; // Administrator
const id = crypto.randomUUID();

function run(db, sql, params=[]) {
  return new Promise((resolve, reject) => db.run(sql, params, function(err){ if(err) reject(err); else resolve(this); }));
}
function get(db, sql, params=[]) {
  return new Promise((resolve, reject) => db.get(sql, params, (err,row)=> err?reject(err):resolve(row)));
}

(async () => {
  const db = new sqlite3.Database(DB);
  try {
    const existing = await get(db, 'select id,email,status,role from directus_users where email=?', [email]);
    if (existing) {
      console.log(JSON.stringify({status:'exists', email, existing}, null, 2));
      db.close();
      return;
    }
    const hash = await argon2.hash(password, { type: argon2.argon2id });
    await run(db, `insert into directus_users (id, first_name, last_name, email, password, status, role, provider, email_notifications, appearance)
                   values (?, ?, ?, ?, ?, 'active', ?, 'default', 1, 'auto')`,
      [id, 'Fresh', 'Admin', email, hash, role]);
    const created = await get(db, 'select id,email,status,role,provider from directus_users where id=?', [id]);
    console.log(JSON.stringify({status:'created', email, password, created}, null, 2));
  } catch (e) {
    console.error(e);
    process.exitCode = 1;
  } finally {
    db.close();
  }
})();
