import { useState } from 'react'
import { motion } from 'framer-motion'

const smiles = [
  "Today's reminder: You're prettier than you think.",
  "System detected: One dangerously beautiful smile.",
  "Caution: This human (you) causes unnecessary happiness to me.",
  "You're the 'aww' to my 'little idiot'.",
  "I don't need a map, I already got lost in your eyes.",
  "You're like a dictionary, you add meaning to my life.",
  "Are you a magician? Because whenever I look at you, everyone else disappears.",
  "I love you more than pizza. And that's saying a lot.",
  "Just thinking about you makes me smile like an idiot.",
  "You're my favorite notification."
]

export default function SmileGenerator() {
  const [smile, setSmile] = useState("Click the button for a smile!")

  const generate = () => {
    const idx = Math.floor(Math.random() * smiles.length)
    setSmile(smiles[idx])
  }

  return (
    <div style={{ textAlign: 'center', paddingTop: '20px' }}>
      <motion.div 
        key={smile}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="floating-card"
        style={{ minHeight: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <p style={{ fontSize: '1.2rem', fontWeight: 500, color: '#ff6b9e' }}>{smile}</p>
      </motion.div>
      <button className="cute-btn" onClick={generate} style={{ marginTop: '20px' }}>
        Generate Smile 🎀
      </button>
    </div>
  )
}
