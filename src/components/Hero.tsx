import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section id="home" className="relative pt-32 lg:pt-28 pb-20 lg:pb-32 overflow-hidden bg-background font-jakarta">
      <div className="container mx-auto px-6 max-w-7xl relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="flex items-center space-x-4">
            <span className="h-px w-8 bg-primary"></span>
            <span className="text-xs font-mono font-medium tracking-widest text-primary uppercase">
              A Group of Brands • One Vision
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15] font-jakarta text-foreground">
            Building Brands <br />
            That Define <br />
            <span className="bg-gold-glare bg-clip-text text-transparent animate-text-glare pr-2">Beauty, Education</span> <br />
            & <span className="bg-gold-glare bg-clip-text text-transparent animate-text-glare">Technology</span>
          </h1>
          
          <p className="text-lg text-foreground/70 max-w-lg leading-relaxed">
            A forward-thinking company bringing together premium salon experiences, professional education and advanced beauty equipment under one vision.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href="#brands" className="px-8 py-4 bg-primary text-black font-semibold rounded-md text-center hover:bg-[#E6B830] transition-colors">
              Explore Our Brands
            </a>
            <a href="#contact" className="px-8 py-4 bg-transparent border border-primary text-primary font-semibold rounded-md text-center hover:bg-primary hover:text-black transition-colors">
              Contact Us
            </a>
          </div>
        </motion.div>

        {/* Right Content - Visual Composition */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative h-[600px] w-full hidden lg:block"
        >
          {/* Abstract background shapes */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border border-primary/20 rounded-full animate-slow-spin"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-primary/10 rounded-full animate-slow-spin" style={{ animationDirection: 'reverse', animationDuration: '12s' }}></div>
          
          <div className="relative w-full h-full grid grid-cols-2 grid-rows-2 gap-4">
            <div className="row-span-2 relative overflow-hidden rounded-xl border border-white/10 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
              <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800" alt="Premium Salon" className="w-full h-full object-cover" />
              <span className="absolute bottom-6 left-6 z-20 text-white font-mono text-sm tracking-widest">01 SK KOREAN LUXURY UNISEX SALON</span>
            </div>
            
            <div className="relative overflow-hidden rounded-xl border border-white/10 shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600" alt="Professional Education" className="w-full h-full object-cover" />
              <span className="absolute bottom-4 left-4 z-20 text-white font-mono text-xs tracking-widest">02 SK INTERNATIONAL INSTITUTE</span>
            </div>
            
            <div className="relative overflow-hidden rounded-xl border border-white/10 shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600" alt="Beauty Equipment" className="w-full h-full object-cover" />
              <span className="absolute bottom-4 left-4 z-20 text-white font-mono text-xs tracking-widest">03 SK KOREAN AESTHETIC TECHNOLOGIES</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
