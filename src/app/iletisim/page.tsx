import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Peksan Metal ile iletişime geçin. Özel metal işçiliği, pirinç kapı kolu ve dekoratif aksesuar projeleri için bizimle konuşun.",
  openGraph: {
    title: "İletişim | Peksan Metal",
    description:
      "Özel metal işçiliği projeleri için bizimle iletişime geçin.",
  },
};

export default function IletisimPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Peksan Metal",
    description:
      "El işçiliğiyle üretilen pirinç kapı kolları, dekoratif metal aksesuarlar ve özel tasarım metal ürünler.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "TR",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="py-20 bg-white">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-14">
              <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-4">
                İletişim
              </h1>
              <div className="w-16 h-0.5 bg-primary mx-auto mb-6" />
              <p className="text-gray-600 max-w-2xl mx-auto">
                Projeleriniz için bizimle iletişime geçin. Size özel çözümler
                üretmek için sabırsızlanıyoruz.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 max-w-5xl mx-auto">
            {/* Form */}
            <ScrollReveal>
              <ContactForm />
            </ScrollReveal>

            {/* Info */}
            <ScrollReveal delay={0.2}>
              <div className="space-y-8">
                <div>
                  <h3 className="font-serif text-lg text-gray-900 mb-3">
                    Adres
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Adres bilgisi eklenecek
                    <br />
                    İstanbul, Türkiye
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-lg text-gray-900 mb-3">
                    Telefon
                  </h3>
                  <p className="text-gray-600 text-sm">
                    +90 (XXX) XXX XX XX
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-lg text-gray-900 mb-3">
                    E-posta
                  </h3>
                  <p className="text-gray-600 text-sm">
                    info@peksanmetal.com
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-lg text-gray-900 mb-3">
                    Çalışma Saatleri
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Pazartesi – Cuma: 09:00 – 18:00
                    <br />
                    Cumartesi: 09:00 – 14:00
                    <br />
                    Pazar: Kapalı
                  </p>
                </div>

                {/* Map Placeholder */}
                <div className="w-full h-64 bg-gray-100 flex items-center justify-center text-gray-400 text-sm border border-gray-200">
                  Google Harita buraya eklenecek
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
