"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { formatDate } from "@/lib/blog-data";

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  gradient: string;
}

export default function BlogCard({
  slug,
  title,
  excerpt,
  date,
  gradient,
}: BlogCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="bg-white shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100 overflow-hidden group"
    >
      <Link href={`/blog/${slug}`}>
        <div className={`aspect-[16/9] bg-gradient-to-br ${gradient} relative overflow-hidden`}>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
        </div>
        <div className="p-6">
          <time className="text-xs text-gray-400 uppercase tracking-wider">
            {formatDate(date)}
          </time>
          <h3 className="font-serif text-xl text-gray-900 mt-2 mb-3 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            {excerpt}
          </p>
          <span className="text-primary text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
            Devamını Oku
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
