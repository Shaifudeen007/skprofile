import { motion } from 'framer-motion';

export function CompanyIntro() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono font-medium tracking-widest uppercase mb-6 rounded-sm">
            Who We Are
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-foreground max-w-3xl leading-tight">
            One Company. Three Specialized Brands. One Vision.
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid lg:grid-cols-2 gap-16 lg:gap-24"
        >
          <div className="space-y-8">
            <p className="text-2xl font-light text-foreground/90 leading-relaxed font-serif">
              We operate at the intersection of beauty, education, and technology, bringing excellence to every facet of the professional salon industry.
            </p>
          </div>
          
          <div className="space-y-12">
            <p className="text-foreground/70 leading-relaxed text-lg">
              Our parent company unifies three distinct divisions, each dedicated to setting new standards in their respective fields. From delivering premium salon experiences to training the next generation of experts and engineering advanced beauty technology, we provide a complete ecosystem for the modern professional.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8 pt-4 border-t border-border">
              <div>
                <h4 className="text-foreground font-semibold mb-2">Professional Excellence</h4>
                <p className="text-sm text-foreground/60">Committed to maintaining the highest standards across all our services and products.</p>
              </div>
              <div>
                <h4 className="text-foreground font-semibold mb-2">Industry Innovation</h4>
                <p className="text-sm text-foreground/60">Continuously evolving to meet the demands of the modern beauty landscape.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24 pt-16 border-t border-border flex flex-col items-center"
        >
          <div className="mb-12 text-center">
            <h3 className="text-3xl font-serif font-medium text-foreground">Meet Our Founders</h3>
            <p className="text-foreground/70 mt-2 max-w-2xl mx-auto">
              The visionaries behind SK Beauty Verse Pvt Ltd, driving innovation and excellence in the beauty industry.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl w-full">
            <div className="group relative overflow-hidden rounded-xl bg-card border border-border/50">
              <div className="aspect-[4/5] relative overflow-hidden bg-muted">
                <motion.div 
                  initial={{ x: "-150%", skewX: -20, scale: 1.5 }}
                  whileInView={{ x: "150%" }}
                  transition={{ duration: 1.2, ease: "easeInOut", delay: 0.8 }}
                  viewport={{ once: true }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent z-20 pointer-events-none"
                ></motion.div>
                <img 
                  src="/1000100024.jpg.jpeg" 
                  alt="Karthick" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-white text-2xl font-serif font-medium mb-1">Karthick</h4>
                  <p className="text-primary text-sm font-mono tracking-wider uppercase">Founder</p>
                </div>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-xl bg-card border border-border/50">
              <div className="aspect-[4/5] relative overflow-hidden bg-muted">
                <motion.div 
                  initial={{ x: "-150%", skewX: -20, scale: 1.5 }}
                  whileInView={{ x: "150%" }}
                  transition={{ duration: 1.2, ease: "easeInOut", delay: 1.2 }}
                  viewport={{ once: true }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent z-20 pointer-events-none"
                ></motion.div>
                <img 
                  src="/Screenshot 2026-09-17 173251.png" 
                  alt="Sushmitha Karthick" 
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-white text-2xl font-serif font-medium mb-1">Sushmitha Karthick</h4>
                  <p className="text-primary text-sm font-mono tracking-wider uppercase">Chairman & Chief Marketing Officer</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
