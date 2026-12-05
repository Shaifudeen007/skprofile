import { motion } from 'framer-motion';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import { divisionsData } from '../../data/investors';

export function InvestorAbout() {
  return (
    <section id="about-beautyverse" className="py-24 lg:py-32 bg-card/50 border-t border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono font-medium tracking-widest uppercase mb-5 rounded-sm">
            About Beautyverse
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground leading-tight mb-6">
            An Integrated Beauty and Aesthetics Business Ecosystem
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed">
            Beautyverse Private Limited (SK Beauty-Verse) is structured so each business division
            strengthens the others — converting equipment supply, professional training, and consumer
            services into a self-reinforcing revenue flywheel.
          </p>
        </motion.div>

        {/* 4 Divisions Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-14">
          {divisionsData.map((division, idx) => (
            <motion.div
              key={division.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group rounded-2xl bg-background border border-border hover:border-primary/50 transition-all overflow-hidden flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={division.image}
                  alt={division.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-mono text-primary">
                    {division.number}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider ${
                      division.status === 'Existing Operation'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                        : 'bg-primary/20 text-primary border border-primary/40'
                    }`}
                  >
                    {division.status}
                  </span>
                </div>
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <h3 className="text-2xl font-serif font-medium text-white">{division.title}</h3>
                  {division.logo && (
                    <img
                      src={division.logo}
                      alt={`${division.shortTitle} logo`}
                      className="h-10 w-10 object-contain rounded-md bg-white/10 backdrop-blur-sm p-1 shrink-0"
                    />
                  )}
                </div>
              </div>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                <p className="text-foreground/75 leading-relaxed">{division.description}</p>
                <ul className="space-y-2.5 border-t border-border/80 pt-5">
                  {division.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/80">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ecosystem Flywheel Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-gradient-to-r from-card via-background to-card border border-primary/30 p-8 md:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-8 justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest mb-3">
                <RefreshCw className="w-4 h-4" />
                <span>Ecosystem Synergy</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-medium text-foreground mb-3">
                How the Four Divisions Compound Together
              </h3>
              <p className="text-foreground/70 text-sm md:text-base leading-relaxed">
                Students trained at the Academy learn on SK Korean Aesthetic Technologies equipment
                and step into roles at SK Salons and planned Korean Aesthetic Clinics — while salon
                and clinic operations serve as live B2B showrooms driving machine sales and
                franchise demand.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 shrink-0">
              {[
                'Tech Powers Services',
                'Academy Trains Talent',
                'Salon Showcases Brand',
                'Clinics Scale Margins',
              ].map((pill) => (
                <div
                  key={pill}
                  className="px-4 py-3 rounded-xl bg-primary/10 border border-primary/25 text-xs font-mono uppercase tracking-wider text-primary text-center"
                >
                  {pill}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
