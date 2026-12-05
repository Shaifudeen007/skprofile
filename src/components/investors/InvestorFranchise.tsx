import { motion } from 'framer-motion';
import { Check, Layers } from 'lucide-react';
import { franchiseOpportunities } from '../../data/investors';

export function InvestorFranchise() {
  return (
    <section id="franchise-opportunity" className="py-24 lg:py-32 bg-background border-t border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono font-medium tracking-widest uppercase mb-5 rounded-sm">
            Academy &amp; Franchise Opportunity
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground leading-tight mb-6">
            One Brand. Multiple Business Opportunities.
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed">
            Our franchise architecture is designed for capital-efficient expansion — enabling
            partners to launch specialized SK verticals while Beautyverse earns recurring brand,
            equipment, certification, and supply-chain revenues.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {franchiseOpportunities.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              className="rounded-2xl bg-card border border-border hover:border-primary/50 transition-all p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-primary">
                    0{idx + 1} • {item.subtitle}
                  </span>
                  <Layers className="w-5 h-5 text-primary/70" />
                </div>

                <h3 className="text-2xl md:text-3xl font-serif font-medium text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed mb-6">
                  {item.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {item.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-border space-y-4">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-foreground/50 mb-1">
                    Franchise Owner Revenue Streams
                  </div>
                  <p className="text-xs text-foreground/80 leading-relaxed">
                    {item.franchiseeRevenue}
                  </p>
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-primary mb-1">
                    Beautyverse Group Revenue Streams
                  </div>
                  <p className="text-xs text-foreground/80 leading-relaxed">
                    {item.beautyverseRevenue}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
