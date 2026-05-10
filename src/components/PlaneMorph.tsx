import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useImagePreloader } from '../hooks/useImagePreloader'

export const PlaneMorph = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  const frameCount = 120
  const { images, isLoaded } = useImagePreloader('S2', frameCount)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  // Map scroll progress to frame index
  const currentFrame = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1])

  useEffect(() => {
    if (!isLoaded || images.length === 0) return

    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const render = (frameIndex: number) => {
      const img = images[Math.floor(frameIndex)]
      if (!img) return

      // Contain scaling for this specific component to show the whole jet
      const scale = Math.min(canvas.width / img.width, canvas.height / img.height) * 0.9
      const x = (canvas.width / 2) - (img.width / 2) * scale
      const y = (canvas.height / 2) - (img.height / 2) * scale

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale)
    }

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

  // Opacity for text elements based on scroll
  const textOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const yOffset = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [50, 0, 0, -50])

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-background" id="engineering">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-20 bg-background">
            <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
          </div>
        )}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-contain mix-blend-screen opacity-90"
        />
        
        {/* Typography Overlay */}
        <div className="absolute inset-0 z-10 flex flex-col justify-between pointer-events-none p-12 md:p-24">
          <motion.div style={{ opacity: textOpacity, y: yOffset }} className="max-w-md">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-white uppercase mb-4 drop-shadow-lg">
              The A350 Experience
            </h2>
            <p className="text-white/80 tracking-widest uppercase text-xs md:text-sm leading-relaxed drop-shadow-md">
              Step into a new age of premium air travel aboard the Air India A350. Global travel, reimagined for ultimate comfort and efficiency.
            </p>
          </motion.div>

          <motion.div style={{ opacity: textOpacity }} className="self-end text-right max-w-sm drop-shadow-md">
            <div className="border-t border-[#e31837] pt-4">
              <p className="text-white font-bold tracking-widest uppercase mb-1 text-lg">1000+</p>
              <p className="text-white/70 tracking-widest text-[10px] uppercase">Global Destinations</p>
            </div>
            <div className="border-t border-[#e31837] pt-4 mt-4">
              <p className="text-white font-bold tracking-widest uppercase mb-1 text-lg">ZIPAhead</p>
              <p className="text-white/70 tracking-widest text-[10px] uppercase">Priority Check-in</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
