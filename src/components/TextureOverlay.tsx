import type { TextureType } from '../types'
import { getTextureCSS } from '../services/textures'

interface TextureOverlayProps {
  type: TextureType
}

export function TextureOverlay({ type }: TextureOverlayProps) {
  if (type === 'none' || type === 'particles') return null

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{
        backgroundImage: getTextureCSS(type),
        backgroundRepeat: 'repeat',
        mixBlendMode: 'overlay',
      }}
    />
  )
}
