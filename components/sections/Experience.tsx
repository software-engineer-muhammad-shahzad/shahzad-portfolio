'use client'

import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { experiences } from '@/data/experience'
import { Briefcase, CheckCircle2, TrendingUp, MapPin, Calendar } from 'lucide-react'

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-14">
          <SectionHeader
            tag="Career"
            title="Work Experience"
            description="A track record of delivering impact at every role — with measurable results."
          />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 via-slate-700 to-transparent hidden sm:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.55 }}
                className="relative sm:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-3.5 top-5 w-5 h-5 rounded-full border-2 border-cyan-500 bg-slate-950 hidden sm:flex items-center justify-center">
                  {exp.current && <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />}
                </div>

                {/* Card */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 hover:border-slate-700 transition-colors">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase className="w-4 h-4 text-cyan-400" />
                        <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                      </div>
                      <div className="text-cyan-400 font-semibold">{exp.company}</div>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
                      {exp.current && (
                        <Badge variant="cyan">Current</Badge>
                      )}
                      <Badge>{exp.type}</Badge>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-5">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.startDate} — {exp.endDate}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Responsibilities */}
                  <div className="mb-5">
                    <h4 className="text-xs uppercase tracking-widest text-slate-500 mb-3">Responsibilities</h4>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                          <CheckCircle2 className="w-3.5 h-3.5 text-slate-600 mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements */}
                  <div className="mb-5">
                    <h4 className="text-xs uppercase tracking-widest text-slate-500 mb-3">Key Achievements</h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                          <TrendingUp className="w-3.5 h-3.5 text-cyan-500 mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.techStack.map((tech) => (
                      <Badge key={tech} variant="default">{tech}</Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
