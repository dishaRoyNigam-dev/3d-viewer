import { useState, useEffect } from 'react'
import Viewer from './components/Viewer'
import { uploadModel, saveSettings, fetchSettings } from './api'

export default function App() {
  const [bgColor, setBgColor] = useState('#111827')
  const [wireframe, setWireframe] = useState(false)
  const [modelUrl, setModelUrl] = useState('/models/DamagedHelmet.glb')
  const [status, setStatus] = useState('')

  // On load: backend se saved settings fetch karo
  useEffect(() => {
    fetchSettings()
      .then((s) => {
        if (!s) return
        setBgColor(s.background || '#111827')
        setWireframe(!!s.wireframe)
        if (s.modelUrl) setModelUrl(s.modelUrl)
      })
      .catch(() => {})
  }, [])

  async function handleUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setStatus('Uploading...')
    try {
      const { fileUrl } = await uploadModel(file)
      setModelUrl(fileUrl)
      setStatus('Uploaded ✓')
    } catch (err) {
      setStatus(`Error: ${err.message}`)
    }
  }

  async function handleSave() {
    setStatus('Saving...')
    try {
      await saveSettings({ background: bgColor, wireframe, modelUrl })
      setStatus('Settings saved ✓')
    } catch (err) {
      setStatus(`Error: ${err.message}`)
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>3D Product Viewer</h2>

        <label>
          Upload Model (.glb / .gltf)
          <input type="file" accept=".glb,.gltf" onChange={handleUpload} />
        </label>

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

        <button onClick={handleSave}>Save Settings</button>

        {status && <p style={{ fontSize: 12, color: '#93c5fd' }}>{status}</p>}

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