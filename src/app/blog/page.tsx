import type { Metadata } from "next";
import { blogPosts } from "@/lib/blog-data";
import BlogCard from "@/components/BlogCard";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Metal işçiliği, pirinç aksesuar üretimi ve zanaat hakkında uzman yazılar. Peksan Metal blog.",
  openGraph: {
    title: "Blog | Peksan Metal",
    description:
      "Metal işçiliği ve pirinç aksesuar üretimi hakkında uzman yazılar.",
  },
};

export default function BlogPage() {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-14">
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-4">
              Blog
            </h1>
            <div className="w-16 h-0.5 bg-primary mx-auto mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto">
              Metal işçiliğinin incelikleri, malzeme bilgisi ve zanaat
              dünyasından yazılar.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <ScrollReveal key={post.slug} delay={i * 0.1}>
              <BlogCard
                slug={post.slug}
                title={post.title}
                excerpt={post.excerpt}
                date={post.date}
                gradient={post.gradient}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
