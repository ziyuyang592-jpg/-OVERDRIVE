const sqlite3 = require('sqlite3');
const argon2 = require('argon2');

const DB = '/srv/sonic-liberation/data/directus/database.sqlite';
const email = 'admin@example.com';
const password = 'AdminReset!2026';

function run(db, sql, params=[]) {
  return new Promise((resolve, reject) => db.run(sql, params, function(err){ if(err) reject(err); else resolve(this); }));
}
function get(db, sql, params=[]) {
  return new Promise((resolve, reject) => db.get(sql, params, (err,row)=> err?reject(err):resolve(row)));
}

(async () => {
  const db = new sqlite3.Database(DB);
  try {
    const existing = await get(db, 'select id,email,status,role,provider from directus_users where email=?', [email]);
    if (!existing) throw new Error('user_not_found');
    const hash = await argon2.hash(password, { type: argon2.argon2id });
    await run(db, 'update directus_users set password=?, status=\'active\' where email=?', [hash, email]);
    const updated = await get(db, 'select id,email,status,role,provider from directus_users where email=?', [email]);
    console.log(JSON.stringify({status:'reset', email, password, updated}, null, 2));
  } catch (e) {
    console.error(String(e && e.stack || e));
    process.exitCode = 1;
  } finally {
    db.close();
  }
})();
