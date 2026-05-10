import { useState, useEffect } from 'react'

export const useImagePreloader = (sequenceFolder: string, frameCount: number) => {
  const [images, setImages] = useState<HTMLImageElement[]>([])
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    let loadedCount = 0
    const imgArray: HTMLImageElement[] = []

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image()
      const paddedIndex = i.toString().padStart(3, '0')
      img.src = `/${sequenceFolder}/ezgif-frame-${paddedIndex}.jpg`
      
      img.onload = () => {
        loadedCount++
        setLoadingProgress((loadedCount / frameCount) * 100)
        if (loadedCount === frameCount) {
          setIsLoaded(true)
        }
      }
      img.onerror = () => {
        // Handle error gracefully if a frame is missing
        loadedCount++
        setLoadingProgress((loadedCount / frameCount) * 100)
        if (loadedCount === frameCount) {
          setIsLoaded(true)
        }
      }

      imgArray.push(img)
    }

    setImages(imgArray)
  }, [sequenceFolder, frameCount])

  return { images, loadingProgress, isLoaded }
}
