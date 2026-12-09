import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Bake static primitives into a single draw per stand-in or piece of scenery.
export class GeometryBatch {
  private readonly parts: BufferGeometry[] = []

  add(geometry: BufferGeometry, paint: string, x = 0, y = 0, z = 0) {
    const part = geometry.index ? geometry.toNonIndexed() : geometry
    if (part !== geometry) geometry.dispose()
    part.translate(x, y, z)
    const { r, g, b } = new Color(paint)
    const colors = new Float32Array(part.getAttribute('position').count * 3)
    for (let i = 0; i < colors.length; i += 3) {
      colors[i] = r
      colors[i + 1] = g
      colors[i + 2] = b
    }
    part.setAttribute('color', new Float32BufferAttribute(colors, 3))
    this.parts.push(part)
  }

  build() {
    const result = mergeGeometries(this.parts)
    for (const part of this.parts) part.dispose()
    if (!result) throw new Error('Incompatible arena placeholder geometry.')
    return result
  }
}
