"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const IMAGES = [
  { src: "/images/hero-scooter-brest.png", span: "lg:col-span-2 lg:row-span-2" },
  { src: "/images/hero-scooter-brest.png", span: "" },
  { src: "/images/hero-scooter-brest.png", span: "" },
  { src: "/images/hero-scooter-brest.png", span: "lg:col-span-2" },
];

export function Gallery() {
  return (
    <section className="bg-zyro-black px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-2xl"
        >
          <p className="mb-3 font-sans text-sm uppercase tracking-[0.3em] text-zyro-yellow">
            Galerie
          </p>
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
            Brest vu depuis la selle.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative aspect-square overflow-hidden rounded-2xl ${img.span}`}
            >
              <Image
                src={img.src}
                alt="ZYRO à Brest"
                fill
                className="object-cover transition-transform duration-700 hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
