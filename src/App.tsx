import { useLenis } from './hooks/useLenis'
import { Navbar } from './components/Navbar'
import { HeroScroll } from './components/HeroScroll'
import { PlaneMorph } from './components/PlaneMorph'
import { GlobeFooter } from './components/GlobeFooter'

function App() {
  // Initialize Lenis smooth scroll
  useLenis()

  return (
    <div className="bg-background min-h-screen text-white font-sans selection:bg-white selection:text-background">
      <Navbar />
      <main>
        <HeroScroll />
        <PlaneMorph />
      </main>
      <GlobeFooter />
    </div>
  )
}

export default App
