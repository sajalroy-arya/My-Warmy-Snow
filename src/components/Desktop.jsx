import { useState, useEffect } from 'react'
import { FolderHeart, Sparkles, KeySquare, HeartHandshake, Smile, Trash2 } from 'lucide-react'
import Window from './Window'
import FavoriteThings from './apps/FavoriteThings'
import RandomThoughts from './apps/RandomThoughts'
import TinySecrets from './apps/TinySecrets'
import EmergencyKit from './apps/EmergencyKit'
import SmileGenerator from './apps/SmileGenerator'
import RecycleBin from './apps/RecycleBin'
import Actually from './apps/Actually'

const APPS = [
  { id: 'favorites', name: 'Favorite Things', icon: FolderHeart, component: FavoriteThings },
  { id: 'thoughts', name: 'Random Thoughts', icon: Sparkles, component: RandomThoughts },
  { id: 'secrets', name: 'Tiny Secrets', icon: KeySquare, component: TinySecrets },
  { id: 'emergency', name: 'Emergency Kit', icon: HeartHandshake, component: EmergencyKit },
  { id: 'smile', name: 'Smile Generator', icon: Smile, component: SmileGenerator },
  { id: 'recycle', name: 'Recycle Bin', icon: Trash2, component: RecycleBin }
]

export default function Desktop() {
  const [activeApp, setActiveApp] = useState(null)
  const [konamiIdx, setKonamiIdx] = useState(0)

  useEffect(() => {
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
    
    const handleKeyDown = (e) => {
      if (e.key === konamiSequence[konamiIdx]) {
        if (konamiIdx === konamiSequence.length - 1) {
          setActiveApp({ id: 'actually', name: 'Actually...', component: Actually })
          setKonamiIdx(0)
        } else {
          setKonamiIdx(prev => prev + 1)
        }
      } else {
        setKonamiIdx(0)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [konamiIdx])

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <div 
        style={{ 
          padding: '40px 20px', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '20px',
          alignItems: 'start'
        }}
      >
        {APPS.map((app) => (
          <div key={app.id} className="icon-btn" onClick={() => setActiveApp(app)}>
            <app.icon size={48} color="#ff6b9e" strokeWidth={1.5} />
            <span>{app.name}</span>
          </div>
        ))}
      </div>

      {activeApp && (
        <Window title={activeApp.name} onClose={() => setActiveApp(null)}>
          <activeApp.component onClose={() => setActiveApp(null)} />
        </Window>
      )}
    </div>
  )
}
