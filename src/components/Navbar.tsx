import { motion } from 'framer-motion'
import { cn } from '../utils'

export const Navbar = () => {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 px-8 py-6 flex items-center justify-between",
        "bg-background/40 backdrop-blur-md border-b border-white/10"
      )}
    >
      <div className="flex items-center gap-2">
        <img src="/air-india-logo.svg" alt="Air India" className="h-8" />
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm tracking-widest uppercase text-white/70">
        <a href="#destinations" className="hover:text-[#e31837] transition-colors duration-300">Destinations</a>
        <a href="#fleet" className="hover:text-[#e31837] transition-colors duration-300">Our Fleet</a>
        <a href="#maharaja" className="hover:text-[#e31837] transition-colors duration-300">Maharaja Club</a>
      </div>

      <div>
        <a 
          href="https://www.airindia.com/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block px-6 py-2 bg-[#e31837] text-white uppercase tracking-widest text-xs font-bold rounded-full hover:bg-white hover:text-[#e31837] transition-colors"
        >
          Book Now
        </a>
      </div>
    </motion.nav>
  )
}
