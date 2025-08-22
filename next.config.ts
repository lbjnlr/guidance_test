import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // 允许加载指定外部域名的图片
    remotePatterns: [
      {
        protocol: 'https',          // 协议：http 或 https
        hostname: 'tcfd60tu31aa5mky.public.blob.vercel-storage.com',    // 你图片所在的网站域名
        // port: '',                // 一般不用填
        pathname: '/images/**',   // 可限制路径，如只允许 /images/**，可选
      },
    ],
  },
};

export default nextConfig;
