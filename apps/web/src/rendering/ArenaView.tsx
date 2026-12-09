import { useEffect, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { useGraphicsSettings } from '../stores/graphics'
import { SideCamera } from './camera/SideCamera'
import { FighterStandIn } from './characters/FighterStandIn'
import { TrainingArena } from './environments/TrainingArena'

function ArenaScene({ onContextLoss }: { onContextLoss: (lost: boolean) => void }) {
  const gl = useThree((state) => state.gl)
  const invalidate = useThree((state) => state.invalidate)
  useEffect(() => {
    const canvas = gl.domElement
    const lost = () => onContextLoss(true)
    const restored = () => {
      onContextLoss(false)
      invalidate()
    }
    canvas.addEventListener('webglcontextlost', lost)
    canvas.addEventListener('webglcontextrestored', restored)
    return () => {
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', restored)
    }
  }, [gl, invalidate, onContextLoss])

  return (
    <>
      <SideCamera />
      <hemisphereLight args={['#e8edf3', '#ab9580', 1.55]} />
      <directionalLight
        position={[-5, 8, 4]}
        color="#ffead2"
        intensity={2.15}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-normalBias={0.015}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
      />
      <TrainingArena />
      <FighterStandIn role="gladiator" />
      <FighterStandIn role="guard" />
    </>
  )
}

export default function ArenaView() {
  const quality = useGraphicsSettings((state) => state.quality)
  const [lost, setLost] = useState(false)
  return (
    <>
      <Canvas
        frameloop="demand"
        shadows="percentage"
        dpr={quality === 'low' ? 1 : [1, 1.5]}
        role="img"
        aria-label="A bronze gladiator and a training guard face each other on the sand, in front of a Roman arcade."
      >
        <ArenaScene onContextLoss={setLost} />
      </Canvas>
      {lost && (
        <p className="arena-message" role="status">
          Graphics paused. Waiting for WebGL2 to reconnect.
        </p>
      )}
    </>
  )
}
