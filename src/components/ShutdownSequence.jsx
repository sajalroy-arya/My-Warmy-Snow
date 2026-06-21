import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ShutdownSequence() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const sequence = async () => {
      await new Promise(r => setTimeout(r, 2000))
      setStep(1)
      await new Promise(r => setTimeout(r, 2000))
      setStep(2)
    }
    sequence()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#000',
        color: '#fff',
        zIndex: 2000
      }}
    >
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)' }}>Thank you for visiting.</p>
          </motion.div>
        )}
        {step === 1 && (
          <motion.div key="2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)' }}>System shutting down...</p>
          </motion.div>
        )}
        {step === 2 && (
          <motion.div key="3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.5)', marginBottom: '10px' }}>Mission Status:</p>
              <p style={{ fontSize: '1.2rem', color: '#ff6b9e' }}>If you smiled even once...</p>
              <p style={{ fontSize: '1.2rem', color: '#ff6b9e' }}>Objective Complete.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
