"use client";

import { motion } from "framer-motion";
import Image from "next/image";  // 如果有图片，用这个懒加载

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-background-light dark:from-primary/20 dark:to-background-dark min-h-screen">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 to-transparent" />
      
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4"
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass p-8 rounded-2xl max-w-md w-full shadow-xl"  // 玻璃卡片
        >
          <h1 className="text-4xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-foreground bg-clip-text text-transparent">
            Welcome to Guidance
          </h1>
          <p className="text-lg text-muted-foreground mb-6">Your modern platform for seamless experiences.</p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-glass"
          >
            Get Started
          </motion.button>
        </motion.div>
      </motion.section>

      {/* 如果有图片，示例懒加载 */}
      {/* <motion.div className="mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <Image src="/hero.jpg" alt="Hero" width={500} height={300} className="rounded-xl shadow-glass" />
      </motion.div> */}
    </div>
  );
}