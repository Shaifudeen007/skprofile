import { motion } from 'framer-motion';
import { whyConsiderPoints } from '../../data/investors';

export function InvestorWhy() {
  return (
    <section id="why-beautyverse" className="py-24 lg:py-32 bg-background border-t border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono font-medium tracking-widest uppercase mb-5 rounded-sm">
            Why Consider Beautyverse?
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground leading-tight">
            Built on an Existing Business. Designed for Expansion.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyConsiderPoints.map((point, idx) => (
            <motion.div
              key={point.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className={`rounded-2xl bg-card border border-border hover:border-primary/50 transition-all p-7 ${
                idx === whyConsiderPoints.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <span className="inline-block font-mono text-xs tracking-widest text-primary mb-3">
                {point.number}
              </span>
              <h3 className="text-xl md:text-2xl font-serif font-medium text-foreground mb-2">
                {point.title}
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed max-w-2xl">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
