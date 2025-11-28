// components/Navbar.js (Optimized with Tailwind CSS)
import Link from 'next/link';
import { useState } from 'react';
import { signOut } from 'next-auth/react';
// 移除: import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const [active, setActive] = useState('home'); // 跟踪当前活跃链接
  const [isOpen, setIsOpen] = useState(false); // 移动端菜单状态

  // 导航链接数据，简化JSX结构
  const navItems = [
    { name: 'Home', href: '/', key: 'home' },
    { name: 'AI generated image', href: '/gen-image', key: 'gen-image' },
    { name: 'Seek Answers', href: '/', key: 'ask' }, // 注意：此链接href和Home相同
    { name: 'My gallery', href: '/my-images', key: 'my-images' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold text-gray-900 hover:text-indigo-600 transition duration-150">
              Author: lbjnlr@gmail.com
            </Link>
          </div>

          {/* 桌面端导航链接 */}
          <div className="hidden md:flex space-x-4 items-center">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setActive(item.key)}
                // 现代风格：使用圆角、过渡和颜色变化作为悬停效果
                className={`
                  px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200
                  ${active === item.key 
                    ? 'bg-indigo-600 text-white shadow-lg' // 活跃状态：深色背景，白色文字
                    : 'text-gray-700 hover:bg-gray-100 hover:text-indigo-600' // 非活跃状态：浅色背景，品牌色悬停
                  }
                `}
              >
                {item.name}
              </Link>
            ))}

            {/* 登录/登出 按钮组 */}
            <div className="space-x-2 flex items-center pl-4 border-l border-gray-200">
              <Link 
                href="/login" 
                className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition duration-150"
              >
                Sign in
              </Link>

              <button
                onClick={() => signOut()}
                className="py-2 px-4 border border-transparent rounded-lg text-sm font-medium text-white bg-red-500 hover:bg-red-600 shadow-md transition-colors duration-150"
              >
                Sign out
              </button>
            </div>
          </div>

          {/* 移动端汉堡菜单按钮 */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {/* 汉堡图标/关闭图标 (使用SVG代替，这里简化为文字说明) */}
              {isOpen ? (
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 移动端菜单内容 (根据isOpen状态显示) */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navItems.map((item) => (
            <Link
              key={`mobile-${item.key}`}
              href={item.href}
              onClick={() => { setActive(item.key); setIsOpen(false); }}
              className={`
                block px-3 py-2 rounded-md text-base font-medium
                ${active === item.key 
                  ? 'bg-indigo-600 text-white' 
                  : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'
                }
              `}
            >
              {item.name}
            </Link>
          ))}
          {/* 登录/登出 按钮（移动端全宽） */}
          <Link 
            href="/login" 
            onClick={() => setIsOpen(false)}
            className="block w-full text-center px-3 py-2 rounded-md text-base font-medium text-indigo-600 hover:bg-gray-50"
          >
            Sign in
          </Link>
          <button
            onClick={() => { signOut(); setIsOpen(false); }}
            className="w-full text-center py-2 px-4 border border-transparent rounded-md text-base font-medium text-white bg-red-500 hover:bg-red-600 shadow-md mt-1"
          >
            Sign out
          </button>
        </div>
      </div>
    </nav>
  );
}