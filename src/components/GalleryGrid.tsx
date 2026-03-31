"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  src: string;
}

const categories = ["Tümü", "Kapı Sürgüleri", "Kapı Kolları", "Kilit & Tokmak", "Koleksiyon"];

const galleryItems: GalleryItem[] = [
  { id: 1,  title: "Antik Pirinç Sürgü",           category: "Kapı Sürgüleri", src: "/images/PHOTO-2023-12-27-22-24-48.jpg" },
  { id: 2,  title: "Antik Pirinç Sürgü",           category: "Kapı Sürgüleri", src: "/images/PHOTO-2023-12-27-22-24-49.jpg" },
  { id: 3,  title: "Dekoratif Sürgü Detay",        category: "Kapı Sürgüleri", src: "/images/PHOTO-2023-12-27-22-24-50.jpg" },
  { id: 4,  title: "Oval Madalyon Sürgü",          category: "Kapı Sürgüleri", src: "/images/PHOTO-2023-12-27-22-24-52.jpg" },
  { id: 5,  title: "Çiçek Motifli Sürgü",          category: "Kapı Sürgüleri", src: "/images/PHOTO-2023-12-27-22-24-58.jpg" },
  { id: 6,  title: "Çiçek Motifli Sürgü",          category: "Kapı Sürgüleri", src: "/images/PHOTO-2023-12-27-22-25-08.jpg" },
  { id: 7,  title: "T Tipi Antik Sürgü",           category: "Kapı Sürgüleri", src: "/images/PHOTO-2023-12-27-22-25-12.jpg" },
  { id: 8,  title: "T Tipi Sürgü Ön Görünüm",     category: "Kapı Sürgüleri", src: "/images/PHOTO-2023-12-27-22-25-17.jpg" },
  { id: 9,  title: "T Tipi Sürgü Yan Görünüm",    category: "Kapı Sürgüleri", src: "/images/PHOTO-2023-12-27-22-25-31.jpg" },
  { id: 10, title: "Parlak Pirinç Sürgü",          category: "Kapı Sürgüleri", src: "/images/PHOTO-2023-12-27-22-25-32.jpg" },
  { id: 11, title: "Parlak Pirinç Sürgü",          category: "Kapı Sürgüleri", src: "/images/PHOTO-2023-12-27-22-25-34.jpg" },
  { id: 12, title: "Pirinç Sürgü Serisi",          category: "Koleksiyon",     src: "/images/PHOTO-2023-12-27-22-25-35.jpg" },
  { id: 13, title: "Pirinç Sürgü Serisi",          category: "Koleksiyon",     src: "/images/PHOTO-2023-12-27-22-25-36.jpg" },
  { id: 14, title: "Karışık Sürgü Koleksiyonu",    category: "Koleksiyon",     src: "/images/PHOTO-2023-12-27-22-25-39.jpg" },
  { id: 15, title: "Karışık Sürgü Koleksiyonu",    category: "Koleksiyon",     src: "/images/PHOTO-2023-12-27-22-25-40.jpg" },
  { id: 16, title: "Antik Sürgü Serisi",           category: "Koleksiyon",     src: "/images/PHOTO-2023-12-27-22-25-42.jpg" },
  { id: 17, title: "Tam Sürgü Koleksiyonu",        category: "Koleksiyon",     src: "/images/PHOTO-2023-12-27-22-25-44.jpg" },
  { id: 18, title: "Kapı Aksesuarları Sergi",      category: "Koleksiyon",     src: "/images/PHOTO-2023-12-27-22-25-45.jpg" },
  { id: 19, title: "Kapı Aksesuarları Sergi",      category: "Koleksiyon",     src: "/images/PHOTO-2023-12-27-22-25-45_1.jpg" },
  { id: 20, title: "Aslan Başı Tokmak",            category: "Kilit & Tokmak", src: "/images/PHOTO-2023-12-27-22-25-46.jpg" },
  { id: 21, title: "Örgülü Pirinç Kapı Kolu",     category: "Kapı Kolları",   src: "/images/PHOTO-2023-12-27-22-25-47.jpg" },
  { id: 22, title: "Demir Kilit & Anahtar",        category: "Kilit & Tokmak", src: "/images/PHOTO-2023-12-27-22-25-47_1.jpg" },
  { id: 23, title: "Rokoko Pirinç Kapı Topu",     category: "Kapı Kolları",   src: "/images/PHOTO-2023-12-27-22-25-48.jpg" },
  { id: 24, title: "Halka Tokmak",                 category: "Kilit & Tokmak", src: "/images/PHOTO-2023-12-27-22-25-48_1.jpg" },
  { id: 25, title: "Büyük Pirinç Kilit",           category: "Kilit & Tokmak", src: "/images/PHOTO-2023-12-27-22-25-49.jpg" },
  { id: 26, title: "Pencere Kolu Koleksiyonu",     category: "Kapı Kolları",   src: "/images/PHOTO-2023-12-27-22-25-49_1.jpg" },
  { id: 27, title: "Büyük Demir Kilit",            category: "Kilit & Tokmak", src: "/images/PHOTO-2023-12-27-22-25-50.jpg" },
  { id: 28, title: "Kapı Kolu Detay",              category: "Kapı Kolları",   src: "/images/PHOTO-2023-12-27-22-25-50_1.jpg" },
  { id: 29, title: "Kapı Kolu Detay",              category: "Kapı Kolları",   src: "/images/PHOTO-2023-12-27-22-25-51.jpg" },
  { id: 30, title: "Kapı Kolu Detay",              category: "Kapı Kolları",   src: "/images/PHOTO-2023-12-27-22-25-51_1.jpg" },
];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState("Tümü");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    activeCategory === "Tümü"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 text-sm font-medium tracking-wide transition-all duration-300 ${
              activeCategory === cat
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={() => setLightbox(item)}
              className="relative aspect-4/3 overflow-hidden cursor-pointer group"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end">
                <div className="p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white font-serif text-lg">{item.title}</p>
                  <p className="text-white/70 text-sm">{item.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <div className="relative w-full" style={{ maxHeight: "80vh" }}>
                <Image
                  src={lightbox.src}
                  alt={lightbox.title}
                  width={1200}
                  height={800}
                  className="object-contain w-full h-full"
                  style={{ maxHeight: "80vh" }}
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-black/60 to-transparent">
                <p className="text-white font-serif text-2xl">{lightbox.title}</p>
                <p className="text-white/70">{lightbox.category}</p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-white/70 hover:text-white"
                aria-label="Kapat"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
