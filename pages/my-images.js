// pages/my-images.js (优化后的纯 Tailwind CSS Grid 版本)
import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { useSession } from 'next-auth/react';
import Head from 'next/head'; 
//import Navbar from '../components/Navbar'; // 假设您有 Navbar 组件

// 移除对 Showimages.module.css 的引用
// import styles from "../styles/Showimages.module.css"; 

export default function ImageThumbnails() {
  const { data: session } = useSession();
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const observer = useRef();
  const lastImageRef = useCallback((node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      // 修复 IntersectionObserver 属性名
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

        // 假设 API 返回的图片对象包含 width 和 height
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
        <title>我的图库 - 图片画廊</title>
        <meta name="description" content="一个现代、响应式的图片画廊，展示用户生成的图片。" />
      </Head>

     // <Navbar />

      {/* 移除外部的 styles.container，使用 Tailwind 的 max-w-7xl mx-auto */}
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8"> 
        <h1 className="text-4xl font-extrabold text-gray-900 mb-12 text-center">
          我的图片库
        </h1>
        
        {/* 关键修复点: 使用标准的 Tailwind Grid，确保每行4张图在桌面端显示 */}
        <div 
          className="
            grid 
            grid-cols-2    /* 手机显示 2 列 */
            md:grid-cols-3 /* 平板显示 3 列 */
            lg:grid-cols-4 /* 桌面显示 4 列 */
            xl:grid-cols-5 /* 2K/超宽屏显示 5 列 */
            gap-6
          "
        >
          {images.map((image, index) => (
            <div
              key={image.id}
              ref={index === images.length - 1 ? lastImageRef : null}
              className="
                bg-white rounded-xl shadow-lg overflow-hidden
                transform transition-all duration-300 hover:shadow-2xl hover:scale-[1.05]
                cursor-pointer
              "
            >
              <a
                href={image.img_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {/* 使用 aspect-ratio 确保图片容器始终有固定的纵横比，实现对齐 */}
                <div className="relative aspect-square w-full"> 
                  <Image
                    src={image.img_name}
                    alt={`图片 ${image.id}`}
                    fill // 填充父容器
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                    priority={index < 12}
                    // 确保您的 next.config.js 配置了远程图片域名（如果图片是远程的）
                  />
                </div>

                <div className="p-4">
                  <p className="text-sm font-medium text-gray-700 truncate">
                    图片 #{index + 1}
                  </p>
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
      </main>
    </div>
  );
}