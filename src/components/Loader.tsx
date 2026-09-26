import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { useState, useEffect } from 'react';

export function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Extended time to let the premium animation play out
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      }
    },
    exit: {
      opacity: 0,
      scale: 1.05,
      filter: "blur(10px)",
      transition: { duration: 1, ease: "easeOut" }
    }
  };

  const letterVariants: Variants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)', rotateX: -40 },
    show: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      rotateX: 0,
      transition: { duration: 1.2, ease: "easeOut" }
    }
  };

  const mainText = "SK BEAUTY VERSE".split("");

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background overflow-hidden perspective-1000"
        >
          {/* Subtle luxurious background glow */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-primary/5 rounded-full blur-[100px] pointer-events-none"
          />

          <div className="relative flex flex-col items-center z-10">
            {/* Main Brand Name */}
            <div className="flex flex-wrap justify-center space-x-[2px] sm:space-x-1 overflow-hidden px-4 py-2 max-w-[90vw]">
              {mainText.map((char, index) => (
                <motion.span
                  key={index}
                  variants={letterVariants}
                  className={`text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-serif font-medium tracking-[0.15em] bg-clip-text text-transparent bg-gold-gradient ${char === ' ' ? 'w-2 sm:w-4 md:w-6' : ''}`}
                >
                  {char}
                </motion.span>
              ))}
            </div>
            
            {/* Sub Text - PVT LTD */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 1, ease: "easeOut" }}
              className="mt-6 flex items-center gap-4"
            >
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-primary/50" />
              <span className="text-xs md:text-sm font-mono text-foreground/60 uppercase tracking-[0.4em] pl-[0.4em]">
                PVT LTD
              </span>
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-primary/50" />
            </motion.div>

            {/* Glowing Accent Line */}
            <motion.div 
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 1.4, duration: 1.5, ease: "easeOut" }}
              className="absolute -bottom-12 w-full max-w-[200px] h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent"
            >
              <motion.div 
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ delay: 2, repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="absolute inset-0 bg-white/40 w-1/3 blur-[2px]"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
