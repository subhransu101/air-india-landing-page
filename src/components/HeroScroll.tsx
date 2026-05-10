import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useImagePreloader } from '../hooks/useImagePreloader'

export const HeroScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  const frameCount = 120
  const { images, isLoaded } = useImagePreloader('S1', frameCount)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  // Map scroll progress (0 to 1) to frame index (0 to 119)
  const currentFrame = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1])

  useEffect(() => {
    if (!isLoaded || images.length === 0) return

    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const render = (frameIndex: number) => {
      const img = images[Math.floor(frameIndex)]
      if (!img) return

      // Cover scaling for canvas
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height)
      const x = (canvas.width / 2) - (img.width / 2) * scale
      const y = (canvas.height / 2) - (img.height / 2) * scale

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale)
    }

    // Set initial canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      render(currentFrame.get())
    }

    window.addEventListener('resize', resizeCanvas)
    resizeCanvas() // Initial render

    const unsubscribe = currentFrame.on('change', render)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      unsubscribe()
    }
  }, [isLoaded, images, currentFrame])

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-20 bg-background">
            <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
          </div>
        )}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        
        {/* Typography Overlay */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 mix-blend-difference pointer-events-none">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter text-white uppercase mb-6 drop-shadow-lg"
          >
            A Place In The Sky,
            <br />
            Made For You.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-white/90 tracking-widest uppercase text-sm md:text-base max-w-xl font-medium drop-shadow-md"
          >
            Experience aviation redefined with Air India. Fly non-stop to the world.
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </div>
    </div>
  )
}
