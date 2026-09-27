import { motion, useInView } from 'framer-motion';
import { companyInfo } from '../data/company';
import { useEffect, useState, useRef } from 'react';

function CountUp({ value }: { value: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const match = value.match(/(\d+)(.*)/);
  const targetNumber = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';

  useEffect(() => {
    if (isInView && targetNumber !== null) {
      const duration = 2000;
      const startTime = performance.now();
      
      const updateCount = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        
        setCount(Math.floor(easeProgress * targetNumber));
        
        if (progress < 1) {
          requestAnimationFrame(updateCount);
        }
      };
      
      requestAnimationFrame(updateCount);
    }
  }, [isInView, targetNumber]);

  if (!match) return <>{value}</>;

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export function Statistics() {
  return (
    <section className="py-20 bg-background border-y border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-6 text-center divide-x-0 md:divide-x divide-border">
          {companyInfo.stats.map((stat, index) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={index} 
              className={`flex flex-col items-center ${
                index === companyInfo.stats.length - 1 && companyInfo.stats.length % 2 !== 0 
                  ? 'col-span-2 md:col-span-1' 
                  : ''
              }`}
            >
              <span className="text-4xl md:text-5xl font-semibold font-jakarta text-foreground mb-3 tracking-tight">
                <CountUp value={stat.value} />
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
