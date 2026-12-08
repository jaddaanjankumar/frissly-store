const mysql = require("mysql2/promise");
require("dotenv").config();

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "JaddaAnjan@123",
  database: "frissly_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test database connection
db.getConnection()
  .then((connection) => {
    console.log("MySQL Database Connected Successfully!");
    connection.release();
  })
  .catch((error) => {
    console.log("MySQL Connection Failed:", error.message);
  });

module.exports = db;
