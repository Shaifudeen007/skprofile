import { motion } from 'framer-motion';
import { FileWarning, Target } from 'lucide-react';
import { marketSegments, competitiveAdvantages } from '../../data/investors';

export function InvestorMarket() {
  return (
    <section id="market-opportunity" className="py-24 lg:py-32 bg-card/50 border-t border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-14"
        >
          <span className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono font-medium tracking-widest uppercase mb-5 rounded-sm">
            Market Opportunity
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground leading-tight mb-6">
            A Growing Industry with Expansion Potential
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed">
            Beautyverse operates at the intersection of four high-demand beauty and aesthetic
            verticals — positioned to capture value across consumer services, clinical care,
            professional education, and B2B equipment.
          </p>
        </motion.div>

        {/* 4 Target Industry Verticals */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {marketSegments.map((seg, idx) => (
            <motion.div
              key={seg.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-xl bg-background border border-border p-6"
            >
              <div className="text-xs font-mono text-primary mb-2">0{idx + 1}</div>
              <h3 className="text-xl font-serif font-medium text-foreground mb-2">{seg.title}</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">{seg.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Competitive Positioning Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-background border border-border overflow-hidden mb-10"
        >
          <div className="p-6 md:p-8 border-b border-border flex items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest mb-2">
                <Target className="w-4 h-4" />
                <span>Competitive Positioning</span>
              </div>
              <h3 className="text-2xl font-serif font-medium text-foreground">
                Integrated Ecosystem vs. Single-Vertical Competitors
              </h3>
            </div>
          </div>

          <div className="divide-y divide-border">
            {competitiveAdvantages.map((row) => (
              <div
                key={row.dimension}
                className="grid md:grid-cols-12 gap-4 p-6 md:px-8 items-start"
              >
                <div className="md:col-span-3 font-semibold text-sm text-foreground">
                  {row.dimension}
                </div>
                <div className="md:col-span-4 text-sm text-foreground/60">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-foreground/45 mb-1">
                    Typical Industry Competitors
                  </span>
                  {row.competitors}
                </div>
                <div className="md:col-span-5 text-sm text-foreground/90">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-primary mb-1">
                    Beautyverse Positioning
                  </span>
                  {row.beautyverse}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Transparent Verification Notice for Market Stats & Competitor Benchmarks */}
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-5 flex items-start gap-3.5">
          <FileWarning className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs md:text-sm text-foreground/80 leading-relaxed">
            <strong className="text-foreground">Market Sizing &amp; Competitor Citations Pending Verification:</strong>{' '}
            Specific third-party market size figures, industry CAGR percentages, and named competitor
            financial benchmarks from the offline investor presentation are omitted here pending
            insertion of exact source citations and publication dates. Verified research reports will
            be shared in the investor data room.
          </div>
        </div>
      </div>
    </section>
  );
}
