import { motion } from 'framer-motion'


export const GlobeFooter = () => {
  return (
    <div className="relative h-screen w-full bg-background overflow-hidden flex items-center justify-center" id="ownership">
      {/* Background Video */}
      <video 
        autoPlay 
        muted 
        loop 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-screen"
      >
        <source src="/globe-loop.mp4" type="video/mp4" />
      </video>

      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white uppercase mb-6 drop-shadow-lg">
            Explore the World<br/>with Air India
          </h2>
          <p className="text-white/80 tracking-widest uppercase text-sm md:text-base max-w-xl mx-auto mb-12 drop-shadow-md">
            Unmatched connectivity to over 1000 destinations. Join the Maharaja Club today.
          </p>
          
          <a 
            href="https://www.airindia.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-[#e31837] text-white uppercase tracking-[0.2em] text-sm font-bold rounded-full hover:bg-white hover:text-[#e31837] hover:scale-105 transition-all duration-300"
          >
            Search Flights
          </a>
        </motion.div>
      </div>

      {/* Footer Links */}
      <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col md:flex-row items-center justify-between z-20 border-t border-white/10 bg-background/60 backdrop-blur-md">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <img src="/air-india-logo.svg" alt="Air India" className="h-6 opacity-80" />
          <span className="text-white font-bold tracking-widest uppercase text-xs ml-2">© 2026 Air India Ltd.</span>
        </div>
        
        <div className="flex flex-wrap justify-center md:justify-end items-center gap-6 text-[10px] tracking-widest uppercase text-white/70">
          <a href="#" className="hover:text-[#e31837] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#e31837] transition-colors">Terms & Conditions</a>
          <a href="#" className="hover:text-[#e31837] transition-colors">Support</a>
        </div>
      </div>
    </div>
  )
}
