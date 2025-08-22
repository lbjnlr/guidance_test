import pool from './db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      // 使用参数化查询（虽然这个查询没有参数，但保持良好习惯）
      const [rows] = await pool.query(
        'SELECT ROUND(SUM(volume) - 43.56, 2) AS volume, ' +
        'ROUND(SUM(spend) - 314.94, 2) AS spend, ' +
        'MAX(mileage) - 116956 AS mileage ' +
        'FROM my_oil_record where `date`>=20250722'
      );

      // 检查是否有结果
      if (rows.length === 0) {
        return res.status(200).json({ volume: null, spend: null, mileage: null });
      }

      // 返回第一个结果（因为聚合查询通常只返回一行）
      res.status(200).json(rows[0]);
    } catch (err) {
      console.error('Error executing query:', err);
      res.status(500).json({ error: 'Error executing query' });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}