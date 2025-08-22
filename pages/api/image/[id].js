// pages/api/image/[id].js
import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  // 1. 从请求参数中获取图片 ID（如 /api/image/123 → id = '123'）
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'Missing image ID' });
  }

  // 2. 定义图片存储路径（这里用系统临时目录 /tmp）
  const tmpDir = process.env.IMAGE_TMP_DIR || '/tmp'; // 可通过环境变量配置
  //const imagePath = path.join(tmpDir, `${id}.png`);
  const imagePath = path.join(tmpDir, id);

  // 3. 检查文件是否存在
  if (!fs.existsSync(imagePath)) {
    return res.status(404).json({ error: 'Image not found' });
  }

  // 4. 设置响应头为图片类型
  res.setHeader('Content-Type', 'image/png');

  // 5. 以流的形式返回图片文件
  const imageStream = fs.createReadStream(imagePath);
  imageStream.pipe(res); // 将文件流直接管道到响应
}