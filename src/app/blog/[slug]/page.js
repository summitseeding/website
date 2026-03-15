import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

// Mock data store - in a real app this would be in a CMS or MDX files
import { posts } from "@/data/posts";

// Helper function to get post by slug
const getPost = (slug) => {
  return posts.find(p => p.slug === slug);
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.description || `Read more about ${post.title}`,
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "image": [`https://summitseeding.com${post.image}`],
    "datePublished": new Date(post.date).toISOString(),
    "dateModified": new Date(post.date).toISOString(),
    "author": {
      "@type": "Organization",
      "name": "Summit Seeding"
    },
    "description": post.description
  };

  return (
    <div className="bg-white py-24 sm:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-10">
          <Link href="/blog" className="text-sm font-semibold leading-6 text-primary-600 hover:text-primary-500 flex items-center gap-2 transition-colors">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Blog
          </Link>
        </div>
        <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-5xl mb-6">{post.title}</h1>
        <div className="mt-4 flex items-center text-base text-gray-500 mb-8">
          <span className="flex items-center gap-2">
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Published on {post.date}
          </span>
        </div>

        <div className="relative w-full aspect-[16/9] mb-10 overflow-hidden rounded-xl shadow-lg bg-gray-100">
          <Image
            src={post.image}
            alt={post.imageAlt || post.title}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 768px, 100vw"
            priority
          />
        </div>
        <div
          className="mt-10 space-y-6 text-lg leading-8 text-gray-600 [&>h3]:text-2xl [&>h3]:font-serif [&>h3]:font-bold [&>h3]:text-gray-900 [&>h3]:mt-10 [&>h3]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-2 [&>p]:mb-4"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </div>
  );
}
