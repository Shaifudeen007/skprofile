import { motion } from 'framer-motion';
import { brands } from '../data/company';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export function BrandShowcase() {
  return (
    <section id="brands" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-foreground mb-4">
            Our Brands
          </h2>
          <p className="text-primary font-mono text-sm tracking-widest uppercase">
            Three businesses. One ecosystem.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-6 h-auto lg:h-[600px]">
          {brands.map((brand, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              key={brand.id}
              className="group relative flex-1 flex flex-col justify-end overflow-hidden rounded-xl bg-card border border-border transition-all duration-500 hover:flex-[1.2] lg:hover:flex-[1.5]"
            >
              {/* Image Background */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={brand.image} 
                  alt={brand.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                
                {/* Glare Effect */}
                <div className="absolute top-0 -inset-full h-full z-10 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-[glare_1.5s_ease-in-out_forwards]"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 p-8 lg:p-10 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start">
                  <span className="text-white/60 font-mono text-sm tracking-widest transition-transform duration-500 group-hover:-translate-y-2">
                    0{index + 1}
                  </span>
                  <div className="w-0 h-0.5 bg-primary transition-all duration-500 group-hover:w-12"></div>
                </div>
                
                <div className="transform transition-transform duration-500 group-hover:-translate-y-4">
                  <p className="text-primary font-mono text-xs tracking-wider mb-3">
                    {brand.category}
                  </p>
                  <h3 className="text-3xl md:text-4xl font-serif font-medium text-white mb-4">
                    {brand.name}
                  </h3>
                  <p className="text-white/70 text-sm md:text-base leading-relaxed mb-8 max-w-sm opacity-0 h-0 group-hover:opacity-100 group-hover:h-auto transition-all duration-500 overflow-hidden">
                    {brand.description}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <a 
                      href={brand.href}
                      className="inline-flex items-center text-sm font-semibold text-white uppercase tracking-wider group/btn"
                    >
                      <span className="mr-3">Explore {brand.name}</span>
                      <span className="w-8 h-px bg-white/30 group-hover/btn:bg-primary group-hover/btn:w-12 transition-all duration-300"></span>
                    </a>
                    
                    {/* @ts-ignore */}
                    {brand.instagram && (
                      <a 
                        href={brand.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-white/70 hover:text-primary transition-colors mt-2 sm:mt-0 bg-white/10 hover:bg-white/20 p-2.5 rounded-full backdrop-blur-md"
                        title="Follow on Instagram"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <InstagramIcon className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Hover Border Accent */}
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-xl transition-colors duration-500 z-20 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
