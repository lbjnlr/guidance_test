import { useState, useEffect } from 'react';
import styles from "../../styles/Home1.module.css";

export function GetAvgoiluse() {
  const [data, setData] = useState(null); // 初始值为 null，表示未加载
  const [error, setError] = useState(null); // 错误状态

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/caldataavg');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message || 'An error occurred while fetching data');
        console.error(err);
      }
    };

    fetchData();
  }, []);

  if (error) {
    return (
      <div style={{ fontFamily: 'consolas', fontSize: '20px', color: 'red' }}>
        Error: {error}
      </div>
    );
  }

  if (!data) {
    return (
      <div style={{ fontFamily: 'consolas', fontSize: '20px', color: '#666' }}>
        Loading...
      </div>
    );
  }

  // 假设 data 是一个数组，且只有一个对象（聚合结果）
  const avgData = data || { per_m_money: 0, per_100_oil: 0 };

  return (
    <main className={styles.main}>
    <div style={{ fontFamily: 'consolas', fontSize: '20px' }}>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li>
          <strong>1km:</strong> ￥{avgData.per_m_money.toFixed(2)},{'\u00A0'}
          <strong>100km:</strong> {avgData.per_100_oil.toFixed(2)} L
        </li>
      </ul>
    </div>
    </main>
  );
}