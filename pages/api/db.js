import mysql from 'mysql2/promise'; // 使用 promise 版本
import fs from 'fs'
import path from 'path'

const caPath = path.resolve(process.cwd(), 'prisma/ca-certificate.crt')
const caCert = fs.readFileSync(caPath)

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
      ca: caCert,
      rejectUnauthorized: true
    }
});

export default pool;