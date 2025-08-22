import pool from '../db';
import crypto from 'crypto';
import { sendResetEmail } from '../lib/mail';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { email } = req.body;

    // 1. 检查用户是否存在
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(404).json({ message: 'No account with that email exists.' });
    }

    const user = users[0];

    // 2. 创建重置令牌和过期时间
    const token = crypto.randomBytes(20).toString('hex');
    const expires = new Date(Date.now() + 3600000); // 1小时后过期

    // 3. 更新用户记录
    await pool.query(
      'UPDATE users SET resetPasswordToken = ?, resetPasswordExpires = ? WHERE id = ?',
      [token, expires, user.id]
    );

    // 4. 发送电子邮件
    await sendResetEmail(user.email, token);

    return res.status(200).json({ message: 'Password reset email sent.' });
  } catch (error) {
    console.error('Password reset request error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}