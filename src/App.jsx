import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import BootSequence from './components/BootSequence'
import Desktop from './components/Desktop'
import Effects from './components/Effects'
import ShutdownSequence from './components/ShutdownSequence'

function App() {
  const [isBooting, setIsBooting] = useState(true)
  const [isShuttingDown, setIsShuttingDown] = useState(false)
  const [particles, setParticles] = useState([])

  // Global Easter Egg Listener
  useEffect(() => {
    let typed = ''
    const handleKeyDown = (e) => {
      typed += e.key.toLowerCase()
      if (typed.length > 20) typed = typed.slice(-20)

      if (typed.includes('hi')) {
        spawnParticles('❤️')
        typed = ''
      }
      if (typed.includes('maneef')) {
        spawnParticles('✨')
        typed = ''
      }
      if (typed.includes('kiss')) {
        spawnParticles('💋')
        typed = ''
      }
    }

    const handleShutdown = () => setIsShuttingDown(true)

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('shutdown', handleShutdown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('shutdown', handleShutdown)
    }
  }, [])

  const spawnParticles = (emoji) => {
    const newParticles = Array.from({ length: 15 }).map(() => ({
      id: Math.random(),
      emoji,
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 100,
    }))
    setParticles((prev) => [...prev, ...newParticles])

    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)))
    }, 3000)
  }

  return (
    <>
      <div className="aurora-bg" />
      <Effects particles={particles} />
      
      <AnimatePresence mode="wait">
        {isShuttingDown ? (
          <ShutdownSequence key="shutdown" />
        ) : isBooting ? (
          <BootSequence key="boot" onComplete={() => setIsBooting(false)} />
        ) : (
          <Desktop key="desktop" />
        )}
      </AnimatePresence>
    </>
  )
}

export default App
