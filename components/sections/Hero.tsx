'use client'

import { useRef, useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import { ArrowDown, Mail, Sparkles, Volume2, VolumeX } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons'
import { Button } from '@/components/ui/Button'
import { personal } from '@/data/personal'

const containerVariants: Variants = {
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isMuted, setIsMuted] = useState(true)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleSound = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setIsMuted(video.muted)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 pt-16">
      {/* Background intro video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="/image.png"
      >
        <source src="/shahzad-intro.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-slate-950/75" />

      {/* Sound toggle */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={isMuted ? 'Unmute intro video' : 'Mute intro video'}
        className="absolute top-20 right-4 sm:right-6 z-20 p-2.5 rounded-full border border-slate-700/60 bg-slate-900/70 text-slate-300 backdrop-blur-sm hover:text-white hover:bg-slate-800 transition-colors"
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>

      {/* Animated grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_40%,transparent_100%)] opacity-40" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20 pb-28 sm:py-0">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="flex flex-col items-center"
        >
          {/* Profile photo */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 mx-auto">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 p-[3px]">
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-950">
                  <img src="/image.png" alt={personal.name} className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Status badge */}
          {personal.openToWork && (
            <motion.div variants={itemVariants} className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-medium">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                Available for new opportunities
              </span>
            </motion.div>
          )}

          {/* Name */}
          <motion.h1 variants={itemVariants} className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4 text-balance">
            <span className="text-white">Hi, I&apos;m  </span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {personal.name}
            </span>
          </motion.h1>

          {/* Role */}
          <motion.div variants={itemVariants} className="flex flex-col items-center gap-1 mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span className="text-xl sm:text-2xl font-semibold text-slate-200">{personal.role}</span>
            </div>
            <span className="text-xs sm:text-sm text-slate-500 font-mono text-center px-2 leading-relaxed">{personal.roleSubtitle}</span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-slate-400 text-sm sm:text-base lg:text-lg max-w-xl sm:max-w-2xl lg:max-w-3xl leading-relaxed mb-10"
          >
            {personal.tagline}
          </motion.p>

          {/* Keyword badges */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 mb-10 max-w-3xl">
            {personal.frontendKeywords.map((kw) => (
              <span
                key={kw}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 text-cyan-400 text-xs font-mono"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/70 shrink-0" />
                {kw}
              </span>
            ))}
            {personal.backendKeywords.map((kw) => (
              <span
                key={kw}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue-500/25 bg-blue-500/10 text-blue-400 text-xs font-mono"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400/70 shrink-0" />
                {kw}
              </span>
            ))}
            {personal.projectKeywords.map((kw) => (
              <span
                key={kw}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-violet-500/25 bg-violet-500/10 text-violet-400 text-xs font-mono"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400/70 shrink-0" />
                {kw}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <Button size="lg" onClick={() => scrollTo('projects')}>
              View My Work
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollTo('contact')}>
              Contact Me
            </Button>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants} className="flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          onClick={() => scrollTo('about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  )
}
