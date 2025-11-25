import mysql from 'mysql2/promise'; // 使用 promise 版本

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT),
  connectionLimit: 10,
  waitForConnections: true,
  queueLimit: 0,
  ssl: {
    ca: process.env.MYSQL_CA_BASE64
      ? Buffer.from(process.env.MYSQL_CA_BASE64, 'base64')
      : undefined,
    rejectUnauthorized: true,
    }
});

export default pool;