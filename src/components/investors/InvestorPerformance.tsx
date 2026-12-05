import { motion } from 'framer-motion';
import { TrendingUp, Info, IndianRupee } from 'lucide-react';
import { performanceData } from '../../data/investors';

export function InvestorPerformance() {
  const maxScale = 35; // ₹35 Lakh max monthly revenue scale

  return (
    <section id="business-performance" className="py-24 lg:py-32 bg-background border-t border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16"
        >
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono font-medium tracking-widest uppercase mb-5 rounded-sm">
              Business Performance
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground leading-tight">
              {performanceData.headline}
            </h2>
          </div>

          <div className="inline-flex items-start gap-2.5 px-4 py-3 rounded-lg bg-card border border-border max-w-md text-xs text-foreground/70">
            <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span>
              Figures below reflect <strong className="text-foreground">management-reported historical performance</strong>{' '}
              (subject to independent audit/verification) and are distinct from future expansion projections.
            </span>
          </div>
        </motion.div>

        {/* Top Summary Financial Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl bg-gradient-to-br from-card via-card to-primary/10 border border-primary/40 p-8 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono uppercase tracking-widest text-primary">
                Overall Monthly Revenue
              </span>
              <span className="px-2.5 py-1 rounded-sm bg-foreground/10 text-[11px] font-mono text-foreground/80">
                Management-Reported
              </span>
            </div>
            <div className="text-4xl md:text-5xl font-bold font-jakarta text-foreground tracking-tight mb-3">
              {performanceData.overallMonthlyRevenue}
            </div>
            <p className="text-sm text-foreground/70">
              Combined monthly revenue across existing Beautyverse operating divisions, subject to documentary verification.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl bg-card border border-border p-8 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono uppercase tracking-widest text-primary">
                Average Monthly Profit
              </span>
              <span className="px-2.5 py-1 rounded-sm bg-foreground/10 text-[11px] font-mono text-foreground/80">
                Management-Reported
              </span>
            </div>
            <div className="text-4xl md:text-5xl font-bold font-jakarta text-foreground tracking-tight mb-3">
              {performanceData.averageMonthlyProfit}
            </div>
            <p className="text-sm text-foreground/70">
              Management-reported average monthly operating profit across current businesses, subject to audit verification.
            </p>
          </motion.div>
        </div>

        {/* Visual Breakdown Chart + Division Cards */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Animated Revenue Range Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-2xl bg-card border border-border p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-serif font-medium text-foreground">
                    Reported Monthly Revenue Breakdown
                  </h3>
                  <p className="text-xs text-foreground/60 mt-1">
                    Scale shown in ₹ Lakhs per month (Historical / Management-Reported)
                  </p>
                </div>
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>

              <div className="space-y-7">
                {performanceData.streams.map((stream, index) => {
                  const widthPercent =
                    stream.maxLakh > 0 ? Math.min((stream.maxLakh / maxScale) * 100, 100) : 0;
                  return (
                    <div key={stream.division} className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-foreground">{stream.division}</span>
                        <span
                          className={`font-mono font-semibold ${
                            stream.status === 'Pending Verification'
                              ? 'text-amber-400'
                              : 'text-primary'
                          }`}
                        >
                          {stream.monthlyRevenue}
                        </span>
                      </div>

                      <div className="h-3.5 w-full rounded-full bg-background border border-border overflow-hidden">
                        {stream.maxLakh > 0 ? (
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${widthPercent}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: index * 0.15, ease: 'easeOut' }}
                            className="h-full rounded-full bg-gold-gradient"
                          />
                        ) : (
                          <div className="h-full w-full bg-repeating-linear-gradient opacity-30 bg-amber-500/20" />
                        )}
                      </div>

                      <p className="text-xs text-foreground/55 leading-relaxed">{stream.note}</p>
                    </div>
                  );
                })}

                {/* Overall Group Bar */}
                <div className="pt-4 border-t border-border/80 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-foreground">
                      Overall Group Monthly Revenue
                    </span>
                    <span className="font-mono font-bold text-primary">
                      {performanceData.overallMonthlyRevenue}
                    </span>
                  </div>
                  <div className="h-4 w-full rounded-full bg-background border border-primary/40 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: 0.3, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gold-gradient"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Historical vs Projected Distinction */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-2xl bg-card border border-border p-8 flex flex-col justify-between space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest mb-4">
                <IndianRupee className="w-4 h-4" />
                <span>Reporting Clarity</span>
              </div>
              <h3 className="text-2xl font-serif font-medium text-foreground mb-4">
                Historical Operations vs. Future Growth
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed mb-6">
                To maintain institutional transparency, Beautyverse separates current operating
                performance from proposed expansion plans:
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-background border border-border">
                  <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-1">
                    1. Existing Business Performance
                  </div>
                  <p className="text-xs text-foreground/75 leading-relaxed">
                    Active revenue from SK Korean Luxury Unisex Salon (₹6–10L/mo), SK International
                    Institute (₹8–10L/mo), and SK Korean Aesthetic Technologies (standalone figure
                    pending verification; group total ₹22–35L/mo).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-background border border-border">
                  <div className="text-xs font-mono uppercase tracking-wider text-primary mb-1">
                    2. Proposed Expansion Plans
                  </div>
                  <p className="text-xs text-foreground/75 leading-relaxed">
                    Pan-India &amp; international franchises, Medical Equipment Division, and Korean
                    Aesthetic Clinics are proposed growth initiatives funded by the ₹2–5 Crore
                    raise.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-background border border-border">
                  <div className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-1">
                    3. Verification Note
                  </div>
                  <p className="text-xs text-foreground/75 leading-relaxed">
                    All historical financial figures will be supported by audited statements and
                    bank/GST records during formal investor due diligence.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
