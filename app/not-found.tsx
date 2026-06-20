import Link from 'next/link'
import { ArrowLeft, FileQuestion } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="text-center">
        <FileQuestion className="w-16 h-16 text-slate-700 mx-auto mb-4" />
        <div className="text-7xl font-bold text-slate-800 mb-4 font-mono">404</div>
        <h1 className="text-2xl font-bold text-white mb-2">Page not found</h1>
        <p className="text-slate-400 mb-8">This page doesn&apos;t exist or was moved.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-500 text-slate-900 font-medium hover:bg-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back Home
        </Link>
      </div>
    </div>
  )
}
