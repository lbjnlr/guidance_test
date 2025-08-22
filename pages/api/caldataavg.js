import pool from './db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      // 使用参数化查询（虽然这个查询没有参数，但保持良好习惯）
      const [rows] = await pool.query(
        'SELECT ROUND(((SUM(spend) - 314.94) / (MAX(mileage) - 116956)), 2) AS per_m_money, ' +
        'ROUND(((SUM(volume) - 43.56) * 100 / (MAX(mileage) - 116956)), 2) AS per_100_oil ' +
        'FROM my_oil_record where `date`>=20250722'
      );

      // 检查是否有结果
      if (rows.length === 0) {
        return res.status(200).json({ per_m_money: null, per_100_oil: null });
      }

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