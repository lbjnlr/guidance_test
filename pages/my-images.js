// pages/my-images.js (优化后的纯 Tailwind CSS 版本)
import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { useSession } from 'next-auth/react';
// 移除: import styles from "../styles/Showimages.module.css";
import Head from 'next/head'; // 引入 Head 用于 SEO 优化
import Navbar from '../components/Navbar'; // 假设您有 Navbar 组件

export default function ImageThumbnails() {
  const { data: session } = useSession();
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const observer = useRef();
  // ... lastImageRef 和 useEffect 逻辑不变，保持无限滚动功能 ...
  const lastImageRef = useCallback((node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      // 注意: 这里我将 isIntersectionRatio 改为 isIntersecting
      // IntersectionObserver 标准属性是 isIntersecting
      if (entries[0].isIntersecting && hasMore) { 
        setPage(prevPage => prevPage + 1);
      }
    });

    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  useEffect(() => {
    if (!session?.user?.email || !hasMore) return;

    const fetchImages = async () => {
      setLoading(true);
      try {
        const email = session.user.email
        const response = await fetch(`/api/show-images?page=${page}&limit=20&email=${email}`);
        const data = await response.json();

        // ⚠️ 关键步骤：确保 API 返回的数据 (data.images) 包含 width 和 height
        // 否则 Masonry 布局和 next/image 优化将无法完美工作。
        setImages(prev => [...prev, ...data.images]);
        setHasMore(page < data.totalPages);
      } catch (error) {
        console.error('Error fetching images:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [session, page, hasMore]);
  
  if (!session) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <p className="text-xl text-gray-600">请登录以查看您的图片库。</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>我的图片库 - 瀑布流画廊</title>
        <meta name="description" content="一个现代、响应式的瀑布流图片画廊，展示用户生成的图片。" />
        {/* SEO: 确保添加 Open Graph 标签 */}
        <meta property="og:title" content="我的图片库" />
        <meta property="og:type" content="website" />
      </Head>

      <Navbar /> {/* 假设您有 Navbar 组件 */}

      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 text-center">
          我的图片库
        </h1>
        <p className="text-lg text-gray-600 mb-12 text-center max-w-2xl mx-auto">
          这里是您所有生成和保存的图片合集，以现代瀑布流布局展示。
        </p>

        {/* 瀑布流画廊容器 (Masonry Layout) */}
        <div 
          className="
            columns-2 md:columns-3 lg:columns-4 xl:columns-5 
            gap-6 space-y-6
          "
        >
          {images.map((image, index) => (
            <div
              key={image.id}
              ref={index === images.length - 1 ? lastImageRef : null}
              // 关键：使卡片不被打断
              className="
                break-inside-avoid-column 
                bg-white rounded-xl shadow-lg 
                overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-[1.01]
                p-2 border border-gray-100
              "
            >
              <a 
                href={image.img_url} // 假设 img_url 是原图地址
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="w-full relative">
                  <Image
                    src={image.img_name} // 假设 img_name 是缩略图或 CDN 路径
                    alt={`图片 ${image.id}`}
                    // 🚨 必须从 API 提供真实的 width/height
                    width={image.width || 500} 
                    height={image.height || 500}
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="rounded-lg object-cover w-full h-auto"
                    priority={index < 12}
                  />
                </div>
                
                <div className="p-3">
                  <p className="text-sm font-medium text-gray-700 truncate">
                    图片 #{index + 1}
                  </p>
                  {/* 可以添加创建时间或其他信息 */}
                </div>
              </a>
            </div>
          ))}
        </div>

        {loading && (
          <div className="flex justify-center mt-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-500"></div>
          </div>
        )}

        {!hasMore && images.length > 0 && (
          <p className="text-center mt-12 text-gray-500 text-lg border-t pt-8">
            没有更多图片了。
          </p>
        )}

        {images.length === 0 && !loading && (
          <div className="text-center text-gray-500 mt-16 p-8 bg-white rounded-xl shadow max-w-lg mx-auto">
            <p className="text-xl mb-4">您的图库是空的。</p>
            <a href="/gen-image" className="text-indigo-600 hover:text-indigo-800 font-medium transition duration-150">
              去生成一些新的图片吧！
            </a>
          </div>
        )}
      </main>
    </div>
  );
}