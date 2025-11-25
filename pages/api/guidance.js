// pages/api/guidance.js
//import mysql from 'mysql2/promise';
//import logger from '../../logger';
import pool from './db';

/*
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  connectionLimit: 10,
  waitForConnections: true,
  queueLimit: 0,
});
*/

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const data = await pool.query("SELECT * FROM guidance ORDER BY RAND() LIMIT 1");
	  //logger.info(data[0][0])
      res.status(200).json(data[0][0]);
    } catch (error) {
      //logger.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
};