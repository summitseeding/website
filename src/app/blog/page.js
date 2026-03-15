import Link from "next/link";
import Image from "next/image";

import { posts } from "@/data/posts";

export const metadata = {
    title: "Lawn Care & Land Restoration Tips",
    description: "Read our latest articles on hydroseeding, soil health, and land management.",
};

export default function BlogPage() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">Latest Updates</h1>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Expert advice and industry news from the Summit Seeding team.
                    </p>
                </div>
                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {posts.map((post) => (
                        <article key={post.id} className="flex flex-col items-start group hover:translate-y-[-4px] transition-transform duration-300">
                            <Link href={`/blog/${post.slug}`} className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl bg-gray-100 shadow-sm group-hover:shadow-md transition-shadow block">
                                <Image
                                    src={post.image}
                                    alt={post.imageAlt || post.title}
                                    fill
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(min-width: 1024px) 33vw, 100vw"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                            </Link>
                            <div className="max-w-xl">
                                <div className="mt-8 flex items-center gap-x-4 text-xs">
                                    <time dateTime={post.date} className="text-gray-500 flex items-center gap-1">
                                        <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        {post.date}
                                    </time>
                                    <span className="relative z-10 rounded-full bg-primary-50 px-3 py-1.5 font-medium text-primary-700 hover:bg-primary-100 transition-colors">{post.category}</span>
                                </div>
                                <div className="group relative">
                                    <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-primary-700 transition-colors">
                                        <Link href={`/blog/${post.slug}`}>
                                            <span className="absolute inset-0" />
                                            {post.title}
                                        </Link>
                                    </h3>
                                    <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{post.description}</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
