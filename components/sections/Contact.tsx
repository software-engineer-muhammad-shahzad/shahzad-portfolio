'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, CheckCircle, MapPin, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '@/components/ui/SocialIcons'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Button } from '@/components/ui/Button'
import { personal } from '@/data/personal'

const socialLinks = [
  { label: 'GitHub', href: personal.github, icon: GithubIcon, username: '@shahzaib' },
  { label: 'LinkedIn', href: personal.linkedin, icon: LinkedinIcon, username: 'in/shahzaib' },
  { label: 'WhatsApp', href: personal.whatsapp, icon: WhatsAppIcon, username: '+92-340-9299949' },
  { label: 'Email', href: `mailto:${personal.email}`, icon: Mail, username: personal.email },
]

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    const mailto = `mailto:${personal.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  const inputCls =
    'w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-colors'

  return (
    <section id="contact" className="py-24 bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-14 text-center">
          <SectionHeader
            tag="Get In Touch"
            title="Let&apos;s Work Together"
            description="Have a project in mind or want to discuss an opportunity? I'd love to hear from you."
            centered
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-2"
          >
            <div className="space-y-8">
              <div>
                <h3 className="text-white font-semibold mb-2">Let&apos;s build something great</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Whether you need a full-stack web app, a high-performance API, or want to discuss technical architecture — I&apos;m open to conversations.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{personal.location}</span>
                </div>
                <a
                  href={`tel:${personal.phone}`}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{personal.phone}</span>
                </a>
                <a
                  href={`tel:${personal.phone2}`}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{personal.phone2}</span>
                </a>
              </div>

              <div className="space-y-3">
                {socialLinks.map(({ label, href, icon: Icon, username }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-cyan-500/10 transition-colors">
                      <Icon className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">{label}</div>
                      <div className="text-sm text-slate-300 group-hover:text-white transition-colors">{username}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs text-slate-400 mb-1.5">Name *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs text-slate-400 mb-1.5">Email *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs text-slate-400 mb-1.5">Subject *</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs text-slate-400 mb-1.5">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  className={`${inputCls} resize-none`}
                />
              </div>

              {sent && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
                  <CheckCircle className="w-4 h-4" />
                  Your email client opened — just hit Send!
                </div>
              )}

              <Button type="submit" size="lg" className="w-full">
                <Send className="w-4 h-4" /> Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
