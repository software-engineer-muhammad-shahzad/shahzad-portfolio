'use client'

import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { personal } from '@/data/personal'
import { techStack } from '@/data/skills'
import { Brain, Rocket, Code2, Users } from 'lucide-react'

const mindsetItems = [
  {
    icon: Brain,
    title: 'Continuous Learning',
    desc: 'I actively follow the latest in web development — testing new patterns before recommending them.',
  },
  {
    icon: Code2,
    title: 'Clean Code First',
    desc: 'Readable, maintainable code over clever code. Future maintainability is part of the spec.',
  },
  {
    icon: Rocket,
    title: 'Performance Obsessed',
    desc: 'Every millisecond counts. I profile, measure, and optimize before shipping.',
  },
  {
    icon: Users,
    title: 'User-Centered',
    desc: 'Technical decisions are meaningless without user impact. I build for real humans.',
  },
]

export function Intro() {
  return (
    <section id="about" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            tag="Introduction"
            title="Who I Am"
            description="A Frontend Engineer with full-stack depth — I care about pixel-perfect UIs, clean architecture, and shipping things that actually work in production."
          />

          <div className="mt-8 space-y-4">
            {personal.bio.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="text-slate-400 leading-relaxed"
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Mindset grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mindsetItems.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                className="p-4 rounded-xl border border-slate-700 bg-slate-800/50 hover:border-cyan-500/30 transition-colors"
              >
                <Icon className="w-5 h-5 text-cyan-400 mb-2" />
                <h4 className="text-white font-semibold text-sm mb-1">{title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Tech stack pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-10"
          >
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-3">Tech I work with daily</p>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <Badge key={tech} variant="cyan">{tech}</Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
