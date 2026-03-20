"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-center">

      <img
        src="/hero.png"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />

      <div className="absolute inset-0 bg-black/60" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10"
      >
        <h1 className="text-6xl font-bold">$CWAT</h1>

        <p className="mt-4 text-gray-300">
          The cutest creature on Solana
        </p>

        <div className="mt-6 flex gap-4 justify-center">
          <button className="px-6 py-3 bg-white text-black rounded-xl">
            Buy Now
          </button>
          <button className="px-6 py-3 border border-white/30 rounded-xl">
            Join Community
          </button>
        </div>
      </motion.div>

      <motion.img
        src="/cwat.png"
        className="absolute bottom-10 w-32"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
      />
    </section>
  );
}