import { useState } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Building2, Layers, CheckCircle2 } from 'lucide-react';
import { fundAllocation, investmentStructures } from '../../data/investors';

export function InvestorOpportunity() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // SVG Donut geometry
  const size = 240;
  const strokeWidth = 34;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const segments = fundAllocation.map((item, idx) => {
    const startPercent = fundAllocation
      .slice(0, idx)
      .reduce((sum, prev) => sum + prev.percentage, 0);
    return {
      ...item,
      dashLength: (item.percentage / 100) * circumference,
      dashOffset: -((startPercent / 100) * circumference),
    };
  });

  return (
    <section id="investment-opportunity" className="py-24 lg:py-32 bg-background border-t border-border">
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
              Investment Opportunity
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground leading-tight">
              Invest in the Next Phase of Beautyverse Growth
            </h2>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-primary/20 via-card to-card border border-primary/50 px-7 py-5 shrink-0">
            <div className="text-[11px] font-mono uppercase tracking-widest text-primary mb-1">
              Proposed Capital Raise
            </div>
            <div className="text-3xl md:text-4xl font-bold font-jakarta text-foreground">
              ₹2–5 Crore
            </div>
          </div>
        </motion.div>

        {/* Capital Allocation Chart + Table */}
        <div className="grid lg:grid-cols-12 gap-8 items-center mb-16">
          {/* Interactive Animated Donut Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 rounded-2xl bg-card border border-border p-8 flex flex-col items-center justify-center"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary mb-6">
              <PieChart className="w-4 h-4" />
              <span>Proposed Fund Allocation</span>
            </div>

            <div className="relative w-60 h-60 flex items-center justify-center">
              <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
                {segments.map((item, idx) => {
                  const isHovered = hoveredIdx === idx;
                  return (
                    <motion.circle
                      key={item.purpose}
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="transparent"
                      stroke={item.color}
                      strokeWidth={isHovered ? strokeWidth + 6 : strokeWidth}
                      strokeDasharray={`${item.dashLength} ${circumference}`}
                      strokeDashoffset={item.dashOffset}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: idx * 0.1 }}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      className="cursor-pointer transition-all duration-300"
                    />
                  );
                })}
              </svg>

              {/* Center label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
                <span className="text-3xl font-bold font-jakarta text-foreground">
                  {hoveredIdx !== null ? `${fundAllocation[hoveredIdx].percentage}%` : '100%'}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-wider text-primary mt-1 leading-tight">
                  {hoveredIdx !== null ? fundAllocation[hoveredIdx].amountRange : '₹2–5 Cr Raise'}
                </span>
              </div>
            </div>

            <p className="text-xs text-foreground/60 text-center mt-6">
              Hover or tap an allocation segment to inspect capital deployment.
            </p>
          </motion.div>

          {/* Allocation Breakdown Rows */}
          <div className="lg:col-span-7 space-y-4">
            {fundAllocation.map((item, idx) => (
              <motion.div
                key={item.purpose}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`rounded-xl border p-5 transition-all cursor-default ${
                  hoveredIdx === idx
                    ? 'bg-card border-primary/60 shadow-lg'
                    : 'bg-card/60 border-border hover:border-primary/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <h3 className="font-medium text-foreground">{item.purpose}</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-foreground/60">{item.amountRange}</span>
                    <span className="px-2.5 py-0.5 rounded-md bg-primary/15 text-primary font-mono font-semibold text-sm">
                      {item.percentage}%
                    </span>
                  </div>
                </div>

                {/* Animated Progress Bar */}
                <div className="h-1.5 w-full rounded-full bg-background overflow-hidden mb-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.15 + idx * 0.08 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>

                <p className="text-xs text-foreground/65">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Two Investment Structures */}
        <div className="grid md:grid-cols-2 gap-8">
          {investmentStructures.map((struct, idx) => (
            <motion.div
              key={struct.option}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              className="rounded-2xl bg-card border border-border hover:border-primary/50 transition-all p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-mono uppercase tracking-widest">
                    {struct.option}
                  </span>
                  {idx === 0 ? (
                    <Building2 className="w-6 h-6 text-primary" />
                  ) : (
                    <Layers className="w-6 h-6 text-primary" />
                  )}
                </div>

                <h3 className="text-2xl md:text-3xl font-serif font-medium text-foreground mb-1">
                  {struct.title}
                </h3>
                <p className="text-xs font-mono uppercase tracking-wider text-primary/90 mb-4">
                  {struct.subtitle}
                </p>
                <p className="text-sm text-foreground/75 leading-relaxed mb-6">
                  {struct.description}
                </p>
              </div>

              <ul className="space-y-2.5 pt-5 border-t border-border">
                {struct.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm text-foreground/85">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
