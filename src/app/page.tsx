import HeroSlider from "@/components/HeroSlider";
import ServiceCard from "@/components/ServiceCard";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Hakkımızda */}
      <section className="py-20 bg-offwhite">
        <div className="container-custom">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
                Zanaatın İnceliği, Metalin Gücü
              </h2>
              <div className="w-16 h-0.5 bg-primary mx-auto mb-6" />
              <p className="text-gray-600 leading-relaxed text-lg">
                Peksan Metal olarak, yıllardır süregelen metal işçiliği geleneğini
                modern tasarım anlayışıyla birleştiriyoruz. Her bir ürünümüz,
                ustalarımızın elinde titizlikle şekillenir — seri üretimin değil,
                zanaatkar ruhunun eseridir. Pirinç kapı kollarından dekoratif metal
                detaylara kadar, mekanlarınıza değer katan parçalar üretiyoruz.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Hizmetlerimiz */}
      <section id="hizmetler" className="py-20 bg-white">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-14">
              <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">
                Hizmetlerimiz
              </h2>
              <div className="w-16 h-0.5 bg-primary mx-auto" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ScrollReveal delay={0}>
              <ServiceCard
                icon={
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                }
                title="Kapı Kolları ve Aksesuarlar"
                description="Pirinç, bakır ve özel alaşımlardan el yapımı kapı kolları. Klasikten moderne, her tarza uygun tasarımlar."
              />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <ServiceCard
                icon={
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                }
                title="Dekoratif Metal Parçalar"
                description="İç mekan ve dış cephe için özel tasarım dekoratif metal detaylar. Ferforje, pirinç aplikler ve duvar aksesuarları."
              />
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <ServiceCard
                icon={
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                  </svg>
                }
                title="Özel Üretim ve Tasarım"
                description="Projenize özel, sipariş üzerine tasarım ve üretim. Mimarlarla iş birliği içinde hayallerinizi metale dönüştürüyoruz."
              />
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <ServiceCard
                icon={
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                }
                title="Restorasyon ve Onarım"
                description="Tarihi ve antik metal eserlerin uzman ellerde restorasyonu. Orijinal dokuyu koruyarak yenileme hizmeti."
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Neden Biz */}
      <section className="py-20 bg-offwhite">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-14">
              <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">
                Neden Peksan Metal?
              </h2>
              <div className="w-16 h-0.5 bg-primary mx-auto" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            <ScrollReveal delay={0}>
              <div className="text-center">
                <div className="text-4xl font-serif text-primary mb-3">25+</div>
                <h3 className="font-serif text-lg text-gray-900 mb-2">Yıllık Deneyim</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Çeyrek asrı aşan tecrübemizle, metal işçiliğinin her alanında
                  güvenilir çözümler sunuyoruz.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="text-center">
                <div className="text-4xl font-serif text-primary mb-3">%100</div>
                <h3 className="font-serif text-lg text-gray-900 mb-2">El İşçiliği</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Her ürünümüz, deneyimli ustalarımızın elinde tek tek
                  şekillendirilir. Seri üretim yapmıyoruz.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="text-center">
                <div className="text-4xl font-serif text-primary mb-3">&infin;</div>
                <h3 className="font-serif text-lg text-gray-900 mb-2">Özel Tasarım</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Sınırsız tasarım imkanıyla, projenize özel çözümler üretiyoruz.
                  Hayal edin, biz yapalım.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container-custom text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
              Projeniz İçin Bizimle İletişime Geçin
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Özel tasarım metal aksesuarlar için fikirlerinizi dinlemek isteriz.
              Size özel bir çözüm üretelim.
            </p>
            <Link
              href="/iletisim"
              className="inline-block px-10 py-4 bg-white text-primary font-medium tracking-wide hover:bg-offwhite transition-colors duration-300"
            >
              İletişime Geçin
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
