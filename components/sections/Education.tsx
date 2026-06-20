'use client'

import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { education } from '@/data/education'

export function Education() {
  return (
    <section id="education" className="py-16 bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <SectionHeader
            tag="Education"
            title="Academic Background"
            description="The formal foundation behind the hands-on work."
          />
        </div>

        <div className="space-y-4">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 rounded-2xl border border-slate-800 bg-slate-950 hover:border-slate-700 transition-colors"
            >
              <div className="shrink-0 w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-cyan-400" />
              </div>

              <div className="flex-1">
                <div className="text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-0.5">
                  {edu.degree}
                </div>
                <h3 className="text-lg font-bold text-white">{edu.field}</h3>
                <div className="text-slate-400 font-medium">{edu.institution}</div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-500 shrink-0">
                <MapPin className="w-3.5 h-3.5" />
                {edu.location}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
