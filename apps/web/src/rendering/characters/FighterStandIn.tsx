import { useEffect, useMemo } from 'react'
import {
  BoxGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
  Quaternion,
  SphereGeometry,
  Vector3,
} from 'three'
import { GeometryBatch } from '../placeholderGeometry'

type Role = 'gladiator' | 'guard'
type Point = [number, number, number]

function makeFighter(role: Role) {
  const model = new GeometryBatch()
  const guard = role === 'guard'
  const metal = guard ? '#58676a' : '#aa7641'
  const trim = guard ? '#b4ac8e' : '#e0ad5c'
  const cloth = guard ? '#235353' : '#942f2f'
  const skin = guard ? '#a77658' : '#bc8765'
  const leather = '#48352e'

  function segment(a: Point, b: Point, base: number, tip: number, color: string, sides = 7) {
    const from = new Vector3(...a)
    const direction = new Vector3(...b).sub(from)
    const middle = from.addScaledVector(direction, 0.5)
    const geometry = new CylinderGeometry(tip, base, direction.length(), sides)
    geometry.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction.normalize()))
    model.add(geometry, color, middle.x, middle.y, middle.z)
  }

  // Feet are planted apart. The near arm and shield read against the far arm.
  for (const side of [-1, 1]) {
    const foot = side * 0.28
    const z = side * 0.11
    segment([side * 0.12, 1.03, z], [foot * 0.78, 0.56, z], 0.15, 0.11, skin)
    segment([foot * 0.78, 0.57, z], [foot, 0.16, z], 0.125, 0.082, metal)
    model.add(
      new CylinderGeometry(0.105, 0.13, 0.13, 7).scale(1.46, 1, 0.84),
      leather,
      foot + 0.045,
      0.073,
      z,
    )
  }
  model.add(new CylinderGeometry(0.245, 0.35, 0.32, 9).scale(1, 1, 0.83), cloth, 0, 0.99)
  model.add(new CylinderGeometry(0.345, 0.235, 0.52, 8).scale(1, 1, 0.82), metal, 0, 1.39)
  model.add(new CylinderGeometry(0.255, 0.25, 0.09, 9), leather, 0, 1.15)
  model.add(new BoxGeometry(0.14, 0.085, 0.035), trim, 0, 1.15, 0.24)
  model.add(new CylinderGeometry(0.12, 0.13, 0.18, 7), skin, 0.035, 1.7)
  segment([-0.16, 1.56, 0.16], [-0.26, 1.19, 0.25], 0.12, 0.095, skin)
  segment([-0.26, 1.19, 0.25], [0.13, 1.25, 0.35], 0.095, 0.073, leather)
  segment([0.18, 1.56, -0.13], [0.33, 1.15, -0.18], 0.13, 0.1, skin)
  segment([0.33, 1.15, -0.18], [0.58, 1.24, -0.07], 0.1, 0.078, skin)
  model.add(new IcosahedronGeometry(0.21).scale(1.02, 0.7, 1), trim, -0.17, 1.58, 0.13)

  model.add(new IcosahedronGeometry(0.225, 1).scale(0.94, 1.18, 0.88), skin, 0.05, 1.91)
  model.add(new SphereGeometry(0.26, 10, 5, 0, Math.PI * 2, 0, Math.PI * 0.57), metal, 0.02, 1.94)
  model.add(new CylinderGeometry(0.265, 0.25, 0.055, 10), trim, 0.035, 1.96)
  model.add(new BoxGeometry(0.135, 0.22, 0.065).rotateZ(-0.19), metal, -0.047, 1.85, 0.168)
  model.add(new BoxGeometry(0.128, 0.035, 0.035).rotateY(0.36), '#45372f', 0.151, 1.916, 0.15)
  model.add(new BoxGeometry(0.047, 0.127, 0.065).rotateZ(0.12), metal, 0.255, 1.9, 0.045)
  if (!guard) {
    model.add(new SphereGeometry(1, 10, 6).scale(0.29, 0.14, 0.065), cloth, -0.055, 2.19)
  }

  const shield = (radius: number, depth: number) =>
    new CylinderGeometry(radius, radius, depth, guard ? 8 : 12)
      .rotateX(Math.PI / 2)
      .scale(guard ? 0.74 : 0.92, 1, 1)
      .rotateY(0.25)
  model.add(shield(0.41, 0.075), trim, 0.1, 1.24, 0.37)
  model.add(shield(0.367, 0.085), cloth, 0.11, 1.24, 0.394)
  model.add(new IcosahedronGeometry(0.135, 0).scale(1, 1, 0.65), trim, 0.125, 1.24, 0.45)
  if (guard) {
    segment([0.4, 0.14, -0.08], [0.83, 2.5, -0.08], 0.026, 0.026, leather)
    segment([0.83, 2.5, -0.08], [0.89, 2.8, -0.08], 0.083, 0, trim, 4)
  } else {
    segment([0.5, 1.15, -0.07], [0.71, 1.38, -0.07], 0.05, 0.05, leather)
    model.add(new BoxGeometry(0.25, 0.055, 0.09).rotateZ(-0.72), trim, 0.71, 1.38, -0.07)
    segment([0.72, 1.39, -0.07], [1.13, 1.86, -0.07], 0.09, 0.064, '#c6ccc4', 4)
    segment([1.13, 1.86, -0.07], [1.25, 2.0, -0.07], 0.064, 0, '#c6ccc4', 4)
  }
  return model.build()
}

export function FighterStandIn({ role }: { role: Role }) {
  const geometry = useMemo(() => makeFighter(role), [role])
  useEffect(() => () => geometry.dispose(), [geometry])
  const isGuard = role === 'guard'
  return (
    <mesh
      geometry={geometry}
      position-x={isGuard ? 1.57 : -1.57}
      scale-x={isGuard ? -1 : 1}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial vertexColors flatShading roughness={0.85} />
    </mesh>
  )
}
