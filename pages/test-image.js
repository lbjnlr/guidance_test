import { useState } from 'react';

const handleSubmit = async (e) => {
  e.preventDefault();
  const response = await fetch('/api/generate-image', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prompt: '一只小狗在森林里玩耍' }),
  });

  const data = await response.json();
  if(response.ok) {
    // 处理返回的图片URL，例如设置到state中显示在页面上
    setGeneratedImageUrl(data.url);
  } else {
    console.error('Failed to generate image:', data.error);
  }
};

export default function TestImage() {
  const [generatedImageUrl, setGeneratedImageUrl] = useState('');

  return (
    <div></div>
  );
}