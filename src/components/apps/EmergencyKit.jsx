import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function EmergencyKit() {
  const [message, setMessage] = useState('')

  const handleAction = (type) => {
    const messages = {
      motivation: "You've survived every bad day so far. You're stronger than you think, Maneef.",
      laugh: "Stop arguing with mosquitoes. You're better than that.",
      confidence: "You're literally the most beautiful girl I know.",
      break: "Drink water. Take a deep breath. I'll always be here."
    }
    setMessage(messages[type])
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
        <button className="cute-btn" onClick={() => handleAction('motivation')}>Need Motivation</button>
        <button className="cute-btn" onClick={() => handleAction('laugh')}>Need a Laugh</button>
        <button className="cute-btn" onClick={() => handleAction('confidence')}>Need Confidence</button>
        <button className="cute-btn" onClick={() => handleAction('break')}>Need a Break</button>
      </div>

      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="floating-card"
            style={{ background: 'rgba(96, 165, 250, 0.2)' }}
          >
            <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>{message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
