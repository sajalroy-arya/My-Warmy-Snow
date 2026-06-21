import { motion } from 'framer-motion'

const thoughts = [
  "I still think you'd lose an argument against a potato.",
  "If stubbornness had Olympic medals... I'd know who wins.",
  "If overthinking burned calories... you'd have abs.",
  "You're like a sour patch kid. Sour, then sweet, then screaming.",
  "I love how you can go from 'I hate everyone' to 'look at this cute puppy' in 3 seconds.",
  "Sometimes I wonder what goes on in that big head of yours."
]

export default function RandomThoughts() {
  return (
    <div>
      {thoughts.map((item, idx) => (
        <motion.div 
          key={idx}
          className="floating-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.15 }}
          style={{ background: 'rgba(192, 132, 252, 0.1)', borderColor: 'rgba(192, 132, 252, 0.3)' }}
        >
          <p style={{ fontStyle: 'italic' }}>"{item}"</p>
        </motion.div>
      ))}
    </div>
  )
}
