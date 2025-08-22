import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import styles from '../styles/Auth.module.css'

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const result = await signIn('credentials', {
      redirect: false,
      email,
      password,
    });

    if (result?.error) {
      setError(result.error);
    } else {
      router.push('/gen-image');  // router.push('/profile')
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Sign in to your account</h2>
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      {/* 整个表单使用 Flexbox 布局，每行一个 flex 容器 */}
      <div className="space-y-4"> {/* 控制两行之间的垂直间距 */}
        {/* 第一行：Email 标签 + 输入框 */}
        <div className="flex items-center"> {/* flex 布局，垂直居中对齐 */}
          <div className="w-32 mr-4 flex-shrink-0"> {/* 固定宽度标签区域 */}
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
          </div>
          <div className="flex-grow"> {/* 输入框区域自动填充剩余空间 */}
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* 第二行：Password 标签 + 输入框 */}
        <div className="flex items-center"> {/* flex 布局，垂直居中对齐 */}
          <div className="w-32 mr-4 flex-shrink-0"> {/* 固定宽度标签区域 */}
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
          </div>
          <div className="flex-grow"> {/* 输入框区域自动填充剩余空间 */}
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* 按钮部分（保持原有样式） */}
      <div>
        <button
          type="submit"
          className="w-full flex justify-center py-3 px-6 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200"
        >
          Sign in
        </button>
      </div>
    </form>
        <div className="text-center text-sm">
          Don't have an account?{' '}
          <Link href="/register" className="text-blue-600 hover:text-blue-500">
            Sign up
          </Link>
        </div>
        <div className="text-center text-sm">
          Forget your password?{' '}
          <Link href="/forgot-password" className="text-blue-600 hover:text-blue-500">
            Rest password
          </Link>
        </div>
      </div>
    </div>
  );
}