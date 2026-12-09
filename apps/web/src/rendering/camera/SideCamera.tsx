import { OrthographicCamera } from '@react-three/drei/core/OrthographicCamera.js'
import { useThree } from '@react-three/fiber'

export function SideCamera() {
  const size = useThree((state) => state.size)
  // Fit the duel's width in portrait and its height on wide screens (world units).
  const zoom = Math.min(size.width / 7.4, size.height / 4.9)
  return (
    <OrthographicCamera
      makeDefault
      near={0.1}
      far={65}
      zoom={zoom}
      position={[0, 3.62, 13]}
      rotation={[-0.16, 0, 0]}
    />
  )
}
