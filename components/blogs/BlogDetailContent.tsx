"use client";

import Image from "next/image";
import Link from "next/link";
import { User, Calendar, MessageCircle, Clock, ArrowRight, Quote, Scale } from "lucide-react";
import type { BlogPost } from "@/data";
import { site } from "@/data";

interface Props {
  post: BlogPost;
  recentPosts: BlogPost[];
}

export default function BlogDetailContent({ post, recentPosts }: Props) {
  if (!post.details) return null;

  return (
    <div className="w-full bg-white font-sans ls-section">
      <div className="ls-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12 lg:gap-16">
          
          {/* Left Column: Blog Content */}
          <div>
            {/* Hero Image */}
            <div className="relative w-full h-[300px] sm:h-[450px] rounded-xl overflow-hidden mb-8">
              <Image 
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
              />
              <div className="absolute top-6 left-6">
                <span className="bg-[#c5a059] text-white text-sm font-semibold px-4 py-1.5 rounded">
                  {post.category}
                </span>
              </div>
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-gray-500 text-sm mb-6 font-medium">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>By {post.author || "Admin"}</span>
              </div>
              <span className="text-gray-300">|</span>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              <span className="text-gray-300">|</span>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span>{post.details.commentsCount}</span>
              </div>
              <span className="text-gray-300">|</span>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Title & Underline */}
            <h1 className="text-3xl md:text-4xl lg:text-[42px] font-serif font-bold text-[#0a2f2c] leading-[1.2] mb-6">
              {post.title}
            </h1>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-[2px] bg-[#c5a059]"></div>
              <div className="w-2 h-2 border-[1.5px] border-[#c5a059] rotate-45 shrink-0"></div>
            </div>

            {/* Paragraphs 1 */}
            <div className="space-y-6 text-gray-600 leading-[1.8] text-[15px] mb-10">
              {post.details.paragraphs1.map((p: any, i: number) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Blockquote */}
            <div className="bg-[#fcfaf7] rounded-xl p-8 md:p-10 mb-10 relative">
              <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                <Quote className="w-12 h-12 text-[#c5a059] shrink-0 fill-current opacity-60" />
                <div className="flex-1">
                  <p className="text-xl md:text-2xl font-serif text-[#0a2f2c] italic leading-snug mb-6">
                    "{post.details.quote.text}"
                  </p>
                  <div className="flex justify-end">
                    <span className="bg-[#0a2f2c] text-white text-sm font-semibold px-6 py-2 rounded-lg">
                      {post.details.quote.author}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Paragraphs 2 */}
            <div className="space-y-6 text-gray-600 leading-[1.8] text-[15px]">
              {post.details.paragraphs2.map((p: any, i: number) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-10">
            {/* Recent Posts Widget */}
            <div className="border border-gray-100 rounded-xl p-6 shadow-sm">
              <h3 className="font-serif font-bold text-xl text-[#0a2f2c] mb-6">
                Recent Posts
              </h3>
              <div className="space-y-6 mb-6">
                {recentPosts.slice(0, 3).map((rp: any) => (
                  <div key={rp.id} className="flex gap-4 group">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                      <Image 
                        src={rp.image} 
                        alt={rp.title} 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-[#0a2f2c] text-[15px] leading-tight mb-2 group-hover:text-[#c5a059] transition-colors line-clamp-2">
                        <Link href={`/blogs/${rp.slug}`}>{rp.title}</Link>
                      </h4>
                      <p className="text-gray-500 text-xs">{rp.date}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-right border-t border-gray-100 pt-4">
                <Link 
                  href="/blogs" 
                  className="inline-flex items-center gap-2 text-[#c5a059] text-sm font-semibold hover:text-[#a08044] transition-colors"
                >
                  {site.blogDetail.labels?.viewAllPosts || "View all posts"}{" "}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Need Legal Assistance Card */}
            <div className="relative bg-[#0a2f2c] rounded-xl p-8 overflow-hidden text-center sticky top-8">
              <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
                <Image
                  src={
                    site.blogDetail.assistanceCard?.image ||
                    site.ui.watermarks.justice
                  }
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full border border-dashed border-[#c5a059] flex items-center justify-center mb-6">
                  <Scale className="w-8 h-8 text-[#c5a059]" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4 leading-tight">
                  {site.blogDetail.assistanceCard?.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-8">
                  {site.blogDetail.assistanceCard?.description}
                </p>
                <Link
                  href={site.blogDetail.assistanceCard?.buttonHref || "/contact"}
                  className="inline-flex items-center justify-center gap-2 bg-[#c5a059] hover:bg-white text-[#0a2f2c] font-semibold text-sm px-6 py-3 rounded transition-colors w-full"
                >
                  {site.blogDetail.assistanceCard?.buttonLabel}{" "}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
