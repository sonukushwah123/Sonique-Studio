import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, lead, align = 'left' }) {
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  return (
    <div className={`flex flex-col gap-5 ${alignCls}`}>
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-3 text-fluid-eyebrow text-gold-200"
        >
          <span className="h-px w-10 bg-gold-200/60" />
          {eyebrow}
        </motion.div>
      )}
      {title && (
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          className="h-display text-fluid-h2 max-w-3xl"
          dangerouslySetInnerHTML={{ __html: title }}
        />
      )}
      {lead && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="max-w-2xl text-base leading-relaxed text-ivory/70 sm:text-lg"
        >
          {lead}
        </motion.p>
      )}
    </div>
  )
}
