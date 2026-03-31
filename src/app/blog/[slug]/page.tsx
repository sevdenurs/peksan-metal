import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts, getBlogPost, formatDate } from "@/lib/blog-data";
import ScrollReveal from "@/components/ScrollReveal";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Peksan Metal`,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Peksan Metal",
    },
    description: post.excerpt,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className={`w-full h-[40vh] bg-gradient-to-br ${post.gradient} relative`}>
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative h-full flex items-end">
          <div className="container-custom pb-10">
            <ScrollReveal>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-white/70 hover:text-white text-sm mb-4 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Blog
              </Link>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white max-w-3xl">
                {post.title}
              </h1>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Content */}
      <article className="py-16 bg-white">
        <div className="container-custom max-w-3xl">
          <ScrollReveal>
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-10 pb-6 border-b border-gray-100">
              <span>{post.author}</span>
              <span>&middot;</span>
              <time>{formatDate(post.date)}</time>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="max-w-none">
              {post.content.split("\n\n").map((paragraph, i) => (
                <p key={i} className="text-gray-700 leading-relaxed mb-6 text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </ScrollReveal>

          {/* Back to blog */}
          <ScrollReveal>
            <div className="mt-14 pt-8 border-t border-gray-100">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-medium transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Tüm Yazılar
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </article>
    </>
  );
}
