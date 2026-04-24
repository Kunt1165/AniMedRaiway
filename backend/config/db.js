const mysql = require('mysql2/promise');
require('dotenv').config();

const urlDB = 'mysql://root:XtXLqUTZWrJeRStGjyPQJjWTcdKKzRyT@mysql.railway.internal:3306/railway';

const pool = mysql.createPool(urlDB);

pool.getConnection()
  .then(conn => {
    console.log('✅ MySQL connected successfully');
    conn.release();
  })
  .catch(err => console.error('❌ MySQL connection error:', err.message));

module.exports = pool;