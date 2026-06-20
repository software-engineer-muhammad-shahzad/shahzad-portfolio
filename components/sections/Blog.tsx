'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Clock, ArrowRight, Tag } from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { blogPosts } from '@/data/blogs'
import { formatDate } from '@/lib/utils'

export function Blog() {
  const featured = blogPosts.filter((p) => p.featured)
  const rest = blogPosts.filter((p) => !p.featured)

  return (
    <section id="blog" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeader
            tag="Writing"
            title="Technical Blog"
            description="Deep dives into React, Next.js, Django, and engineering best practices."
          />
          <Link
            href="/blog"
            className="flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 font-medium shrink-0 transition-colors"
          >
            All Posts <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured posts (larger) */}
          {featured.slice(0, 2).map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group lg:col-span-1 flex flex-col rounded-2xl border border-slate-700 bg-slate-800/50 overflow-hidden hover:border-slate-600 transition-all"
            >
              {/* Color banner */}
              <div className="h-1.5 bg-gradient-to-r from-cyan-500 to-blue-500" />
              <div className="flex flex-col flex-1 p-6">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {post.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="cyan">{tag}</Badge>
                  ))}
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h3 className="text-base font-bold text-white mb-3 leading-snug group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                </Link>

                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-700">
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readingTime} min read
                    </span>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-cyan-400 hover:text-cyan-300 transition-colors"
                    aria-label="Read post"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}

          {/* Right column — list of rest */}
          <div className="flex flex-col gap-4">
            {rest.concat(featured.slice(2)).slice(0, 3).map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.45 }}
                className="group flex gap-4 p-4 rounded-xl border border-slate-700 bg-slate-800/50 hover:border-slate-600 transition-all"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Tag className="w-3 h-3 text-slate-500 shrink-0" />
                    <span className="text-xs text-slate-500 truncate">{post.tags[0]}</span>
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors leading-snug line-clamp-2 mb-1">
                      {post.title}
                    </h3>
                  </Link>
                  <span className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    {post.readingTime} min
                  </span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="self-center text-slate-600 hover:text-cyan-400 transition-colors shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
