import pool from './db';

export default async function handler(req, res) {

  const { page = 1, limit = 20 , email} = req.query;

  try {
    const offset = (Number(page) - 1) * Number(limit);
    const connection = await pool.getConnection();

    const [totalCount] = await connection.query(
      'SELECT COUNT(*) as total FROM images WHERE email = ?',
      [email]
    );

    const [rows] = await connection.query(
      //'SELECT id, img_url, replace(img_url, "/images/", "") as img_name FROM images WHERE email = ? LIMIT ? OFFSET ?',
	  'SELECT id, img_url, img_url as img_name FROM images WHERE email = ? LIMIT ? OFFSET ?',
      [email, Number(limit), offset]
    );

    connection.release();

    res.status(200).json({
      images: rows,
      total: totalCount[0].total,
      page: Number(page),
      totalPages: Math.ceil(totalCount[0].total / Number(limit))
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}