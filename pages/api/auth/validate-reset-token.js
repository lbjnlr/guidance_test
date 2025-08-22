import pool from '../db';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { token } = req.query;

    // 查找匹配且未过期的令牌
    const [users] = await pool.query(
      'SELECT * FROM users WHERE resetPasswordToken = ? AND resetPasswordExpires > ?',
      [token, new Date()]
    );

    if (users.length === 0) {
      return res.status(400).json({ message: 'Password reset token is invalid or has expired.' });
    }

    return res.status(200).json({ message: 'Token is valid' });
  } catch (error) {
    console.error('Token validation error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}