import { motion } from 'framer-motion';
import { Building2, Sparkles, GraduationCap, Cpu } from 'lucide-react';

export function BrandEcosystem() {
  return (
    <section className="py-24 lg:py-32 bg-card relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-20 md:mb-32"
        >
          <span className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono font-medium tracking-widest uppercase mb-6 rounded-sm">
            Our Network
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-medium text-foreground mb-6">
            The Complete Ecosystem
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed max-w-2xl mx-auto">
            From experiencing beauty, to learning the craft, to powering the industry — our brands work together seamlessly.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative max-w-4xl mx-auto h-[450px] md:h-[500px] flex items-center justify-center"
        >
          {/* Central Hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-36 h-36 bg-background border-2 border-primary/50 rounded-full flex flex-col items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.15)] text-center p-3">
            <div className="absolute inset-0 rounded-full bg-primary/5 animate-pulse-fast pointer-events-none"></div>
            <Building2 className="w-10 h-10 text-primary mb-2 relative z-10" />
            <span className="text-[11px] font-bold tracking-wider leading-tight relative z-10">SK BEAUTY<br/>VERSE</span>
          </div>

          {/* Connecting Animated Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] md:w-[500px] md:h-[500px] border-2 border-dashed border-primary/40 dark:border-primary/20 rounded-full animate-orbit"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] md:w-[350px] md:h-[350px] border-2 border-dashed border-primary/50 dark:border-primary/30 rounded-full animate-orbit-reverse"></div>
          
          {/* Orbiting Container */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] md:w-[500px] md:h-[500px] animate-orbit hover:pause-animation group/orbit z-40">
            
            {/* Node 1: Salon (Top Center) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 md:w-48 text-center group cursor-pointer">
              <div className="animate-orbit-reverse group-hover/orbit:pause-animation">
                <a href="https://skbeautyverse.com" target="_blank" rel="noopener noreferrer" className="block relative">
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-card border border-primary/30 rounded-full mx-auto mb-3 md:mb-4 shadow-lg flex items-center justify-center group-hover:scale-110 group-hover:border-primary group-hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-300 group-hover:-translate-y-2 relative bg-background overflow-hidden p-2">
                    <img src="/SK LOGO.png" alt="Salon Logo" className="w-full h-full object-contain scale-110" />
                  </div>
                  <span className="font-mono text-[9px] md:text-[10px] tracking-widest font-bold text-foreground group-hover:text-primary transition-colors leading-tight block bg-card px-2 py-1 rounded mx-auto w-max">SK KOREAN LUXURY<br/>UNISEX SALON</span>
                  <p className="text-[10px] md:text-[11px] text-foreground/60 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block absolute w-full -bottom-8 font-medium">Premium experiences</p>
                </a>
              </div>
            </div>

            {/* Node 2: Academy (Bottom Right) */}
            <div className="absolute top-[75%] left-[93.3%] -translate-x-1/2 -translate-y-1/2 w-40 md:w-48 text-center group cursor-pointer">
              <div className="animate-orbit-reverse group-hover/orbit:pause-animation">
                <a href="https://skinternationalinstitute.com" target="_blank" rel="noopener noreferrer" className="block relative">
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-card border border-primary/30 rounded-full mx-auto mb-3 md:mb-4 shadow-lg flex items-center justify-center group-hover:scale-110 group-hover:border-primary group-hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-300 group-hover:-translate-y-2 relative bg-background overflow-hidden p-1">
                    <img src="/Academy_Logo-removebg-preview.png" alt="Academy Logo" className="w-full h-full object-contain scale-110" />
                  </div>
                  <span className="font-mono text-[9px] md:text-[10px] tracking-widest font-bold text-foreground group-hover:text-primary transition-colors leading-tight block bg-card px-2 py-1 rounded mx-auto w-max">SK INTERNATIONAL<br/>INSTITUTE</span>
                  <p className="text-[10px] md:text-[11px] text-foreground/60 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block absolute w-full -bottom-8 font-medium">Professional education</p>
                </a>
              </div>
            </div>

            {/* Node 3: Machines (Bottom Left) */}
            <div className="absolute top-[75%] left-[6.7%] -translate-x-1/2 -translate-y-1/2 w-40 md:w-48 text-center group cursor-pointer">
              <div className="animate-orbit-reverse group-hover/orbit:pause-animation">
                <a href="https://skkoreantechnologies.com" target="_blank" rel="noopener noreferrer" className="block relative">
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-card border border-primary/30 rounded-full mx-auto mb-3 md:mb-4 shadow-lg flex items-center justify-center group-hover:scale-110 group-hover:border-primary group-hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-300 group-hover:-translate-y-2 relative bg-background overflow-hidden p-1">
                    <img src="/ChatGPT Image Jul 31, 2026, 11_39_50 AM.png" alt="Aesthetic Technologies Logo" className="w-full h-full object-contain scale-110" />
                  </div>
                  <span className="font-mono text-[9px] md:text-[10px] tracking-widest font-bold text-foreground group-hover:text-primary transition-colors leading-tight block bg-card px-2 py-1 rounded mx-auto w-max">SK KOREAN AESTHETIC<br/>TECHNOLOGIES</span>
                  <p className="text-[10px] md:text-[11px] text-foreground/60 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block absolute w-full -bottom-8 font-medium">Advanced equipment</p>
                </a>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
