// pages/index.js
import styles from "../styles/Home1.module.css";
import styleslist from '../styles/MileageList.module.css';
import { useState, useEffect } from 'react';
import { GetAlloiluse } from './api/getalluse';
import { GetAvgoiluse } from './api/getavguse';

export default function Home() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ date: '', mileage: '', price: '', volume: '', spend: '' });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const response = await fetch('/api/items');
    const data = await response.json();
    setItems(data);
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    });
    const data = await response.json();
    setItems([...items, data]);
    setNewItem({ date: '', mileage: '', price: '', volume: '', spend: '' });
  };

  return (
    <div className={styles.container}>

    <div>
      {/* <h1 style={{ textAlign: 'center', marginTop: '36px', color: '#333' }}>My Records</h1> */}
      <header className={styles.header}>
        <h1 className={styles.title}>My Records</h1>
      </header>

      <main className={styles.main}>

      <GetAlloiluse />
      <GetAvgoiluse />
      <form onSubmit={handleSubmit} >
        <input
          type="integer"
          placeholder="date"
          value={newItem.date}
          style={{ width: '100px' }}
          onChange={(e) => setNewItem({ ...newItem, date: parseInt(e.target.value) })}
        />
        <input
          type="integer"
          placeholder="mileage"
          value={newItem.mileage}
          style={{ width: '100px' }}
          onChange={(e) => setNewItem({ ...newItem, mileage: parseInt(e.target.value) })}
        />
        <input
          type="number"
          placeholder="price"
          value={newItem.price}
          style={{ width: '100px' }}
          onChange={(e) => setNewItem({ ...newItem, price: parseFloat(e.target.value) })}
        />
        <input
          type="number"
          placeholder="volume"
          value={newItem.volume}
          style={{ width: '100px' }}
          onChange={(e) => setNewItem({ ...newItem, volume: parseFloat(e.target.value) })}
        />
        <input
          type="number"
          placeholder="spend"
          value={newItem.spend}
          style={{ width: '100px' }}
          onChange={(e) => setNewItem({ ...newItem, spend: parseFloat(e.target.value) })}
        />
        <button type="submit">Add Item</button>
      </form>
      {/* <form onSubmit={handleSubmit} className="max-w-md mx-auto p-5 bg-gray-50 rounded-lg shadow-md">
  <div className="mb-4 flex items-center">
    <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Date</label>
    <input
      id="date"
      type="date"
      placeholder="YYYY-MM-DD"
      value={newItem.date}
      onChange={(e) => setNewItem({ ...newItem, date: e.target.value })}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <div className="mb-4 flex items-center">
    <label htmlFor="mileage" className="block text-sm font-medium text-gray-700 mb-1">Mileage</label>
    <input
      id="mileage"
      type="number"
      placeholder="Enter mileage"
      value={newItem.mileage}
      onChange={(e) => setNewItem({ ...newItem, mileage: parseInt(e.target.value) || 0 })}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      min="0"
    />
  </div>

  <div className="mb-4 flex items-center">
    <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Price</label>
    <input
      id="price"
      type="number"
      placeholder="Enter price"
      value={newItem.price}
      onChange={(e) => setNewItem({ ...newItem, price: parseInt(e.target.value) || 0 })}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      min="0"
    />
  </div>

  <div className="mb-4 flex items-center">
    <label htmlFor="volume" className="block text-sm font-medium text-gray-700 mb-1">Volume</label>
    <input
      id="volume"
      type="number"
      placeholder="Enter volume"
      value={newItem.volume}
      onChange={(e) => setNewItem({ ...newItem, volume: parseInt(e.target.value) || 0 })}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      min="0"
    />
  </div>
  <div className="mb-4 flex items-center">
    <label htmlFor="spend" className="block text-sm font-medium text-gray-700 mb-1">Spend</label>
    <input
      id="spend"
      type="number"
      placeholder="Enter spend"
      value={newItem.spend}
      onChange={(e) => setNewItem({ ...newItem, spend: parseInt(e.target.value) || 0 })}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      min="0"
    />
  </div>
  <button
    type="submit"
    className="w-full py-2 px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    Add Item
  </button>
</form>*/}

      <hr style={{ border: '1.5px solid #adc', margin: '20px 0' }} />

      {/* <ul>
        {items.map((item) => (
          <li key={item.mileage}>
            {item.date} - {item.mileage} - {item.price} - {item.volume} - {item.spend}
          </li>
        ))}
      </ul> */}
      <ul className={styleslist.mileageList}>
      {items.map((item) => (
        <li key={item.mileage} className={styleslist.item} >
          <span className={styleslist.date}>{item.date} - </span>
          <span className={styleslist.mileage}>{item.mileage}km - </span>
          <span className={styleslist.price}>￥{item.price.toFixed(2)} - </span>
          <span className={styleslist.volume}>{item.volume.toFixed(2)}L - </span>
          <span className={styleslist.spend}>￥{item.spend.toFixed(2)}</span>
        </li>
      ))}
    </ul>

      </main>
    </div>


    </div>
  );
}