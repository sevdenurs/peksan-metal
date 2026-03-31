"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-primary/5 border border-primary/20 p-8 text-center"
      >
        <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-xl text-gray-900 mb-2">
          Mesajınız Alındı
        </h3>
        <p className="text-gray-600 text-sm">
          En kısa sürede sizinle iletişime geçeceğiz. Teşekkür ederiz.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Ad Soyad
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full px-4 py-3 border border-gray-200 bg-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-sm"
          placeholder="Adınız ve soyadınız"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          E-posta
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full px-4 py-3 border border-gray-200 bg-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-sm"
          placeholder="ornek@email.com"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
          Telefon
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          className="w-full px-4 py-3 border border-gray-200 bg-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-sm"
          placeholder="+90 (5XX) XXX XX XX"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          Mesaj
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full px-4 py-3 border border-gray-200 bg-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-sm resize-none"
          placeholder="Projeniz hakkında bilgi verin..."
        />
      </div>
      <button
        type="submit"
        className="w-full py-3 bg-primary text-white font-medium tracking-wide hover:bg-primary-light transition-colors duration-300"
      >
        Gönder
      </button>
    </form>
  );
}
