import { useState } from 'react';

export default function Home() {
  const [guidance, setGuidance] = useState(null);
  const [message, setMessage] = useState('');

  const handleSeekGuidance = async () => {
    if (guidance) {
      setMessage('One guidance per day. Or you can refresh to get another one, although it is not recommended.');
      return;
    }

    try {
      const response = await fetch('/api/guidance', {
        method: 'POST',
      });
      const data = await response.json();
      if (data) {
        setGuidance(data);
        setMessage('');
      }
    } catch (error) {
      console.error('Error fetching guidance:', error);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        fontFamily: "'PingFang SC', 'Helvetica', 'Arial', sans-serif",
      }}
    >
      {/* 页眉部分 */}
      <div
        style={{
          backgroundColor: '#2c3e50',
          color: '#ecf0f1',
          padding: '20px',
          width: '100%',
          maxWidth: '800px',
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          marginBottom: '30px',
          textAlign: 'left',
        }}
      >
        <p style={{ fontSize: '28px', fontWeight: 'bold', margin: '0 0 5px 0' }}>
          Let all confusions have answers.
        </p>
        <p style={{ fontSize: '16px', opacity: '0.8' }}>@Author: lbjnlr@gmail.com</p>
      </div>

      {/* 主标题 */}
      <h1
        style={{
          fontSize: '36px',
          color: '#2c3e50',
          margin: '20px 0',
          fontWeight: '600',
          textAlign: 'center',
        }}
      >
        Seek Answers
      </h1>

      {/* 按钮 */}
      <button
        onClick={handleSeekGuidance}
        style={{
          padding: '12px 30px',
          fontSize: '18px',
          backgroundColor: '#3498db',
          color: '#fff',
          border: 'none',
          borderRadius: '25px',
          cursor: 'pointer',
          transition: 'background-color 0.3s ease, transform 0.2s ease',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = '#2980b9')}
        onMouseOut={(e) => (e.target.style.backgroundColor = '#3498db')}
        onMouseDown={(e) => (e.target.style.transform = 'scale(0.95)')}
        onMouseUp={(e) => (e.target.style.transform = 'scale(1)')}
      >
        Thinking about something and clicking
      </button>

      {/* 指引内容 */}
      {guidance && (
        <div
          style={{
            marginTop: '30px',
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            maxWidth: '600px',
            width: '100%',
            textAlign: 'left',
          }}
        >
          <h2 style={{ fontSize: '24px', color: '#2c3e50', marginBottom: '10px' }}>
            Guidance:
          </h2>
          <p style={{ fontSize: '18px', color: '#34495e', lineHeight: '1.6' }}>
            {guidance.message || '暂无指引内容。'}
          </p>
        </div>
      )}

      {/* 分割线 */}
      <hr
        style={{
          border: '1px solid #dcdcdc',
          width: '80%',
          maxWidth: '600px',
          margin: '40px 0',
        }}
      />

      {/* 提示消息 */}
      {message && (
        <p
          style={{
            color: '#e74c3c',
            fontSize: '18px',
            maxWidth: '600px',
            textAlign: 'center',
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}