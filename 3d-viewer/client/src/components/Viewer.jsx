import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import { Suspense, useEffect } from 'react'

function Model({ url, wireframe }) {
  const { scene } = useGLTF(url)

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material.wireframe = wireframe
      }
    })
  }, [scene, wireframe])

  return <primitive object={scene} />
}

export default function Viewer({ modelUrl, bgColor, wireframe }) {
  return (
    <Canvas camera={{ position: [0, 1.5, 5], fov: 50 }}>
      <color attach="background" args={[bgColor]} />

      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 2]} intensity={2} />

      <Suspense fallback={null}>
        <Model url={modelUrl} wireframe={wireframe} />
      </Suspense>

      <OrbitControls makeDefault />
    </Canvas>
  )
}