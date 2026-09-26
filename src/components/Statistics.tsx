import { motion } from 'framer-motion';
import { companyInfo } from '../data/company';

export function Statistics() {
  return (
    <section className="py-20 bg-background border-y border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 text-center divide-x-0 md:divide-x divide-border">
          {companyInfo.stats.map((stat, index) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={index} 
              className="flex flex-col items-center"
            >
              <span className="text-4xl md:text-5xl font-light font-serif text-foreground mb-3 tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs font-mono font-medium tracking-widest text-primary uppercase">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
