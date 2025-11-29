import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { useSession } from 'next-auth/react';
import styles from "../styles/Showimages.module.css";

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
      if (entries[0].isIntersectionRatio && hasMore) {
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
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">Please log in to view your photos</p>
      </div>
    );
  }

  return (
    // <div className="container mx-auto px-4 py-8">
	<div className={styles.container}>
	<main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* <h1 className="text-2xl font-bold mb-6 text-gray-800">我的图片库</h1> */}
        <h1 className={styles.title}>My gallery</h1>
    <div className="image-grid">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <div
            key={image.id}
            ref={index === images.length - 1 ? lastImageRef : null}
            // className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300"
            className="thumbnail-card"
          >
            <div className="thumbnail-container">
            <a
              href={image.img_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              {/* 固定大小的缩略图容器 */}
              {/* <div className="relative h-48 w-full"> */}

                <Image
                  //src={image.img_url}
				  //src={`/api/image/${image.img_name}`}
				  src={image.img_name}
                  alt={`缩略图 ${image.id}`}
                //   fill
                //   className="object-cover"
                className={styles.thumbnail_image}
                //   sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                width={200}
                height={200}
                  priority={index < 12}
                />

              {/* <div className="p-3"> */}
              <div className={styles.thumbnail_info}>
                {/* <p className="text-sm text-gray-600 truncate">图片 #{index + 1}</p> */}
                <p className={styles.subtitle}>Image #{index + 1}</p>
              </div>
            </a>
            </div>
          </div>
        ))}
      </div>

      {loading && (
        <div className="flex justify-center mt-8">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      )}

      {!hasMore && images.length > 0 && (
        <p className="text-center mt-8 text-gray-500">No more pictures available</p>
      )}
    </div>
	</main>
	</div>
  );
}