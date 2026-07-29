import { useEffect, useRef, useState } from 'react'
import type { BackgroundType, BackgroundProvider, SolidStyle, TextureType } from '../types'

interface BackgroundLayerProps {
  type: BackgroundType
  provider: BackgroundProvider
  keyword: string
  imageUrl: string
  videoUrl: string
  solidStyle: SolidStyle
  solidColor: string
  solidSecondary: string
  brightness: number
  blur: number
  fadeInTime: number
  muteVideo: boolean
  volume: number
  loop: boolean
  playbackSpeed: number
  textureOverlay: TextureType
  loading: boolean
}

export function BackgroundLayer({
  type, provider: _provider, keyword: _keyword, imageUrl, videoUrl,
  solidStyle, solidColor, solidSecondary,
  brightness, blur, fadeInTime, muteVideo, volume, loop, playbackSpeed,
  textureOverlay: _textureOverlay, loading: _loading,
}: BackgroundLayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muteVideo
      videoRef.current.volume = volume / 100
      videoRef.current.playbackRate = playbackSpeed
    }
  }, [muteVideo, volume, playbackSpeed])

  useEffect(() => {
    setLoaded(false)
  }, [imageUrl, videoUrl, type])

  const baseStyle: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    zIndex: 0,
    transition: `opacity ${fadeInTime}ms ease-in-out`,
    opacity: loaded || type === 'solid' ? 1 : 0,
  }

  const getSolidBg = (): string => {
    switch (solidStyle) {
      case 'gradient':
        return `linear-gradient(135deg, ${solidColor}, ${solidSecondary})`
      case 'animated':
        return `linear-gradient(-45deg, ${solidColor}, ${solidSecondary}, ${solidColor}, ${solidSecondary})`
      case 'glass':
        return `linear-gradient(135deg, ${solidColor}cc, ${solidSecondary}88)`
      case 'aurora':
        return `radial-gradient(ellipse at 20% 50%, ${solidColor}44 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, ${solidSecondary}44 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, ${solidColor}22 0%, transparent 50%)`
      case 'mesh':
        return `radial-gradient(at 40% 20%, ${solidColor}66 0px, transparent 50%), radial-gradient(at 80% 80%, ${solidSecondary}44 0px, transparent 50%), radial-gradient(at 0% 50%, ${solidColor}33 0px, transparent 50%)`
      default:
        return solidColor
    }
  }

  if (type === 'solid') {
    return (
      <div
        style={{
          ...baseStyle,
          opacity: 1,
          background: getSolidBg(),
          backgroundSize: solidStyle === 'animated' ? '400% 400%' : undefined,
          animation: solidStyle === 'animated' ? 'gradientShift 8s ease infinite' : undefined,
        }}
      />
    )
  }

  if (type === 'videos' && videoUrl) {
    return (
      <div style={baseStyle}>
        <video
          ref={videoRef}
          autoPlay
          loop={loop}
          playsInline
          muted={muteVideo}
          style={{
            width: '100vw',
            height: '100vh',
            objectFit: 'cover',
            filter: `brightness(${brightness}%) blur(${blur}px)`,
          }}
          onCanPlay={() => setLoaded(true)}
        >
          <source src={videoUrl} />
        </video>
      </div>
    )
  }

  if (type === 'urls' && imageUrl) {
    return (
      <div
        style={{
          ...baseStyle,
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: `brightness(${brightness}%) blur(${blur}px)`,
        }}
      >
        <img
          ref={imgRef}
          src={imageUrl}
          alt=""
          className="hidden"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
        />
      </div>
    )
  }

  if (type === 'local' && videoUrl) {
    return (
      <div style={baseStyle}>
        <video
          ref={videoRef}
          autoPlay
          loop={loop}
          playsInline
          muted={muteVideo}
          style={{
            width: '100vw',
            height: '100vh',
            objectFit: 'cover',
            filter: `brightness(${brightness}%) blur(${blur}px)`,
          }}
          onCanPlay={() => setLoaded(true)}
        >
          <source src={videoUrl} />
        </video>
      </div>
    )
  }

  if ((type === 'images' || type === 'local') && imageUrl) {
    return (
      <div
        style={{
          ...baseStyle,
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: `brightness(${brightness}%) blur(${blur}px)`,
          transform: 'scale(1.05)',
        }}
      >
        <img
          ref={imgRef}
          src={imageUrl}
          alt=""
          className="hidden"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
        />
      </div>
    )
  }

  return (
    <div
      style={{
        ...baseStyle,
        opacity: 1,
        background: solidStyle === 'gradient' || solidStyle === 'animated'
          ? `linear-gradient(135deg, ${solidColor}, ${solidSecondary})`
          : solidColor,
      }}
    />
  )
}
