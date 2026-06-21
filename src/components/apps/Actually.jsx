import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Actually() {
  const [showKisses, setShowKisses] = useState(false)

  const sendKisses = () => {
    setShowKisses(true)
    setTimeout(() => setShowKisses(false), 5000)
    
    // Trigger global easter egg "kiss" by simulating typing
    const keys = ['k', 'i', 's', 's']
    keys.forEach(k => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: k }))
    })
  }

  const handleShutdown = () => {
    window.dispatchEvent(new Event('shutdown'))
  }

  return (
    <div style={{ textAlign: 'center', paddingTop: '10px' }}>
      <p style={{ fontStyle: 'italic', marginBottom: '20px', lineHeight: 1.6 }}>
        "If you've reached here... I just wanted to say that I'm crazy about you.
        You're my favorite idiot. Even when you're angry, you look cute (don't hit me).
        I wanted to make something silly just to see you smile.
        Here are a million kisses just for you!"
      </p>

      <button className="cute-btn" onClick={sendKisses} style={{ marginBottom: '20px' }}>
        Receive Kisses 💋
      </button>

      <div>
        <button 
          onClick={handleShutdown}
          style={{
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'rgba(255,255,255,0.5)',
            padding: '5px 10px',
            borderRadius: '5px',
            fontSize: '0.8rem',
            cursor: 'pointer',
            marginTop: '30px'
          }}
        >
          Close System
        </button>
      </div>

      <AnimatePresence>
        {showKisses && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            style={{ marginTop: '20px', fontSize: '3rem' }}
          >
            💋💋💋💋💋
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
