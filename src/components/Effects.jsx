import { motion } from 'framer-motion'

export default function Effects({ particles }) {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', zIndex: 9999 }}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="particle"
          initial={{ x: p.x, y: p.y, opacity: 1, scale: 0.5 }}
          animate={{
            y: p.y - window.innerHeight - 200,
            opacity: 0,
            scale: 2,
            rotate: Math.random() * 360,
          }}
          transition={{ duration: 2 + Math.random() * 2, ease: "easeOut" }}
          style={{ fontSize: '2rem' }}
        >
          {p.emoji}
        </motion.div>
      ))}
    </div>
  )
}
