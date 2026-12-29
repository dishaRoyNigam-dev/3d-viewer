import { useState } from 'react'
import Viewer from './components/Viewer'

export default function App() {
  const [bgColor, setBgColor] = useState('#111827')
  const [wireframe, setWireframe] = useState(false)
  const modelUrl = '/models/DamagedHelmet.glb'

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>3D Product Viewer</h2>

        <label>
          Background Color
          <input
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
          />
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={wireframe}
            onChange={(e) => setWireframe(e.target.checked)}
          />
          Wireframe Mode
        </label>

        <p style={{ marginTop: 'auto', fontSize: 12, color: '#6b7280' }}>
          Drag: rotate · Scroll: zoom · Right-drag: pan
        </p>
      </aside>

      <main className="viewer">
        <Viewer modelUrl={modelUrl} bgColor={bgColor} wireframe={wireframe} />
      </main>
    </div>
  )
}