import { motion } from 'framer-motion'

const deletedItems = [
  "My Ego",
  "Unnecessary Arguments",
  "Overthinking",
  "Being Right All The Time",
  "Sadness",
  "That time I was a dummy"
]

export default function RecycleBin() {
  return (
    <div>
      <p style={{ marginBottom: '20px', color: 'rgba(255,255,255,0.7)' }}>
        Permanently deleted items from my brain:
      </p>
      {deletedItems.map((item, idx) => (
        <motion.div 
          key={idx}
          className="floating-card"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
          style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
        >
          <span style={{ opacity: 0.5 }}>🗑️</span>
          <span style={{ textDecoration: 'line-through' }}>{item}</span>
        </motion.div>
      ))}
    </div>
  )
}
