"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, User, Clock, ArrowRight, Quote } from "lucide-react";
import { site } from "@/data";

type NewsPost = (typeof site.newsMedia.posts)[number];

interface Props {
  post: NewsPost;
  relatedPosts: NewsPost[];
}

function ChannelBadge({ post }: { post: NewsPost }) {
  if (post.isJagran) {
    return (
      <div className="bg-white px-3 py-2 shadow-md rounded-md min-w-[86px]">
        <div className="text-center leading-tight">
          <span className="block text-[10px] text-[#e20613] font-bold">☀</span>
          <span className="block text-[12px] font-black text-black tracking-tight">
            दैनिक जागरण
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${post.badgeBg} px-3 py-2 shadow-md rounded-md min-w-[86px] text-white text-center`}
    >
      <span className="block text-[13px] font-black tracking-wide leading-none">
        {post.logoText}
      </span>
      {post.logoSub ? (
        <span className="mt-1 inline-block bg-[#00a8ff] text-[8px] font-semibold tracking-wide px-1.5 py-0.5 rounded-sm leading-none">
          {post.logoSub}
        </span>
      ) : null}
    </div>
  );
}

export default function NewsDetailContent({ post, relatedPosts }: Props) {
  if (!post?.details) return null;

  const labels = site.newsMedia.labels;
  const { details } = post;

  return (
    <div className="w-full bg-[#fcfbf9] font-sans py-14 lg:py-20">
      <div className="ls-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-14 items-start">
          <article className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.03)]">
            <div className="relative w-full h-[260px] sm:h-[400px] rounded-xl overflow-hidden mb-8 bg-gray-100">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-4 left-4 z-10">
                <ChannelBadge post={post} />
              </div>
            </div>

            {post.category ? (
              <span className="inline-block text-[#c59a63] text-[11px] font-bold uppercase tracking-[0.16em] mb-3">
                {post.category}
              </span>
            ) : null}

            <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-serif font-bold text-[#0a2f2c] leading-tight mb-5">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-gray-500 text-sm mb-8">
              <span className="inline-flex items-center gap-2">
                <Calendar size={15} className="text-[#c59a63]" />
                {post.date}
              </span>
              <span className="text-gray-300">|</span>
              <span className="inline-flex items-center gap-2">
                <User size={15} className="text-[#c59a63]" />
                {labels.by} {details.author}
              </span>
              <span className="text-gray-300">|</span>
              <span className="inline-flex items-center gap-2">
                <Clock size={15} className="text-[#c59a63]" />
                {details.readTime}
              </span>
            </div>

            <p className="text-gray-600 text-[15px] leading-[1.85] mb-8">
              {details.intro}
            </p>

            <div className="space-y-5 text-gray-600 text-[15px] leading-[1.85] mb-10">
              {details.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="bg-[#fcfaf7] rounded-xl p-6 sm:p-8 mb-10">
              <Quote className="w-10 h-10 text-[#c59a63] mb-4 opacity-70" />
              <p className="text-xl font-serif italic text-[#0a2f2c] leading-snug mb-5">
                “{details.quote.text}”
              </p>
              <span className="inline-block bg-[#0a2f2c] text-white text-xs font-semibold px-4 py-2 rounded-md">
                {details.quote.author}
              </span>
            </div>

            <h2 className="text-xl font-serif font-bold text-[#0a2f2c] mb-4">
              Key Takeaways
            </h2>
            <ul className="space-y-3">
              {details.highlights.map((item, index) => (
                <li key={index} className="flex gap-3 text-[15px] text-gray-600 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#c59a63] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <aside className="lg:sticky lg:top-28 space-y-6">
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
              <h3 className="text-xl font-serif font-bold text-[#0a2f2c] mb-5">
                {labels.relatedCoverage}
              </h3>
              <div className="space-y-5">
                {relatedPosts
                  .filter((item) => item.slug !== post.slug)
                  .slice(0, 4)
                  .map((item) => (
                    <Link
                      key={item.id}
                      href={`/news/${item.slug}`}
                      className="flex gap-3.5 group"
                    >
                      <div className="relative w-[72px] h-[72px] shrink-0 rounded-lg overflow-hidden bg-gray-100">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-[13px] font-bold text-[#111111] leading-snug mb-1.5 group-hover:text-[#c59a63] transition-colors line-clamp-2">
                          {item.title}
                        </h4>
                        <span className="text-[11px] text-gray-400">{item.date}</span>
                      </div>
                    </Link>
                  ))}
              </div>
              <Link
                href="/news"
                className="inline-flex items-center gap-2 mt-6 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0a2f2c] hover:text-[#c59a63] transition-colors"
              >
                {labels.viewAllNews}
                <ArrowRight size={14} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
