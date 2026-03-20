"use client";

import { motion } from "framer-motion";

export default function SceneSection() {
  return (
    <section className="relative h-[600px]">

      <img
        src="/forest.png"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      <div className="absolute inset-0 flex items-center justify-center">

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur p-10 rounded-2xl border border-white/20 text-center"
        >
          <h2 className="text-2xl font-bold">
            A Magical World
          </h2>

          <p className="mt-4 text-gray-300">
            CWAT lives between fantasy and reality.
          </p>
        </motion.div>

      </div>
    </section>
  );
}