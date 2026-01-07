const mysql = require('mysql2');

// Create connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',          // your MySQL username
  password: 'Dhinesh31125@', // your MySQL password
  database: 'fedex_dca'
});

// Connect to DB
db.connect((err) => {
  if (err) {
    console.error('❌ Database connection failed:', err);
  } else {
    console.log('✅ MySQL connected to fedex_dca database');
  }
});

module.exports = db;
