import { motion } from 'framer-motion'

export default function TinySecrets() {
  return (
    <div style={{ textAlign: 'center', paddingTop: '20px' }}>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="floating-card"
        style={{ display: 'inline-block', padding: '30px' }}
      >
        <h2 style={{ color: '#ff6b9e', marginBottom: '15px' }}>Top Secret</h2>
        <p style={{ marginBottom: '10px' }}>1. I smile at my phone way too much because of you.</p>
        <p style={{ marginBottom: '10px' }}>2. I think you're the prettiest girl ever (don't let it go to your head).</p>
        <p style={{ marginBottom: '10px' }}>3. I'm really, really lucky to have you. Even when you're angry.</p>
        <p style={{ fontSize: '2rem', marginTop: '20px' }}>🤫💖</p>
      </motion.div>
    </div>
  )
}
