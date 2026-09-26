import { motion } from 'framer-motion';

export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden bg-black text-white">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-6 max-w-4xl relative z-10 text-center"
      >
        <h2 className="text-4xl md:text-6xl font-serif font-medium mb-8 leading-tight">
          Let's Build Something <span className="text-primary italic">Better</span> Together.
        </h2>
        
        <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
          Whether you're looking for premium salon services, professional training, or advanced beauty equipment, connect with our team.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="#contact" 
            className="px-10 py-4 bg-primary text-black font-semibold rounded-md hover:bg-[#E6B830] transition-colors w-full sm:w-auto"
          >
            Get In Touch
          </a>
          <a 
            href="#brands" 
            className="px-10 py-4 bg-transparent border border-primary text-primary font-semibold rounded-md hover:bg-primary/10 transition-colors w-full sm:w-auto"
          >
            Explore Our Brands
          </a>
        </div>
      </motion.div>
    </section>
  );
}
