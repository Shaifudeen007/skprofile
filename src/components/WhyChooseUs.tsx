import { motion } from 'framer-motion';
import { principles } from '../data/company';

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
);

const BulbIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.2 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
);

const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
);

const getIcon = (title: string) => {
  switch (title) {
    case 'Expertise': return <StarIcon />;
    case 'Quality': return <ShieldIcon />;
    case 'Innovation': return <BulbIcon />;
    case 'Partnership': return <UsersIcon />;
    default: return <StarIcon />;
  }
};

export function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-card border-t border-border relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20 text-center md:text-left"
        >
          <span className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono font-medium tracking-widest uppercase mb-4 rounded-sm">
            Core Principles
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-foreground max-w-2xl leading-tight">
            Built on Expertise.<br className="hidden md:block"/> Driven by Innovation.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {principles.map((principle, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              key={index} 
              className="group relative bg-background border border-border p-8 rounded-xl hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 overflow-hidden"
            >
              {/* Watermark Number */}
              <span className="absolute -top-6 -right-2 text-[120px] font-bold text-foreground/5 font-sans pointer-events-none group-hover:text-primary/10 transition-colors duration-500 select-none">
                0{index + 1}
              </span>
              
              {/* Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-full bg-card border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-500 mb-8 shadow-sm">
                  {getIcon(principle.title)}
                </div>
                
                <h3 className="text-2xl font-serif font-medium text-foreground mb-4 group-hover:text-primary transition-colors">
                  {principle.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed text-sm">
                  {principle.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
