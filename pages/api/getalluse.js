import { useState, useEffect } from 'react';
import styles from "../../styles/Home1.module.css";

export function GetAlloiluse() {
  const [data, setData] = useState(null); // 初始值为 null，表示未加载
  const [error, setError] = useState(null); // 错误状态

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/caldataall');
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
  const oilData = data || { volume: 0, spend: 0, mileage: 0 };

  return (
    <main className={styles.main}>
    <div style={{ fontFamily: 'consolas', fontSize: '20px' }}>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li>
          <strong>Used:</strong> {oilData.volume.toFixed(2)} L,{'\u00A0'}
          <strong>Spend:</strong> ￥{oilData.spend.toFixed(2)},{'\u00A0'}
          <strong>Mileage:</strong> {oilData.mileage.toFixed(2)} km
        </li>
      </ul>
    </div>
    </main>
  );
}