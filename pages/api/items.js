// pages/api/items.js
import pool from './db';

export default async function handler(req, res) {
  const { method } = req;

  switch (method) {
    case 'GET':
      try {
        // 查询所有items
        const [items] = await pool.query('SELECT date, mileage, price, volume, spend FROM my_oil_record where `date`>=20250722 ORDER BY id DESC');
        res.status(200).json(items);
      } catch (error) {
        console.error('Error fetching items:', error);
        res.status(500).json({ error: 'Failed to fetch items' });
      }
      break;

    case 'POST':
      try {
        const { date, mileage, price, volume, spend } = req.body;

        // 插入新item
        const [result] = await pool.query(
          'INSERT INTO my_oil_record (date, mileage, price, volume, spend) VALUES (?, ?, ?, ?, ?)',
          [date, mileage, price, volume, spend]
        );

        // 获取刚插入的记录ID
        const itemId = result.insertId;

        // 查询刚插入的记录（如果需要返回完整记录）
        const [newItem] = await pool.query(
          'SELECT * FROM my_oil_record WHERE id = ?',
          [itemId]
        );

        res.status(201).json(newItem[0]);
      } catch (error) {
        console.error('Error creating item:', error);
        res.status(500).json({ error: 'Failed to create item' });
      }
      break;

    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}