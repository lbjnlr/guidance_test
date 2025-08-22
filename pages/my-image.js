// pages/get-image.js

import { useState } from 'react';
import styles from "../styles/Home.module.css";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');

  const generateImage = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '生成图片失败');
      }

      const data = await response.json();
      setImageUrl(data.imageUrlOnServer);
      setError('');
    } catch (err) {
      setError(err.message);
      setImageUrl('');
    } finally {
      setLoading(false); // 无论成功或失败，都停止 loading
    }
  };

  return (
    <div className={styles.container}>

      <div className={styles.author}>© Author: lbjnlr@gmail.com</div>

      <header className={styles.header}>
        <h1 className={styles.title}>AI 图片生成器</h1>
        {/* <p className={styles.subtitle}>点击按钮生成精美图片</p> */}
      </header>
      {/* <h1>生成图像by lbjn </h1> */}

      <main className={styles.main}>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="输入图片描述"
        rows="1"
        cols="50"
      />
      <br />
      <div className={styles.generatorContainer}>
      {!imageUrl && (
      <button onClick={generateImage} disabled={loading} className={`${styles.generateButton} ${loading ? styles.loadingButton : ""}`}>
        {loading ? (
                <div className={styles.loadingSpinner}></div>
              ) : (
                "生成精美图片"
              )}
      </button>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div className={styles.imageContainer}>
      {imageUrl && (
        <div style={{ marginTop: '20px' }}>
          <img src={imageUrl} alt="Generated" className={styles.generatedImage} />
        </div>
      )}
      </div>

      {/* {loading && <p style={{ marginTop: "10px" }}>图片生成中，请等待。Loading...</p>} */}
      {loading && !imageUrl && (
              <div className={styles.loadingMessage}>
                <div className={styles.loadingDot}></div>
                <div className={styles.loadingDot}></div>
                <div className={styles.loadingDot}></div>
                <span>正在生成图片，请稍候...</span>
              </div>
            )}
      </div>
      </main>

      <footer className={styles.footer}>
        <p>© 2025 AI 图片生成器</p>
      </footer>

    </div>
  );
}