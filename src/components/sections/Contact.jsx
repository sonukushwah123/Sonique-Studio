import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'

const Field = ({ label, ...props }) => (
  <label className="group relative block">
    <span className="pointer-events-none absolute left-4 top-3 z-10 text-[10px] uppercase tracking-[0.3em] text-ivory/50">{label}</span>
    <input
      {...props}
      className="peer w-full rounded-2xl border border-white/10 bg-white/5 px-4 pb-3 pt-8 text-base text-ivory placeholder-ivory/30 outline-none transition focus:border-gold-200/80 focus:bg-white/10 focus:shadow-[0_0_30px_-8px_rgba(217,178,90,0.6)]"
    />
  </label>
)

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1400))
    setLoading(false)
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contact" className="relative overflow-hidden py-32 sm:py-40">
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Begin Your Film"
            title="Let’s direct your<br/> <em class='gold-text not-italic'>love story</em>."
            lead="Tell us your date, your city and the feeling you want bottled. We respond within one working day with a curated proposal."
          />

          <div className="mt-10 flex flex-col gap-4 text-sm text-ivory/80">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full glass"><Mail size={14} /></span>
              hello@soniquestudio.com
            </div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full glass"><Phone size={14} /></span>
              +91 98xxxxxx12
            </div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full glass"><MapPin size={14} /></span>
              Mumbai · Available worldwide
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3">
            {[Instagram, Youtube, Mail].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ y: -4, scale: 1.08 }}
                data-cursor="Follow"
                className="grid h-12 w-12 place-items-center rounded-full glass-strong text-ivory shadow-gold-soft transition hover:text-gold-200"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>

        <form onSubmit={onSubmit} className="glass-strong gold-border-glow relative rounded-[28px] p-6 sm:p-10 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="name"  label="Your Name"  type="text"   placeholder="Aanya Kapoor"   required />
            <Field name="email" label="Email"      type="email"  placeholder="you@studio.com" required />
            <Field name="date"  label="Wedding Date" type="text" placeholder="Nov 2026"       />
            <Field name="city"  label="Location"   type="text"   placeholder="Udaipur"        />
          </div>
          <label className="mt-4 block">
            <span className="mb-1 block text-[10px] uppercase tracking-[0.3em] text-ivory/50">Tell us your story</span>
            <textarea
              rows="5"
              placeholder="We met under monsoon skies in Mumbai…"
              className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 p-4 text-base text-ivory placeholder-ivory/30 outline-none transition focus:border-gold-200/80 focus:bg-white/10 focus:shadow-[0_0_30px_-8px_rgba(217,178,90,0.6)]"
            />
          </label>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="text-[10px] uppercase tracking-[0.3em] text-ivory/50">
              Replies within 24h · Limited slots / 2026
            </div>
            <motion.button
              data-cursor="Send"
              type="submit"
              disabled={loading || sent}
              whileTap={{ scale: 0.96 }}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gold-grad px-8 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-ink shadow-gold transition disabled:opacity-70"
            >
              <span className="relative z-10 flex items-center gap-3">
                {sent ? 'Sent · Thank you' : loading ? 'Sending…' : (<>Send Inquiry <Send size={14} /></>)}
              </span>
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </motion.button>
          </div>
        </form>
      </div>
    </section>
  )
}
