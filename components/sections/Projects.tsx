'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Play, ChevronRight, Building2 } from 'lucide-react'
import { GithubIcon } from '@/components/ui/SocialIcons'
import Link from 'next/link'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { projects, Project } from '@/data/projects'

const categories = ['All', 'Full-Stack', 'Frontend', 'Admin Portal']

type CardType = 'admin' | 'user' | 'standard'
type CardItem = { key: string; type: CardType; project: Project; delay: number }

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? projects
      : activeCategory === 'Admin Portal'
      ? projects.filter((p) => p.isAdminPortal)
      : projects.filter((p) => p.category === activeCategory)

  const adminPortalView = activeCategory === 'Admin Portal'

  const cards: CardItem[] = filtered.flatMap((project, i) => {
    if (project.adminFeatures && project.userFeatures && project.adminUrl) {
      const adminCard: CardItem = { key: `${project.id}-admin`, type: 'admin', project, delay: i * 0.1 }
      if (adminPortalView) return [adminCard]
      return [
        adminCard,
        { key: `${project.id}-user`, type: 'user', project, delay: (i + 0.5) * 0.1 },
      ]
    }
    return [{ key: project.id, type: 'standard', project, delay: i * 0.1 }]
  })

  return (
    <section id="projects" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeader
            tag="Work"
            title="Featured Projects"
            description="Production-grade applications solving real problems with real users."
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? cat === 'Admin Portal'
                      ? 'bg-violet-500 text-white'
                      : 'bg-cyan-500 text-slate-900'
                    : 'border border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {cards.map(({ key, type, project, delay }) => {
              if (type === 'admin') {
                return (
                  <motion.article
                    key={key}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay, duration: 0.5 }}
                    className="group flex flex-col rounded-2xl border border-violet-500/30 bg-slate-800/50 overflow-hidden hover:border-violet-500/60 transition-all hover:shadow-lg hover:shadow-slate-950/50"
                  >
                    <div className="relative aspect-video bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
                      {(project.adminVideoUrl || project.videoUrl)?.startsWith('/') ? (
                        <video src={project.adminVideoUrl ?? project.videoUrl} autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" />
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-purple-600/10" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="flex items-center gap-3 text-slate-600">
                              <Play className="w-8 h-8 fill-slate-700 text-slate-700" />
                              <span className="text-sm">Admin Panel</span>
                            </div>
                          </div>
                        </>
                      )}
                      <div className="absolute top-3 left-3"><Badge variant="gray">Admin Portal</Badge></div>
                      <div className="absolute top-3 right-3"><Badge variant="gray">{project.category}</Badge></div>
                    </div>
                    <div className="flex flex-col flex-1 p-6">
                      <h3 className="text-lg font-bold text-white mb-1 group-hover:text-violet-400 transition-colors">
                        {project.title} &#8212; Admin Panel
                      </h3>
                      {project.company && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                          <Building2 className="w-3 h-3 shrink-0" />
                          <span>{project.company}</span>
                          {project.period && <span className="text-slate-600">· {project.period}</span>}
                        </div>
                      )}
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.shortDescription}</p>
                      <ul className="mb-5 space-y-1.5">
                        {project.adminFeatures!.slice(0, 3).map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs text-slate-400">
                            <ChevronRight className="w-3.5 h-3.5 text-violet-400 mt-0.5 shrink-0" />{feat}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.techStack.slice(0, 5).map((tech) => <Badge key={tech}>{tech}</Badge>)}
                        {project.techStack.length > 5 && <Badge>+{project.techStack.length - 5}</Badge>}
                      </div>
                      <div className="mt-auto flex items-center gap-3 flex-wrap">
                        <Link href={`/projects/${project.slug}`} className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-violet-500/10 text-violet-400 border border-violet-500/20 hover:bg-violet-500/20 transition-colors">
                          Case Study <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-colors" aria-label="GitHub"><GithubIcon className="w-4 h-4" /></a>
                        <a href={project.adminUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-violet-500/30 text-violet-400 hover:text-violet-300 hover:border-violet-400/50 transition-colors" aria-label="Admin Panel" title="Admin Panel"><ExternalLink className="w-4 h-4" /></a>
                      </div>
                    </div>
                  </motion.article>
                )
              }

              if (type === 'user') {
                return (
                  <motion.article
                    key={key}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay, duration: 0.5 }}
                    className="group flex flex-col rounded-2xl border border-slate-700 bg-slate-800/50 overflow-hidden hover:border-cyan-500/50 transition-all hover:shadow-lg hover:shadow-slate-950/50"
                  >
                    <div className="relative aspect-video bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
                      {project.userVideoUrl?.startsWith('/') ? (
                        <video src={project.userVideoUrl} autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" />
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-600/10" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="flex items-center gap-3 text-slate-600">
                              <Play className="w-8 h-8 fill-slate-700 text-slate-700" />
                              <span className="text-sm">User Site</span>
                            </div>
                          </div>
                        </>
                      )}
                      <div className="absolute top-3 right-3"><Badge variant="gray">{project.category}</Badge></div>
                    </div>
                    <div className="flex flex-col flex-1 p-6">
                      <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                        {project.title} &#8212; User Site
                      </h3>
                      {project.company && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                          <Building2 className="w-3 h-3 shrink-0" />
                          <span>{project.company}</span>
                          {project.period && <span className="text-slate-600">· {project.period}</span>}
                        </div>
                      )}
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.shortDescription}</p>
                      <ul className="mb-5 space-y-1.5">
                        {project.userFeatures!.slice(0, 3).map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs text-slate-400">
                            <ChevronRight className="w-3.5 h-3.5 text-cyan-500 mt-0.5 shrink-0" />{feat}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.techStack.slice(0, 5).map((tech) => <Badge key={tech}>{tech}</Badge>)}
                        {project.techStack.length > 5 && <Badge>+{project.techStack.length - 5}</Badge>}
                      </div>
                      <div className="mt-auto flex items-center gap-3 flex-wrap">
                        <Link href={`/projects/${project.slug}`} className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors">
                          Case Study <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-colors" aria-label="GitHub"><GithubIcon className="w-4 h-4" /></a>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-colors" aria-label="User Site" title="User Site"><ExternalLink className="w-4 h-4" /></a>
                      </div>
                    </div>
                  </motion.article>
                )
              }

              const isAdmin = project.isAdminPortal
              return (
                <motion.article
                  key={key}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay, duration: 0.5 }}
                  className={`group flex flex-col rounded-2xl border bg-slate-800/50 overflow-hidden transition-all hover:shadow-lg hover:shadow-slate-950/50 ${isAdmin ? 'border-violet-500/30 hover:border-violet-500/60' : 'border-slate-700 hover:border-slate-600'}`}
                >
                  <div className="relative aspect-video bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
                    {project.videoUrl && project.videoUrl.startsWith('/') ? (
                      <video src={project.videoUrl} autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" />
                    ) : project.imageUrl && !project.imageUrl.startsWith('/images/') ? (
                      <img src={project.imageUrl} alt={project.title} className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <>
                        <div className={`absolute inset-0 bg-gradient-to-br ${isAdmin ? 'from-violet-500/5 to-purple-600/10' : 'from-cyan-500/5 to-blue-600/10'}`} />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="flex items-center gap-3 text-slate-600">
                            <Play className="w-8 h-8 fill-slate-700 text-slate-700" />
                            <span className="text-sm">{isAdmin ? 'Admin Portal' : 'Project Preview'}</span>
                          </div>
                        </div>
                      </>
                    )}
                    {isAdmin && <div className="absolute top-3 left-3"><Badge variant="gray">Admin Portal</Badge></div>}
                    {!isAdmin && project.featured && <div className="absolute top-3 left-3"><Badge variant="cyan">Featured</Badge></div>}
                    <div className="absolute top-3 right-3"><Badge variant="gray">{project.category}</Badge></div>
                  </div>
                  <div className="flex flex-col flex-1 p-6">
                    <h3 className={`text-lg font-bold text-white mb-1 transition-colors ${isAdmin ? 'group-hover:text-violet-400' : 'group-hover:text-cyan-400'}`}>
                      {project.title}
                    </h3>
                    {project.company && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                        <Building2 className="w-3 h-3 shrink-0" />
                        <span>{project.company}</span>
                        {project.period && <span className="text-slate-600">· {project.period}</span>}
                      </div>
                    )}
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.shortDescription}</p>
                    <ul className="mb-5 space-y-1.5">
                      {project.features.slice(0, 3).map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-slate-400">
                          <ChevronRight className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${isAdmin ? 'text-violet-400' : 'text-cyan-500'}`} />{feat}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.slice(0, 5).map((tech) => <Badge key={tech}>{tech}</Badge>)}
                      {project.techStack.length > 5 && <Badge>+{project.techStack.length - 5}</Badge>}
                    </div>
                    <div className="mt-auto flex items-center gap-3 flex-wrap">
                      <Link href={`/projects/${project.slug}`} className={`flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${isAdmin ? 'bg-violet-500/10 text-violet-400 border-violet-500/20 hover:bg-violet-500/20' : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20 hover:bg-cyan-500/20'}`}>
                        Case Study <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-colors" aria-label="GitHub"><GithubIcon className="w-4 h-4" /></a>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`p-2 rounded-lg border transition-colors ${isAdmin ? 'border-violet-500/30 text-violet-400 hover:text-violet-300 hover:border-violet-400/50' : 'border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50'}`} aria-label="Live demo"><ExternalLink className="w-4 h-4" /></a>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 text-center">
          <Button href="https://github.com/shahzaib" variant="outline" external size="lg">
            <GithubIcon className="w-4 h-4" />
            View All on GitHub
          </Button>
        </div>
      </div>
    </section>
  )
}
