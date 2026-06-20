import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Calendar, Tag } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { blogPosts } from '@/data/blogs'
import { formatDate } from '@/lib/utils'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      tags: post.tags,
    },
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const related = blogPosts.filter((p) => p.slug !== post.slug && p.tags.some((t) => post.tags.includes(t))).slice(0, 2)

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Back */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All Posts
          </Link>
        </div>

        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="cyan">
                <Tag className="w-3 h-3 mr-1" />{tag}
              </Badge>
            ))}
          </div>
          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">{post.title}</h1>
          <p className="text-slate-400 text-xl leading-relaxed mb-6">{post.excerpt}</p>
          <div className="flex items-center gap-5 text-sm text-slate-500 pb-6 border-b border-slate-800">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {post.readingTime} min read
            </span>
          </div>
        </header>

        {/* Content */}
        <article
          className="prose-portfolio"
          dangerouslySetInnerHTML={{ __html: renderContent(post.content) }}
        />

        {/* Related posts */}
        {related.length > 0 && (
          <div className="mt-16 pt-8 border-t border-slate-800">
            <h3 className="text-lg font-bold text-white mb-5">Related Posts</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blog/${rel.slug}`}
                  className="group p-4 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-900 transition-all"
                >
                  <div className="flex flex-wrap gap-1 mb-2">
                    {rel.tags.slice(0, 2).map((t) => (
                      <Badge key={t} variant="default" className="text-xs">{t}</Badge>
                    ))}
                  </div>
                  <h4 className="text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors leading-snug mb-1">
                    {rel.title}
                  </h4>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {rel.readingTime} min
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function renderContent(markdown: string): string {
  return markdown
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/```[\w]*\n([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/^\| (.+) \|$/gm, (match) => {
      const cells = match.slice(1, -1).split(' | ')
      const isHeader = false
      return `<tr>${cells.map((c) => `<td>${c.trim()}</td>`).join('')}</tr>`
    })
    .replace(/(<tr>.*<\/tr>\n)+/gs, (match) => `<table>${match}</table>`)
    .replace(/^---$/gm, '<hr>')
    .replace(/^\- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`)
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    .replace(/^(?!<[h|u|o|l|p|t|c|b|i|s]|---)(.+)$/gm, '<p>$1</p>')
    .replace(/<p><\/p>/g, '')
    .trim()
}
