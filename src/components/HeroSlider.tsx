"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { img } from "framer-motion/client";

const slides = [
  {
    img: "/hero1.png",
    headline: "Pirinçte Ustalık, Detayda Mükemmellik",
    subtitle:
      "El işçiliğiyle üretilen özel kapı kolları ve dekoratif metal aksesuarlar.",
    cta: "Galeriyi İnceleyin",
    ctaLink: "/galeri",
    bgColor: "bg-gradient-to-br from-stone-700 via-stone-600 to-stone-800",
  },
  {
    img: "/hero2.png",
    headline: "Her Parçada Bir Hikaye",
    subtitle:
      "Mekanlarınıza karakter katan, zamana meydan okuyan metal işçiliği.",
    cta: "Hizmetlerimiz",
    ctaLink: "/#hizmetler",
    bgColor: "bg-gradient-to-br from-amber-900 via-amber-800 to-stone-900",
  },
  {
    img: "/hero3.png",
    headline: "Sipariş Üzerine Özel Üretim",
    subtitle:
      "Hayalinizdeki tasarımı, ustalarımızın ellerinde gerçeğe dönüştürüyoruz.",
    cta: "İletişime Geçin",
    ctaLink: "/iletisim",
    bgColor: "bg-gradient-to-br from-stone-800 via-stone-700 to-amber-900",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative w-full h-[80vh] overflow-hidden bg-stone-900">
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className={`absolute inset-0 ${slides[current].bgColor}`}
        >
          {/* Background image */}
          {slides[current].img && (
            <Image
              src={slides[current].img}
              alt=""
              fill
              className="object-cover"
              priority={current === 0}
            />
          )}

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/80 via-primary/50 to-primary-dark/80" />

          {/* Content */}
          <div className="relative h-full flex items-center justify-center text-center px-4">
            <div className="max-w-3xl">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight"
              >
                {slides[current].headline}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto"
              >
                {slides[current].subtitle}
              </motion.p>
              <motion.a
                href={slides[current].ctaLink}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="inline-block px-8 py-3 border-2 border-white text-white font-medium tracking-wide hover:bg-white hover:text-primary-dark transition-all duration-300"
              >
                {slides[current].cta}
              </motion.a>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white transition-colors"
        aria-label="Önceki slayt"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white transition-colors"
        aria-label="Sonraki slayt"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === current ? "bg-white scale-110" : "bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Slayt ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
