import { useEffect, useMemo } from 'react'
import {
  BoxGeometry,
  ConeGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  RingGeometry,
  Shape,
  ShapeGeometry,
} from 'three'
import { GeometryBatch } from '../placeholderGeometry'

const stone = '#bfa082'
const limestone = '#dfc39a'
const bronze = '#947142'
const bayWidth = 2.15

function makeArcadeBay() {
  const half = bayWidth / 2
  const radius = 0.77
  const spring = 0.68
  const bay = new Shape()
  bay.moveTo(-half, 0)
  bay.lineTo(-radius, 0)
  bay.absarc(0, spring, radius, Math.PI, 0, true)
  bay.lineTo(radius, 0)
  bay.lineTo(half, 0)
  bay.lineTo(half, 1.72)
  bay.lineTo(-half, 1.72)
  bay.closePath()
  return new ExtrudeGeometry(bay, { depth: 0.57, bevelEnabled: false, curveSegments: 8 })
}

function makeTrainingArena() {
  const model = new GeometryBatch()
  model.add(new BoxGeometry(46, 0.2, 34), '#caac82', 0, -0.1, 4.5)
  for (const radius of [3.48, 3.57]) {
    const line = new RingGeometry(radius, radius + 0.024, 96)
    model.add(line.rotateX(-Math.PI / 2), '#9e815e', 0, 0.007)
  }

  // Terraced seating, shaded arcade and a continuous cornice.
  for (let tier = 0; tier < 4; tier++) {
    const y = tier * 0.17
    const z = -2.3 - tier * 0.38
    model.add(new BoxGeometry(31, 0.24, 1.1), stone, 0, y + 0.015, z)
    model.add(new BoxGeometry(31, 0.065, 1.13), limestone, 0, y + 0.15, z)
  }
  const bay = makeArcadeBay()
  for (let i = -7; i <= 7; i++) {
    const x = i * bayWidth
    model.add(bay.clone(), '#c2a17d', x, 0.64, -4.8)
    const post = x - bayWidth / 2
    model.add(new BoxGeometry(0.46, 0.15, 0.55), limestone, post, 0.72, -4.17)
    model.add(new CylinderGeometry(0.15, 0.19, 1.07, 10), limestone, post, 1.32, -4.12)
    model.add(new BoxGeometry(0.45, 0.14, 0.5), limestone, post, 1.9, -4.13)
    // The alternate standards have a notched hem and a small woven lozenge.
    if (i % 2 === 0) {
      const cloth = new Shape()
      cloth.moveTo(-0.205, 0)
      cloth.lineTo(-0.205, -0.79)
      cloth.lineTo(0, -0.65)
      cloth.lineTo(0.205, -0.79)
      cloth.lineTo(0.205, 0)
      cloth.closePath()
      model.add(new ShapeGeometry(cloth), '#873f38', post, 2.26, -3.83)
      model.add(new BoxGeometry(0.57, 0.055, 0.065), bronze, post, 2.27, -3.82)
      model.add(new BoxGeometry(0.12, 0.12, 0.015).rotateZ(Math.PI / 4), '#d9ae68', post, 1.95, -3.813)
    }
  }
  bay.dispose()
  model.add(new BoxGeometry(33, 0.13, 0.92), limestone, 0, 2.42, -4.52)
  model.add(new BoxGeometry(33, 0.085, 0.79), '#a17357', 0, 2.51, -4.52)

  // A second row gives depth through the arch openings.
  model.add(new BoxGeometry(40, 0.84, 0.8), '#b3a38e', 0, 0.4, -7.35)
  for (const x of [-11.4, -8.1, -7.55, -4.1, -3.6, 0.7, 4.25, 4.92, 8.3, 11.1]) {
    const height = 2.05 + 0.38 * Math.cos(x)
    model.add(new ConeGeometry(0.39, height, 7), '#717e6b', x, 0.78 + height / 2, -8.1)
  }
  return model.build()
}

function MountainRidge({ far }: { far?: boolean }) {
  const geometry = useMemo(() => {
    const heights = far
      ? [0.8, 1.68, 1.15, 2.12, 1.48, 1.22, 1.85, 1.58, 2.2, 1.86, 1.53, 2.1, 0.92]
      : [1.4, 1.9, 1.15, 1.78, 2.19, 1.56, 1.13, 1.52, 2.08, 1.74, 2.41, 1.81, 1.25]
    const outline = new Shape()
    outline.moveTo(-24, -4)
    heights.forEach((height, i) => outline.lineTo(-24 + i * 4, height))
    outline.lineTo(24, -4)
    outline.closePath()
    return new ShapeGeometry(outline)
  }, [far])
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <mesh geometry={geometry} position={[far ? 2.4 : 0, 0, far ? -15 : -10.8]}>
      <meshBasicMaterial color={far ? '#b3b6ac' : '#a1a596'} toneMapped={false} />
    </mesh>
  )
}

export function TrainingArena() {
  const geometry = useMemo(makeTrainingArena, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <>
      <MountainRidge far />
      <MountainRidge />
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial vertexColors flatShading roughness={1} />
      </mesh>
    </>
  )
}
