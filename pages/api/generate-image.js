// pages/api/generate-image.js
import axios from 'axios';
//import logger from '../../logger';
import fs from 'fs';
import path from 'path';
import pool from './db';
import { put } from "@vercel/blob";

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const { description, email } = req.body;
      //console.log('image description:', description);
	  //logger.info(`image description: ${description}`);

      if (!description) {
        return res.status(400).json({ error: 'Description cannot be empty.' });  //描述不能为空
      }

      const apiUrl = process.env.AI_IMAGE_GENERATE_URL; // 替换为实际的 API 地址
      const apiKey = process.env.API_KEY;

      if (!apiKey) {
        return res.status(500).json({ error: 'API 密钥未配置' });
      }

      const response = await axios.post(
        apiUrl,
        {
          "model": "wanx2.0-t2i-turbo",
          "input": {
              "prompt": description  //"一只嘴里叼着鱼的胖橘猫"
          },
          "parameters": {
              "size": "1024*1024",
              "n": 1
          }
        },
        {
          headers: {
            'X-DashScope-Async': 'enable',
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
          },
        }
      );

      const task_Id = response.data.output.task_id;
      // const task_Id = 'e4e2bc85-8b66-494a-bf8d-c76e6d0f838f'
      const apiimagehost = process.env.API_IMAGE_GET_URL;
      const apiimageUrl = `${apiimagehost}/${task_Id}`;

      //console.log('=======================================');
      //console.log('Get image task_id:', task_Id);
	  //logger.info(`Get image task_id: ${task_Id}`);

      // await new Promise((resolve) => setTimeout(resolve, 10000));

      async function getTaskStatus(taskId) {
        const response_url = await axios.get(
          apiimageUrl,
          {
            headers: {
              'X-DashScope-Async': 'enable',
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${apiKey}`,
            },
          }
        );
        const image_status = response_url.data.output.task_status;
        //console.log('=======================================');
        //console.log('Get image status:', image_status);
		//logger.info(`Get image status: ${image_status}`);
        if (image_status === "SUCCEEDED") {
           const imageUrl = response_url.data.output.results[0].url;
           return imageUrl;
        }
        else {
          return "";
        }
      }

      let img_url = "";
      const maxAttempts = 30; // 最大尝试次数（防止无限循环）
      let attempts = 0;
      while (img_url === "" && attempts < maxAttempts) {
        img_url = await getTaskStatus(task_Id);

        if (!img_url) {
          await new Promise((resolve) => setTimeout(resolve, 2000)); // 等待 1 秒
          attempts++;
        }
      }


      // const image_status = response_url.data.output.task_status;
      // console.log('=======================================');
      // console.log('Get image status:', image_status);

      // const imageUrl = response_url.data.output.results[0].url;
      // console.log('=======================================');
      // console.log('Get image url:', response_url.data.output.results[0].url);
      const imageUrl = img_url;
      //console.log('you image url is:', imageUrl);
	  //logger.info(`you image url is: ${imageUrl}`);


	  // 1. 图片保存目录（确保该目录存在）
      //const IMAGE_DIR = path.join(process.cwd(), 'public', 'images');
      // 如果目录不存在，则创建
      //if (!fs.existsSync(IMAGE_DIR)) {
      //  fs.mkdirSync(IMAGE_DIR, { recursive: true });
      //}
      // 2. 下载图片并保存到服务器
      const imageResponse = await axios.get(imageUrl, { responseType: 'arraybuffer' });
      const imageBuffer = imageResponse.data;
      // 生成唯一文件名（避免冲突）
      const filename = `generated-image-${Date.now()}.png`;
      //const filePath = path.join(IMAGE_DIR, filename);
      // 写入文件
      //fs.writeFileSync(filePath, imageBuffer);
	  const url = await put(`images/${filename}`, imageBuffer, { access: 'public' });
      // 3. 返回保存后的图片 URL 给前端
      const imageUrlOnServer_tmp = { url } //`/images/${filename}`; // Next.js 的 public 目录可以直接访问
	  //logger.info(`you image url is: ${imageUrlOnServer}`);
	  // await new Promise((resolve) => setTimeout(resolve, 10000));
	  //console.log("url is:", url)
	  const imageUrlOnServer = imageUrlOnServer_tmp.url.url
	  const imageUrlOnServer_name = imageUrlOnServer_tmp.url.pathname
      // res.status(200).json({ imageUrl });
      res.status(200).json({ imageUrlOnServer });

      // 将用户、链接入库
      const [noth1] = await pool.query(
          'INSERT INTO images(email, img_url) VALUES (?, ?)',
          [email, imageUrlOnServer_name]
        );

    } catch (error) {
      console.error('Error generating image:', error);  //生成图片时出错
      res.status(500).json({ error: 'Image generation failed.', details: error.message });  //生成图片失败
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}