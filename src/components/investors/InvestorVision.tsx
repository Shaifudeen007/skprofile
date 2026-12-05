import { motion } from 'framer-motion';
import { Globe2, Plane, MapPin } from 'lucide-react';
import { visionPillars } from '../../data/investors';

export function InvestorVision() {
  return (
    <section
      id="global-vision"
      className="py-24 lg:py-32 bg-card/50 border-t border-border relative overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
          {/* Left: Heading & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono font-medium tracking-widest uppercase mb-5 rounded-sm">
              Growth &amp; International Vision
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground leading-tight mb-6">
              From Chennai to International Markets
            </h2>
            <p className="text-foreground/70 text-lg leading-relaxed max-w-2xl">
              Anchored by established operations in Chennai, Beautyverse Private Limited is
              preparing to scale its Korean aesthetics model across India and into international
              markets through franchises, academy partnerships, and equipment exports.
            </p>
          </motion.div>

          {/* Right: Animated Global Expansion Globe Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
              {/* Outer orbital rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-primary/35"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-6 rounded-full border border-primary/20"
              />
              <div className="absolute inset-12 rounded-full bg-gradient-to-br from-primary/15 via-background to-card border border-primary/40 shadow-[0_0_50px_rgba(212,175,55,0.18)] flex flex-col items-center justify-center text-center p-6">
                <Globe2 className="w-12 h-12 text-primary mb-2" />
                <span className="text-xs font-mono uppercase tracking-widest text-primary">
                  Origin Hub
                </span>
                <span className="font-serif text-xl text-foreground font-medium">
                  Chennai, India
                </span>
                <span className="text-[11px] text-foreground/60 mt-1">
                  Pan-India &amp; Global Exports
                </span>
              </div>

              {/* Orbiting badges */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-2 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-card border border-primary/40 shadow-lg flex items-center gap-1.5 text-[11px] font-mono text-foreground"
              >
                <Plane className="w-3 h-3 text-primary" />
                <span>Global Exports</span>
              </motion.div>

              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-card border border-primary/40 shadow-lg flex items-center gap-1.5 text-[11px] font-mono text-foreground"
              >
                <MapPin className="w-3 h-3 text-primary" />
                <span>India &amp; Abroad</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* 6 Expansion Pillars */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visionPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-2xl bg-background border border-border hover:border-primary/50 transition-all p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-primary">
                    {pillar.region}
                  </span>
                  <span className="px-2 py-0.5 rounded-sm bg-primary/10 text-primary text-[10px] font-mono uppercase">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="text-xl font-serif font-medium text-foreground mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">{pillar.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
