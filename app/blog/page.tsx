import type { Metadata } from 'next'
import Link from 'next/link'
import { Clock, Tag, ArrowLeft, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { blogPosts } from '@/data/blogs'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Technical articles on React, Next.js, Django, and full-stack engineering.',
}

const allTags = [...new Set(blogPosts.flatMap((p) => p.tags))]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back home
          </Link>
        </div>

        <div className="mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-cyan-400">Writing</span>
          <h1 className="text-4xl font-bold text-white mt-2 mb-3">Technical Blog</h1>
          <p className="text-slate-400 text-lg max-w-xl">
            Deep dives into React, Next.js, Django, and real-world engineering problems.
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-10">
          {allTags.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-slate-700 text-slate-400 text-xs cursor-pointer hover:border-cyan-500/40 hover:text-cyan-400 transition-colors">
              <Tag className="w-3 h-3" /> {tag}
            </span>
          ))}
        </div>

        {/* Posts */}
        <div className="space-y-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col sm:flex-row gap-6 p-6 rounded-2xl border border-slate-800 bg-slate-900 hover:border-slate-700 transition-all"
            >
              <div className="flex-1">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="cyan">{tag}</Badge>
                  ))}
                  {post.featured && <Badge variant="blue">Featured</Badge>}
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors leading-snug">
                    {post.title}
                  </h2>
                </Link>

                <p className="text-slate-400 text-sm leading-relaxed mb-4">{post.excerpt}</p>

                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readingTime} min read
                  </span>
                </div>
              </div>

              <div className="flex sm:flex-col justify-end sm:justify-center">
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex items-center justify-center w-10 h-10 rounded-xl border border-slate-700 text-slate-500 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
                  aria-label="Read post"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
