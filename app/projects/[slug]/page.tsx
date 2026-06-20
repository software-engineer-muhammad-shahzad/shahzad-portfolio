import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ExternalLink, CheckCircle2, AlertTriangle, Lightbulb, TrendingUp, Play, Building2 } from 'lucide-react'
import { GithubIcon } from '@/components/ui/SocialIcons'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { projects } from '@/data/projects'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.shortDescription,
  }
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) notFound()

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Back */}
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All Projects
          </Link>
        </div>

        {/* Hero section */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge variant="cyan">{project.category}</Badge>
            {project.featured && <Badge variant="blue">Featured</Badge>}
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">{project.title}</h1>
          {project.company && (
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
              <Building2 className="w-4 h-4 shrink-0" />
              <span className="font-medium text-slate-400">{project.company}</span>
              {project.period && <span className="text-slate-600">· {project.period}</span>}
            </div>
          )}
          <p className="text-slate-400 text-xl leading-relaxed mb-6">{project.description}</p>

          <div className="flex flex-wrap gap-3">
            <Button href={project.githubUrl} external variant="outline">
              <GithubIcon className="w-4 h-4" /> GitHub
            </Button>
            <Button href={project.liveUrl} external>
              <ExternalLink className="w-4 h-4" /> {project.adminUrl ? 'User Site' : 'Live Demo'}
            </Button>
            {project.adminUrl && (
              <Button href={project.adminUrl} external variant="outline">
                <ExternalLink className="w-4 h-4" /> Admin Panel
              </Button>
            )}
          </div>
        </div>

        {/* GIF / image preview */}
        {project.imageUrl && !project.imageUrl.startsWith('/images/') && (
          <div className="mb-10 rounded-2xl overflow-hidden border border-slate-700 aspect-video bg-slate-900">
            <img
              src={project.imageUrl}
              alt={`${project.title} preview`}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Dual-site videos (admin + user) */}
        {project.adminVideoUrl && (
          <div className="mb-6 rounded-2xl overflow-hidden border border-violet-500/30 aspect-video bg-slate-900">
            <video src={project.adminVideoUrl} controls autoPlay muted loop playsInline className="w-full h-full object-cover" />
          </div>
        )}
        {project.userVideoUrl && (
          <div className="mb-10 rounded-2xl overflow-hidden border border-cyan-500/30 aspect-video bg-slate-900">
            <video src={project.userVideoUrl} controls autoPlay muted loop playsInline className="w-full h-full object-cover" />
          </div>
        )}

        {/* Video */}
        {project.videoUrl && (
          <div className="mb-10 rounded-2xl overflow-hidden border border-slate-700 aspect-video bg-slate-900">
            {project.videoUrl.startsWith('/') ? (
              <video
                src={project.videoUrl}
                controls
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <iframe
                src={project.videoUrl}
                title={`${project.title} demo`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            )}
          </div>
        )}

        {/* Tech stack */}
        <div className="mb-10 p-5 rounded-xl border border-slate-800 bg-slate-900">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-500 mb-3">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="cyan">{tech}</Badge>
            ))}
          </div>
        </div>

        {/* Features */}
        {project.adminFeatures && project.userFeatures ? (
          <div className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Admin Panel card */}
            <div className="p-5 rounded-xl border border-violet-500/20 bg-violet-500/5">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-violet-400" />
                Admin Panel
              </h2>
              <ul className="space-y-3">
                {project.adminFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                    <span className="text-sm text-slate-300">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* User Site card */}
            <div className="p-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                User Site
              </h2>
              <ul className="space-y-3">
                {project.userFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                    <span className="text-sm text-slate-300">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-5">Key Features</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 p-3.5 rounded-lg bg-slate-900 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-300">{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-10">
          {/* Problem */}
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-yellow-400" />
              <h2 className="text-xl font-bold text-white">Problem Statement</h2>
            </div>
            <p className="text-slate-400 leading-relaxed">{project.detail.problem}</p>
          </div>

          {/* Architecture */}
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900">
            <div className="flex items-center gap-2 mb-4">
              <Play className="w-5 h-5 text-blue-400" />
              <h2 className="text-xl font-bold text-white">Architecture Overview</h2>
            </div>
            <p className="text-slate-400 leading-relaxed">{project.detail.architecture}</p>
          </div>

          {/* Challenges & Solutions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                <h2 className="text-lg font-bold text-white">Challenges</h2>
              </div>
              <ul className="space-y-3">
                {project.detail.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-slate-400">
                    <span className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-2 shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                <h2 className="text-lg font-bold text-white">Solutions</h2>
              </div>
              <ul className="space-y-3">
                {project.detail.solutions.map((s) => (
                  <li key={s} className="flex items-start gap-2 text-sm text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Impact */}
          <div className="p-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              <h2 className="text-xl font-bold text-white">Results & Impact</h2>
            </div>
            <ul className="space-y-3">
              {project.detail.impact.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                  <TrendingUp className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-14 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between gap-4">
          <Button href="/projects" variant="outline">
            <ArrowLeft className="w-4 h-4" /> All Projects
          </Button>
          <div className="flex flex-wrap gap-3">
            <Button href={project.githubUrl} external variant="outline">
              <GithubIcon className="w-4 h-4" /> GitHub
            </Button>
            <Button href={project.liveUrl} external>
              <ExternalLink className="w-4 h-4" /> {project.adminUrl ? 'User Site' : 'Live Demo'}
            </Button>
            {project.adminUrl && (
              <Button href={project.adminUrl} external variant="outline">
                <ExternalLink className="w-4 h-4" /> Admin Panel
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
