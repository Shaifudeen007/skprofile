import { motion } from 'framer-motion';
import { ArrowRight, ShieldAlert, Sparkles, GraduationCap, Scissors, Stethoscope } from 'lucide-react';
import { investorHeroData } from '../../data/investors';

const categoryIcons: Record<string, React.ReactNode> = {
  Aesthetics: <Sparkles className="w-4 h-4 text-primary" />,
  Academy: <GraduationCap className="w-4 h-4 text-primary" />,
  Salon: <Scissors className="w-4 h-4 text-primary" />,
  Clinics: <Stethoscope className="w-4 h-4 text-primary" />,
};

export function InvestorHero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="investor-hero"
      className="relative pt-32 lg:pt-36 pb-20 lg:pb-28 overflow-hidden bg-gradient-to-b from-background via-card/60 to-background"
    >
      {/* Subtle architectural radial glows */}
      <div className="absolute -top-32 left-1/4 w-[36rem] h-[36rem] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-mono tracking-widest text-primary uppercase">
                {investorHeroData.eyebrow}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-medium tracking-tight leading-[1.08] text-foreground">
              Korean Aesthetics,{' '}
              <span className="bg-gold-glare bg-clip-text text-transparent animate-text-glare">
                From Chennai
              </span>{' '}
              to the World
            </h1>

            <p className="text-lg md:text-xl text-foreground/75 max-w-2xl leading-relaxed">
              {investorHeroData.supportingText}
            </p>

            {/* 4 Business Categories */}
            <div className="flex flex-wrap gap-3">
              {investorHeroData.categories.map((cat) => (
                <div
                  key={cat}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border/90 text-sm font-medium text-foreground shadow-sm"
                >
                  {categoryIcons[cat]}
                  <span>{cat}</span>
                </div>
              ))}
            </div>

            {/* Two Prominent CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollTo('investment-opportunity')}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-primary text-black font-semibold rounded-md hover:brightness-110 transition-all shadow-[0_8px_30px_rgba(212,175,55,0.25)]"
              >
                <span>Explore Investment Opportunity</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('investor-inquiry')}
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-primary/70 text-primary font-semibold rounded-md hover:bg-primary hover:text-black transition-all"
              >
                Submit Investor Inquiry
              </button>
            </div>
          </motion.div>

          {/* Right Column: Visual Brand Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-primary/25 bg-card/90 p-5 shadow-2xl overflow-hidden">
              <div className="grid grid-cols-2 gap-3.5">
                <div className="col-span-2 relative h-52 sm:h-60 rounded-xl overflow-hidden border border-white/10">
                  <img
                    src="/salon-cover.jpeg"
                    alt="SK Korean Luxury Unisex Salon in Chennai"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-widest text-primary">
                        Flagship Operations
                      </p>
                      <p className="text-white font-serif text-xl">SK Beauty-Verse Ecosystem</p>
                    </div>
                    <img
                      src="/SK LOGO.png"
                      alt="SK Beauty-Verse Logo"
                      className="h-10 w-auto object-contain bg-black/50 rounded-md p-1"
                    />
                  </div>
                </div>

                <div className="relative h-36 rounded-xl overflow-hidden border border-white/10">
                  <img
                    src="/image.png"
                    alt="SK International Institute of Skills"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[11px] font-mono tracking-wider text-white uppercase">
                    Skills Academy
                  </span>
                </div>

                <div className="relative h-36 rounded-xl overflow-hidden border border-white/10">
                  <img
                    src="/image copy.png"
                    alt="SK Korean Aesthetic Technologies"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[11px] font-mono tracking-wider text-white uppercase">
                    Aesthetic Tech
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Key Business Figures Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 pt-10 border-t border-border/80"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <p className="text-xs font-mono tracking-widest uppercase text-primary">
              Key Business & Proposal Figures
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-foreground/65">
              <ShieldAlert className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>
                Operational figures are management-reported &amp; subject to documentary verification.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {investorHeroData.metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.35 + idx * 0.06 }}
                className="rounded-2xl bg-card border border-border hover:border-primary/50 transition-all p-7 md:p-8 flex flex-col justify-between min-h-[190px]"
              >
                <div>
                  <span
                    className={`inline-block whitespace-nowrap text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-sm mb-4 ${
                      metric.category === 'Proposed Target'
                        ? 'bg-primary/15 text-primary border border-primary/30'
                        : 'bg-foreground/10 text-foreground/75'
                    }`}
                  >
                    {metric.category}
                  </span>
                  <div className="text-3xl sm:text-4xl xl:text-[42px] font-bold font-jakarta text-foreground tracking-tight leading-none">
                    {metric.value}
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-border/60">
                  <div className="text-base font-medium text-foreground/90">{metric.label}</div>
                  {metric.note && (
                    <div className="text-xs text-foreground/55 mt-1 leading-snug">
                      {metric.note}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
