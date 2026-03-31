import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/galeri", label: "Galeri" },
  { href: "/blog", label: "Blog" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Hakkımızda */}
          <div className="text-center sm:text-left">
            <h3 className="font-serif text-lg mb-4">Peksan Metal</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Yılların deneyimiyle el işçiliği pirinç ve metal aksesuarlar
              üreten Peksan Metal, her parçada kaliteyi ve özgün tasarımı bir
              araya getirir.
            </p>
          </div>

          {/* Hızlı Bağlantılar */}
          <div className="text-center sm:text-left">
            <h3 className="font-serif text-lg mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim Bilgileri */}
          <div className="text-center sm:text-left">
            <h3 className="font-serif text-lg mb-4">İletişim</h3>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="flex items-start gap-2 justify-center sm:justify-start">
                <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Adres bilgisi eklenecek</span>
              </li>
              <li className="flex items-center gap-2 justify-center sm:justify-start">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+90 (XXX) XXX XX XX</span>
              </li>
              <li className="flex items-center gap-2 justify-center sm:justify-start">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@peksanmetal.com</span>
              </li>
            </ul>
          </div>

          {/* Sosyal Medya */}
          <div className="text-center sm:text-left">
            <h3 className="font-serif text-lg mb-4">Sosyal Medya</h3>
            <div className="flex gap-3 justify-center sm:justify-start">
              {[
                { name: "Instagram", letter: "I" },
                { name: "Facebook", letter: "F" },
                { name: "LinkedIn", letter: "L" },
                { name: "Twitter", letter: "T" },
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center text-gray-300 hover:bg-white hover:text-primary-dark transition-all duration-300 text-xs font-medium"
                >
                  {social.letter}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-4 text-center text-gray-400 text-xs">
          &copy; 2026 Peksan Metal. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
