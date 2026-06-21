import { motion } from 'framer-motion'

const items = [
  "Your laugh that sounds like a little snort sometimes.",
  "The way you overreact to tiny things (it's adorable).",
  "Your random out-of-nowhere voice notes.",
  "Your incredibly cute smile.",
  "Your chaotic energy when you're excited.",
  "How you secretly care so much even when you act tough.",
  "The way your nose scrunches up.",
  "Your warm hugs (even virtual ones).",
  "Every single kiss you send my way. 💋"
]

export default function FavoriteThings() {
  return (
    <div>
      <p style={{ marginBottom: '20px', color: 'rgba(255,255,255,0.8)' }}>
        Just a small list of why you're my favorite idiot...
      </p>
      {items.map((item, idx) => (
        <motion.div 
          key={idx}
          className="floating-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
        >
          <p>{item}</p>
        </motion.div>
      ))}
    </div>
  )
}
