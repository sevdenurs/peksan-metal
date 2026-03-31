import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Peksan Metal ürün galerisi — el işçiliği pirinç kapı kolları, dekoratif metal aksesuarlar ve özel projelerimizi inceleyin.",
  openGraph: {
    title: "Galeri | Peksan Metal",
    description:
      "El işçiliği pirinç kapı kolları, dekoratif metal aksesuarlar ve özel projeler.",
  },
};

export default function GaleriPage() {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-14">
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-4">
              Galeri
            </h1>
            <div className="w-16 h-0.5 bg-primary mx-auto mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto">
              El işçiliğiyle ürettiğimiz pirinç kapı kolları, dekoratif metal
              parçalar ve özel projelerimizden bir seçki.
            </p>
          </div>
        </ScrollReveal>

        <GalleryGrid />
      </div>
    </section>
  );
}
