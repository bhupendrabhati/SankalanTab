import { useState, useRef, useCallback, useEffect } from 'react'

interface PomodoroConfig {
  workDuration: number
  breakDuration: number
  longBreakDuration: number
  sessionsBeforeLongBreak: number
  alarmSound: string
  alarmVolume: number
}

export function usePomodoro(config: PomodoroConfig) {
  const [mode, setMode] = useState<'work' | 'break' | 'long-break'>('work')
  const [timeRemaining, setTimeRemaining] = useState(config.workDuration)
  const [isRunning, setIsRunning] = useState(false)
  const [sessionsCompleted, setSessionsCompleted] = useState(0)
  const [isAlarming, setIsAlarming] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval>>()
  const alarmRef = useRef<{ stop: () => void } | null>(null)
  const modeRef = useRef(mode)
  const sessionsRef = useRef(sessionsCompleted)
  const configRef = useRef(config)
  const completedRef = useRef(false)

  useEffect(() => { modeRef.current = mode }, [mode])
  useEffect(() => { sessionsRef.current = sessionsCompleted }, [sessionsCompleted])
  useEffect(() => { configRef.current = config }, [config])

  useEffect(() => {
    if (!isRunning) {
      const cfg = configRef.current
      if (mode === 'work') setTimeRemaining(cfg.workDuration)
      else if (mode === 'break') setTimeRemaining(cfg.breakDuration)
      else setTimeRemaining(cfg.longBreakDuration)
      completedRef.current = false
    }
  }, [config.workDuration, config.breakDuration, config.longBreakDuration, mode, isRunning])

  useEffect(() => {
    const cfg = configRef.current
    if (mode === 'work') setTimeRemaining(cfg.workDuration)
    else if (mode === 'break') setTimeRemaining(cfg.breakDuration)
    else setTimeRemaining(cfg.longBreakDuration)
    completedRef.current = false
  }, [mode])

  const stopAlarm = useCallback(() => {
    if (alarmRef.current) {
      alarmRef.current.stop()
      alarmRef.current = null
    }
    setIsAlarming(false)
  }, [])

  const playAlarm = useCallback(async (sound: string, volume: number) => {
    const vol = Math.min(1, Math.max(0, volume / 100))
    if (sound && sound !== 'default') {
      try {
        const audio = new Audio(sound)
        audio.volume = vol
        audio.loop = true
        await audio.play()
        alarmRef.current = { stop: () => { audio.pause(); audio.currentTime = 0 } }
        return
      } catch {}
    }
    try {
      const ctx = new AudioContext()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 880
      osc.type = 'square'
      const now = ctx.currentTime
      const beepCount = 200
      for (let i = 0; i < beepCount; i++) {
        const t = now + i * 0.4
        gain.gain.setValueAtTime(vol * 0.6, t)
        gain.gain.setValueAtTime(0, t + 0.2)
      }
      osc.start(now)
      alarmRef.current = { stop: () => { try { osc.stop(); ctx.close() } catch {} } }
    } catch {}
  }, [])

  useEffect(() => {
    if (!isRunning || timeRemaining > 0 || completedRef.current) return
    completedRef.current = true
    clearInterval(intervalRef.current)
    setIsRunning(false)
    setIsAlarming(true)
    const cfg = configRef.current
    playAlarm(cfg.alarmSound, cfg.alarmVolume)
    const m = modeRef.current
    const sc = sessionsRef.current
    if (m === 'work') {
      const newCount = sc + 1
      setSessionsCompleted(newCount)
      if (newCount % cfg.sessionsBeforeLongBreak === 0) {
        setMode('long-break')
      } else {
        setMode('break')
      }
    } else {
      setMode('work')
    }
  }, [isRunning, timeRemaining, playAlarm])

  const start = useCallback(() => {
    if (alarmRef.current) {
      alarmRef.current.stop()
      alarmRef.current = null
    }
    setIsAlarming(false)
    completedRef.current = false
    if (intervalRef.current) clearInterval(intervalRef.current)
    setIsRunning(true)
    intervalRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) return 0
        return prev - 1
      })
    }, 1000)
  }, [])

  const pause = useCallback(() => {
    if (alarmRef.current) {
      alarmRef.current.stop()
      alarmRef.current = null
    }
    setIsAlarming(false)
    setIsRunning(false)
    completedRef.current = true
    if (intervalRef.current) clearInterval(intervalRef.current)
  }, [])

  const reset = useCallback(() => {
    if (alarmRef.current) {
      alarmRef.current.stop()
      alarmRef.current = null
    }
    setIsAlarming(false)
    setIsRunning(false)
    completedRef.current = true
    if (intervalRef.current) clearInterval(intervalRef.current)
    setMode('work')
    setTimeRemaining(configRef.current.workDuration)
    setSessionsCompleted(0)
  }, [])

  const skip = useCallback(() => {
    if (alarmRef.current) {
      alarmRef.current.stop()
      alarmRef.current = null
    }
    setIsAlarming(false)
    setIsRunning(false)
    completedRef.current = true
    if (intervalRef.current) clearInterval(intervalRef.current)
    const m = modeRef.current
    const sc = sessionsRef.current
    const cfg = configRef.current
    if (m === 'work') {
      const newCount = sc + 1
      setSessionsCompleted(newCount)
      if (newCount % cfg.sessionsBeforeLongBreak === 0) {
        setMode('long-break')
      } else {
        setMode('break')
      }
    } else {
      setMode('work')
    }
  }, [])

  useEffect(() => {
    return () => {
      if (alarmRef.current) {
        alarmRef.current.stop()
        alarmRef.current = null
      }
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  const minutes = Math.floor(timeRemaining / 60)
  const seconds = timeRemaining % 60
  const progress = mode === 'work'
    ? 1 - timeRemaining / config.workDuration
    : mode === 'break'
    ? 1 - timeRemaining / config.breakDuration
    : 1 - timeRemaining / config.longBreakDuration

  return {
    mode,
    timeRemaining,
    isRunning,
    sessionsCompleted,
    isAlarming,
    minutes,
    seconds,
    progress,
    start,
    pause,
    reset,
    skip,
    stopAlarm,
  }
}
