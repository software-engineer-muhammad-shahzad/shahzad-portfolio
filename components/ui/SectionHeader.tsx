'use client'

import { motion } from 'framer-motion'

interface SectionHeaderProps {
  tag: string
  title: string
  description?: string
  centered?: boolean
}

export function SectionHeader({ tag, title, description, centered = false }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={centered ? 'text-center' : ''}
    >
      <span className="inline-block text-xs font-semibold tracking-widest uppercase text-cyan-400 mb-3">
        {tag}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{title}</h2>
      {description && (
        <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  )
}
