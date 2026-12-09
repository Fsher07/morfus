import { create } from 'zustand'

type Quality = 'standard' | 'low'

interface GraphicsSettings {
  quality: Quality
  setQuality: (quality: Quality) => void
}

export const useGraphicsSettings = create<GraphicsSettings>((set) => ({
  quality: 'standard',
  setQuality: (quality) => set({ quality }),
}))
