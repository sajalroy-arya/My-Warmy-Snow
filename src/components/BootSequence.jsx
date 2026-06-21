import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function BootSequence({ onComplete }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const sequence = async () => {
      await new Promise(r => setTimeout(r, 2000))
      setStep(1)
      await new Promise(r => setTimeout(r, 1500))
      setStep(2)
      await new Promise(r => setTimeout(r, 2000))
      setStep(3)
      await new Promise(r => setTimeout(r, 2000))
      setStep(4)
      await new Promise(r => setTimeout(r, 1500))
      onComplete()
    }
    sequence()
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0a0a0f',
        color: '#fff',
        zIndex: 1000
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{ marginBottom: '2rem', textAlign: 'center', padding: '0 20px' }}
      >
        <h1 style={{ fontSize: '2rem', fontWeight: 300, letterSpacing: '2px', color: '#ff6b9e' }}>
          My Warmy Snow
        </h1>
      </motion.div>

      <div style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">
          {step === 1 && <FadeText key="1">Loading... ██████░░░░</FadeText>}
          {step === 2 && <FadeText key="2">Checking Happiness... ✨</FadeText>}
          {step === 3 && <FadeText key="3">Loading Memories... 💖</FadeText>}
          {step === 4 && <FadeText key="4">System Ready. 🎀</FadeText>}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function FadeText({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5 }}
      style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', textAlign: 'center' }}
    >
      {children}
    </motion.div>
  )
}
