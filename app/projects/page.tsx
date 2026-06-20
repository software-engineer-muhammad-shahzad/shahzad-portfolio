import type { Metadata } from 'next'
import Link from 'next/link'
import { ExternalLink, ChevronRight, ArrowLeft } from 'lucide-react'
import { GithubIcon } from '@/components/ui/SocialIcons'
import { Badge } from '@/components/ui/Badge'
import { projects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Full-stack web projects built with React, Next.js, Django, and more.',
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back home
          </Link>
        </div>

        <div className="mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-cyan-400">Portfolio</span>
          <h1 className="text-4xl font-bold text-white mt-2 mb-3">All Projects</h1>
          <p className="text-slate-400 text-lg max-w-xl">
            Production-grade applications with real users, measurable impact, and technical depth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.flatMap((project) => {
            if (project.adminFeatures && project.userFeatures && project.adminUrl) {
              return [
                /* Admin Panel card */
                <article key={`${project.id}-admin`} className="group flex flex-col rounded-2xl border border-violet-500/30 bg-slate-900 overflow-hidden hover:border-violet-500/60 transition-all">
                  <div className="h-1.5 bg-gradient-to-r from-violet-500 to-purple-500" />
                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h2 className="text-lg font-bold text-white group-hover:text-violet-400 transition-colors">
                        {project.title} — Admin Panel
                      </h2>
                      <Badge variant="gray">{project.category}</Badge>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.shortDescription}</p>
                    <ul className="mb-5 space-y-1.5">
                      {project.adminFeatures.slice(0, 3).map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-slate-400">
                          <ChevronRight className="w-3.5 h-3.5 text-violet-400 mt-0.5 shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.map((tech) => (<Badge key={tech}>{tech}</Badge>))}
                    </div>
                    <div className="mt-auto flex items-center gap-3">
                      <Link href={`/projects/${project.slug}`} className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-violet-500/10 text-violet-400 border border-violet-500/20 hover:bg-violet-500/20 transition-colors">
                        Case Study <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-colors" aria-label="GitHub"><GithubIcon className="w-4 h-4" /></a>
                      <a href={project.adminUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-violet-500/30 text-violet-400 hover:text-violet-300 hover:border-violet-400/50 transition-colors" aria-label="Admin Panel" title="Admin Panel"><ExternalLink className="w-4 h-4" /></a>
                    </div>
                  </div>
                </article>,
                /* User Site card */
                <article key={`${project.id}-user`} className="group flex flex-col rounded-2xl border border-slate-700 bg-slate-900 overflow-hidden hover:border-cyan-500/50 transition-all">
                  <div className="h-1.5 bg-gradient-to-r from-cyan-500 to-blue-500" />
                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h2 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {project.title} — User Site
                      </h2>
                      <Badge variant="gray">{project.category}</Badge>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.shortDescription}</p>
                    <ul className="mb-5 space-y-1.5">
                      {project.userFeatures.slice(0, 3).map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-slate-400">
                          <ChevronRight className="w-3.5 h-3.5 text-cyan-500 mt-0.5 shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.map((tech) => (<Badge key={tech}>{tech}</Badge>))}
                    </div>
                    <div className="mt-auto flex items-center gap-3">
                      <Link href={`/projects/${project.slug}`} className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors">
                        Case Study <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-colors" aria-label="GitHub"><GithubIcon className="w-4 h-4" /></a>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-colors" aria-label="User Site" title="User Site"><ExternalLink className="w-4 h-4" /></a>
                    </div>
                  </div>
                </article>,
              ]
            }
            return [
              <article key={project.id} className="group flex flex-col rounded-2xl border border-slate-700 bg-slate-900 overflow-hidden hover:border-slate-600 transition-all">
                <div className="h-1.5 bg-gradient-to-r from-cyan-500 to-blue-500" />
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h2 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{project.title}</h2>
                    <Badge variant="gray">{project.category}</Badge>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.shortDescription}</p>
                  <ul className="mb-5 space-y-1.5">
                    {project.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-slate-400">
                        <ChevronRight className="w-3.5 h-3.5 text-cyan-500 mt-0.5 shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech) => (<Badge key={tech}>{tech}</Badge>))}
                  </div>
                  <div className="mt-auto flex items-center gap-3">
                    <Link href={`/projects/${project.slug}`} className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors">
                      Case Study <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-colors" aria-label="GitHub"><GithubIcon className="w-4 h-4" /></a>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-colors" aria-label="Live demo"><ExternalLink className="w-4 h-4" /></a>
                  </div>
                </div>
              </article>
            ]
          })}
        </div>
      </div>
    </div>
  )
}
