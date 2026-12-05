import { motion } from 'framer-motion';
import { ShieldCheck, Clock, AlertTriangle } from 'lucide-react';
import { investorProtections } from '../../data/investors';

export function InvestorReturns() {
  return (
    <section id="investor-returns" className="py-24 lg:py-32 bg-card/50 border-t border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left: Heading + Target Payback Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <span className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono font-medium tracking-widest uppercase mb-5 rounded-sm">
                Investor Returns &amp; Protection
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground leading-tight mb-5">
                A Structured Approach to Investor Participation
              </h2>
              <p className="text-foreground/70 text-base md:text-lg leading-relaxed">
                Beautyverse proposes clear governance, milestone-aligned capital release, and
                transparent reporting frameworks designed to protect investor interests.
              </p>
            </div>

            {/* Target Payback Card */}
            <div className="rounded-2xl bg-background border border-primary/40 p-7 space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary">
                  <Clock className="w-4 h-4" />
                  <span>Target Payback Period</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-sm bg-primary/15 text-primary text-[10px] font-mono uppercase">
                  Management Target
                </span>
              </div>

              <div className="text-3xl md:text-4xl font-bold font-jakarta text-foreground">
                24–36 Months
              </div>

              <div className="rounded-lg bg-amber-500/10 border border-amber-500/30 p-4 flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs text-foreground/80 leading-relaxed">
                  <strong className="text-foreground">Important Notice:</strong> This 24–36-month
                  payback horizon is a <strong>management target, not a guaranteed return</strong>.
                  Actual returns depend on business performance, agreed valuation, definitive legal
                  agreements, market conditions, and applicable statutory approvals.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: 7 Governance & Protection Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {investorProtections.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`rounded-xl bg-background border border-border hover:border-primary/45 transition-colors p-6 ${
                  idx === investorProtections.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-foreground">{item.title}</h3>
                </div>
                <p className="text-sm text-foreground/70 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
