import { X, Check, Plus, Trash2, Upload, ChevronDown, Settings, Palette, Image, Sun, Clock, CloudSun, Link2, Quote, Timer, Globe, Music, FileAudio } from 'lucide-react'
import { useState, useEffect, useCallback, useRef } from 'react'
import { useSettingsStore } from '../store'
import { LocalFileManager } from '../components/LocalFileManager'

const SECTION_ICONS: Record<string, React.ReactNode> = {
  Theme: <Settings className="w-3.5 h-3.5" />,
  'Tab Appearance': <Sun className="w-3.5 h-3.5" />,
  'Color & Fonts': <Palette className="w-3.5 h-3.5" />,
  Background: <Image className="w-3.5 h-3.5" />,
  Greeting: <Sun className="w-3.5 h-3.5" />,
  'Time & Date': <Clock className="w-3.5 h-3.5" />,
  Weather: <CloudSun className="w-3.5 h-3.5" />,
  'Quick Links': <Link2 className="w-3.5 h-3.5" />,
  Quotes: <Quote className="w-3.5 h-3.5" />,
  'Pomodoro Timer': <Timer className="w-3.5 h-3.5" />,
  'World Clocks': <Globe className="w-3.5 h-3.5" />,
}

const DEFAULT_OPEN = new Set(['Theme', 'Color & Fonts', 'Background', 'Pomodoro Timer'])

function CollapsibleSection({ label, defaultOpen, children, icon }: { label: string; defaultOpen?: boolean; children: React.ReactNode; icon?: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen ?? false)

  return (
    <div className="glass-card overflow-hidden border border-[var(--glass-border)]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[var(--surface-raised)] cursor-pointer"
      >
        <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] shrink-0">
          {icon}
        </span>
        <span className="text-sm font-semibold text-[var(--fg)] flex-1">{label}</span>
        <ChevronDown
          className={`w-4 h-4 text-[var(--muted)] transition-transform duration-300 ${open ? 'rotate-0' : '-rotate-90'}`}
        />
      </button>
      <div
        className={`transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
          open ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="px-4 pb-4 pt-1 space-y-3 border-t border-[var(--border)]">
          {children}
        </div>
      </div>
    </div>
  )
}

function ColorPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLInputElement>(null)
  return (
    <div className="relative">
      <input
        ref={ref}
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="hidden"
      />
      <div
        onClick={() => ref.current?.click()}
        className="input-field flex items-center gap-2 cursor-pointer"
      >
        <div className="w-5 h-5 rounded-md border border-[var(--border)] shrink-0" style={{ background: value }} />
        <span className="text-xs text-[var(--muted)]">{value}</span>
      </div>
    </div>
  )
}

function DurationInput({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  const hrs = Math.floor(value / 3600)
  const mins = Math.floor((value % 3600) / 60)
  const secs = value % 60

  const update = (h: number, m: number, s: number) => {
    onChange(h * 3600 + m * 60 + s)
  }

  return (
    <div>
      <label className="block text-xs text-[var(--muted)] mb-1.5">{label}</label>
      <div className="flex gap-2 items-center">
        <div className="flex-1">
          <input
            type="number"
            min={0}
            max={99}
            value={hrs}
            onChange={(e) => update(Math.max(0, Number(e.target.value) || 0), mins, secs)}
            className="input-field text-center"
            placeholder="HH"
          />
          <span className="block text-[10px] text-[var(--subtle)] text-center mt-0.5">Hours</span>
        </div>
        <span className="text-[var(--muted)] font-bold text-lg">:</span>
        <div className="flex-1">
          <input
            type="number"
            min={0}
            max={59}
            value={mins}
            onChange={(e) => update(hrs, Math.min(59, Math.max(0, Number(e.target.value) || 0)), secs)}
            className="input-field text-center"
            placeholder="MM"
          />
          <span className="block text-[10px] text-[var(--subtle)] text-center mt-0.5">Minutes</span>
        </div>
        <span className="text-[var(--muted)] font-bold text-lg">:</span>
        <div className="flex-1">
          <input
            type="number"
            min={0}
            max={59}
            value={secs}
            onChange={(e) => update(hrs, mins, Math.min(59, Math.max(0, Number(e.target.value) || 0)))}
            className="input-field text-center"
            placeholder="SS"
          />
          <span className="block text-[10px] text-[var(--subtle)] text-center mt-0.5">Seconds</span>
        </div>
      </div>
    </div>
  )
}

export function SettingsPanel() {
  const {
    settings, draft, setDraftSetting, updateDraftNestedSetting,
    commitDraft,
    settingsPanelOpen, setSettingsPanelOpen,
    resetSettings,
  } = useSettingsStore()

  const s = draft ?? settings

  const [newCity, setNewCity] = useState('')
  const [localFileManagerOpen, setLocalFileManagerOpen] = useState(false)
  const [savedToast, setSavedToast] = useState(false)
  const alarmFileRef = useRef<HTMLInputElement>(null)

  const close = useCallback(() => setSettingsPanelOpen(false), [setSettingsPanelOpen])

  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!settingsPanelOpen) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [close, settingsPanelOpen])

  useEffect(() => {
    if (settingsPanelOpen) {
      panelRef.current?.focus()
    }
  }, [settingsPanelOpen])

  const handleSave = () => {
    commitDraft()
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 2000)
  }

  if (!settingsPanelOpen) return null

  const addCity = () => {
    const city = newCity.trim()
    if (!city) return
    const locs = [...s.weather.locations, city]
    updateDraftNestedSetting('weather', 'locations', locs)
    setNewCity('')
  }

  const removeCity = (city: string) => {
    const locs = s.weather.locations.filter((c: string) => c !== city)
    updateDraftNestedSetting('weather', 'locations', locs)
  }

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-[999]"
        onClick={close}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Settings"
        tabIndex={-1}
        className="fixed top-0 right-0 h-full w-full max-w-md z-[1000] glass-panel overflow-y-auto animate-slide-in-right"
      >
        <div className="flex items-center justify-between p-5 border-b border-[var(--border)]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center">
              <Settings className="w-4 h-4 text-[var(--accent)]" />
            </div>
            <h2 className="text-lg font-semibold text-[var(--fg)]">Settings</h2>
          </div>
          <button
            onClick={close}
            aria-label="Close settings"
            className="visionos-btn-icon w-9 h-9"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {savedToast && (
          <div className="px-5 pt-3">
            <div className="text-xs text-center text-green-400 font-medium animate-fade-in bg-green-500/10 py-2 rounded-xl">
              Settings saved ✓
            </div>
          </div>
        )}

        <div className="p-5 space-y-3">
          {/* Theme */}
          <CollapsibleSection label="Theme" defaultOpen icon={SECTION_ICONS['Theme']}>
            <Select
              value={s.theme}
              onChange={(v) => setDraftSetting('theme', v as any)}
              options={[
                { value: 'system', label: 'System' },
                { value: 'night', label: 'At Night' },
                { value: 'enabled', label: 'Dark' },
                { value: 'disabled', label: 'Light' },
              ]}
            />
          </CollapsibleSection>

          {/* Tab Appearance */}
          <CollapsibleSection label="Tab Appearance" icon={SECTION_ICONS['Tab Appearance']}>
            <Select
              value={s.appearance}
              onChange={(v) => setDraftSetting('appearance', v as any)}
              options={[
                { value: 'new-tab', label: 'New Tab' },
                { value: 'dashboard', label: 'Dashboard' },
                { value: 'minimal', label: 'Minimal' },
                { value: 'developer', label: 'Developer' },
              ]}
            />
          </CollapsibleSection>

          {/* Color & Fonts */}
          <CollapsibleSection label="Color & Fonts" defaultOpen icon={SECTION_ICONS['Color & Fonts']}>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[var(--muted)] mb-1">Accent Color</label>
                <ColorPicker
                  value={s.accentColor}
                  onChange={(v) => setDraftSetting('accentColor', v)}
                />
              </div>
              <Input
                label="Font Family"
                value={s.fonts.family}
                onChange={(v) => updateDraftNestedSetting('fonts', 'family', v)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Font Weight"
                value={String(s.fonts.weight)}
                onChange={(v) => updateDraftNestedSetting('fonts', 'weight', Number(v) || 400)}
                type="number"
              />
              <div>
                <label className="block text-xs text-[var(--muted)] mb-1">Text Color</label>
                <ColorPicker
                  value={s.fonts.color || '#ffffff'}
                  onChange={(v) => updateDraftNestedSetting('fonts', 'color', v)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Base Font Size (px)"
                value={String(s.fonts.size)}
                onChange={(v) => updateDraftNestedSetting('fonts', 'size', Number(v) || 14)}
                type="number"
              />
              <Slider
                label="Letter Spacing"
                value={s.fonts.letterSpacing}
                onChange={(v) => updateDraftNestedSetting('fonts', 'letterSpacing', v)}
                min={-2}
                max={8}
                step={0.5}
              />
            </div>
            <Toggle
              label="Text Shadow"
              checked={s.fonts.shadow}
              onChange={(v) => updateDraftNestedSetting('fonts', 'shadow', v)}
            />
          </CollapsibleSection>

          {/* Background */}
          <CollapsibleSection label="Background" defaultOpen icon={SECTION_ICONS['Background']}>
            <Select
              value={s.background.type}
              onChange={(v) => updateDraftNestedSetting('background', 'type', v as any)}
              options={[
                { value: 'images', label: 'Images' },
                { value: 'videos', label: 'Videos' },
                { value: 'local', label: 'Local Files' },
                { value: 'urls', label: 'URL' },
                { value: 'solid', label: 'Solid Color' },
              ]}
            />

            {(s.background.type === 'images') && (
              <>
                <Select
                  value={s.background.provider}
                  onChange={(v) => updateDraftNestedSetting('background', 'provider', v as any)}
                  options={[
                    { value: 'bing-daily', label: 'Bing Daily' },
                    { value: 'wallhaven', label: 'Wallhaven (no key)' },
                    { value: 'nasa-apod', label: 'NASA APOD (no key)' },
                    { value: 'unsplash', label: 'Unsplash' },
                    { value: 'pexels', label: 'Pexels' },
                    { value: 'pixabay', label: 'Pixabay' },
                  ]}
                />
                <Input
                  label="Search Keyword"
                  value={s.background.keyword}
                  onChange={(v) => updateDraftNestedSetting('background', 'keyword', v)}
                />
              </>
            )}

            {(s.background.type === 'videos') && (
              <>
                <Select
                  value={s.background.videoProvider}
                  onChange={(v) => updateDraftNestedSetting('background', 'videoProvider', v as any)}
                  options={[
                    { value: 'coverr', label: 'Coverr (no key)' },
                    { value: 'mixkit', label: 'Mixkit (no key)' },
                    { value: 'pixabay-videos', label: 'Pixabay Videos' },
                    { value: 'pexels-videos', label: 'Pexels Videos' },
                    { value: 'videvo', label: 'Videvo' },
                    { value: 'local-videos', label: 'Local Videos' },
                  ]}
                />
                <Input
                  label="Search Keyword"
                  value={s.background.keyword}
                  onChange={(v) => updateDraftNestedSetting('background', 'keyword', v)}
                />
                <div className="grid grid-cols-2 gap-3">
                  <Toggle
                    label="Mute"
                    checked={s.background.muteVideos}
                    onChange={(v) => updateDraftNestedSetting('background', 'muteVideos', v)}
                  />
                  <Slider
                    label="Volume"
                    value={s.background.volume}
                    onChange={(v) => updateDraftNestedSetting('background', 'volume', v)}
                    min={0}
                    max={100}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Slider
                    label="Playback Speed"
                    value={s.background.playbackSpeed}
                    onChange={(v) => updateDraftNestedSetting('background', 'playbackSpeed', v)}
                    min={0.25}
                    max={2}
                    step={0.25}
                  />
                  <Toggle
                    label="Loop"
                    checked={s.background.loop}
                    onChange={(v) => updateDraftNestedSetting('background', 'loop', v)}
                  />
                </div>
              </>
            )}

            {(s.background.type === 'local') && (
              <>
                <Select
                  value={s.background.localFileMode}
                  onChange={(v) => updateDraftNestedSetting('background', 'localFileMode', v as any)}
                  options={[
                    { value: 'random', label: 'Random' },
                    { value: 'sequential', label: 'Sequential' },
                    { value: 'single', label: 'Single File' },
                  ]}
                />
                <button
                  onClick={() => setLocalFileManagerOpen(true)}
                  className="visionos-btn w-full py-3"
                >
                  <Upload className="w-4 h-4" />
                  Upload Local Files
                </button>
              </>
            )}

            {(s.background.type === 'urls') && (
              <Input
                label="Image / Video URL"
                value={s.background.urlInput}
                onChange={(v) => updateDraftNestedSetting('background', 'urlInput', v)}
              />
            )}

            {(s.background.type === 'solid') && (
              <>
                <Select
                  value={s.background.solidStyle}
                  onChange={(v) => updateDraftNestedSetting('background', 'solidStyle', v as any)}
                  options={[
                    { value: 'single', label: 'Single Color' },
                    { value: 'gradient', label: 'Gradient' },
                    { value: 'animated', label: 'Animated Gradient' },
                    { value: 'glass', label: 'Glass' },
                    { value: 'aurora', label: 'Aurora' },
                    { value: 'mesh', label: 'Mesh Gradient' },
                  ]}
                />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[var(--muted)] mb-1">Primary</label>
                    <ColorPicker
                      value={s.background.solidColor}
                      onChange={(v) => updateDraftNestedSetting('background', 'solidColor', v)}
                    />
                  </div>
                  {(s.background.solidStyle !== 'single') && (
                    <div>
                      <label className="block text-xs text-[var(--muted)] mb-1">Secondary</label>
                      <ColorPicker
                        value={s.background.solidSecondary}
                        onChange={(v) => updateDraftNestedSetting('background', 'solidSecondary', v)}
                      />
                    </div>
                  )}
                </div>
              </>
            )}

            {(s.background.type !== 'solid') && (
              <Select
                value={s.background.frequency}
                onChange={(v) => updateDraftNestedSetting('background', 'frequency', v as any)}
                options={[
                  { value: 'every-5m', label: 'Every 5 Minutes' },
                  { value: 'every-15m', label: 'Every 15 Minutes' },
                  { value: 'every-hour', label: 'Every Hour' },
                  { value: 'every-day', label: 'Every Day' },
                  { value: 'weekly', label: 'Weekly' },
                  { value: 'manual', label: 'Manual' },
                  { value: 'never', label: 'Never' },
                ]}
              />
            )}

            {s.background.type !== 'solid' && (
              <div className="grid grid-cols-2 gap-3">
                <Slider
                  label="Blur"
                  value={s.background.blur}
                  onChange={(v) => updateDraftNestedSetting('background', 'blur', v)}
                  min={0}
                  max={50}
                />
                <Slider
                  label="Brightness"
                  value={s.background.brightness}
                  onChange={(v) => updateDraftNestedSetting('background', 'brightness', v)}
                  min={20}
                  max={150}
                />
              </div>
            )}
            <Slider
              label="Fade Animation (ms)"
              value={s.background.fadeInTime}
              onChange={(v) => updateDraftNestedSetting('background', 'fadeInTime', v)}
              min={0}
              max={5000}
              step={100}
            />
            <Select
              value={s.background.textureOverlay}
              onChange={(v) => updateDraftNestedSetting('background', 'textureOverlay', v as any)}
              options={[
                { value: 'none', label: 'None' },
                { value: 'noise', label: 'Noise' },
                { value: 'dots', label: 'Dots' },
                { value: 'grid', label: 'Grid' },
                { value: 'fabric', label: 'Fabric' },
                { value: 'glass', label: 'Glass' },
                { value: 'carbon', label: 'Carbon Fiber' },
                { value: 'cyber-grid', label: 'Cyber Grid' },
              ]}
            />
          </CollapsibleSection>

          {/* Greeting */}
          <CollapsibleSection label="Greeting" icon={SECTION_ICONS['Greeting']}>
            <Toggle
              label="Enabled"
              checked={s.greeting.enabled}
              onChange={(v) => updateDraftNestedSetting('greeting', 'enabled', v)}
            />
            <Select
              value={s.greeting.mode}
              onChange={(v) => updateDraftNestedSetting('greeting', 'mode', v as any)}
              options={[
                { value: 'auto', label: 'Auto' },
                { value: 'morning', label: 'Morning' },
                { value: 'afternoon', label: 'Afternoon' },
                { value: 'evening', label: 'Evening' },
                { value: 'night', label: 'Night' },
              ]}
            />
            <Input
              label="Custom Name"
              value={s.greeting.customName}
              onChange={(v) => updateDraftNestedSetting('greeting', 'customName', v)}
            />
          </CollapsibleSection>

          {/* Time */}
          <CollapsibleSection label="Time & Date" icon={SECTION_ICONS['Time & Date']}>
            <Toggle
              label="Enabled"
              checked={s.time.enabled}
              onChange={(v) => updateDraftNestedSetting('time', 'enabled', v)}
            />
            <div className="grid grid-cols-2 gap-3">
              <Select
                value={s.time.format}
                onChange={(v) => updateDraftNestedSetting('time', 'format', v as any)}
                options={[
                  { value: '12h', label: '12-Hour' },
                  { value: '24h', label: '24-Hour' },
                ]}
              />
              <Toggle
                label="Show Seconds"
                checked={s.time.showSeconds}
                onChange={(v) => updateDraftNestedSetting('time', 'showSeconds', v)}
              />
            </div>
          </CollapsibleSection>

          {/* Weather */}
          <CollapsibleSection label="Weather" icon={SECTION_ICONS['Weather']}>
            <Toggle
              label="Enabled"
              checked={s.weather.enabled}
              onChange={(v) => updateDraftNestedSetting('weather', 'enabled', v)}
            />
            <Input
              label="API Key"
              value={s.weather.apiKey}
              onChange={(v) => updateDraftNestedSetting('weather', 'apiKey', v)}
              type="password"
            />
            <Select
              value={s.weather.unit}
              onChange={(v) => updateDraftNestedSetting('weather', 'unit', v as any)}
              options={[
                { value: 'celsius', label: 'Celsius' },
                { value: 'fahrenheit', label: 'Fahrenheit' },
              ]}
            />

            <div>
              <label className="block text-xs text-[var(--muted)] mb-2">Cities</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {s.weather.locations.map((city: string) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs bg-[var(--surface-raised)] text-[var(--fg)] border border-[var(--border)]"
                  >
                    {city}
                    <button
                      onClick={() => removeCity(city)}
                      className="text-[var(--subtle)] hover:text-[var(--danger)] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addCity()}
                  placeholder="Add city..."
                  className="input-field flex-1"
                />
                <button
                  onClick={addCity}
                  className="visionos-btn-primary p-2"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </CollapsibleSection>

          {/* Quick Links */}
          <CollapsibleSection label="Quick Links" icon={SECTION_ICONS['Quick Links']}>
            <Toggle
              label="Enabled"
              checked={s.quickLinks.enabled}
              onChange={(v) => updateDraftNestedSetting('quickLinks', 'enabled', v)}
            />
            <Toggle
              label="Open in New Tab"
              checked={s.quickLinks.openInNewTab}
              onChange={(v) => updateDraftNestedSetting('quickLinks', 'openInNewTab', v)}
            />
          </CollapsibleSection>

          {/* Quotes */}
          <CollapsibleSection label="Quotes" icon={SECTION_ICONS['Quotes']}>
            <Toggle
              label="Enabled"
              checked={s.quotes.enabled}
              onChange={(v) => updateDraftNestedSetting('quotes', 'enabled', v)}
            />
            <Select
              value={s.quotes.category}
              onChange={(v) => updateDraftNestedSetting('quotes', 'category', v as any)}
              options={[
                { value: 'classic', label: 'Classic' },
                { value: 'programming', label: 'Programming' },
                { value: 'motivation', label: 'Motivation' },
                { value: 'business', label: 'Business' },
                { value: 'ai', label: 'AI' },
                { value: 'cloud', label: 'Cloud' },
                { value: 'devops', label: 'DevOps' },
                { value: 'bhagavad-gita', label: 'Bhagavad Gita' },
              ]}
            />
          </CollapsibleSection>

          {/* Pomodoro */}
          <CollapsibleSection label="Pomodoro Timer" defaultOpen icon={SECTION_ICONS['Pomodoro Timer']}>
            <Toggle
              label="Enabled"
              checked={s.pomodoro.enabled}
              onChange={(v) => updateDraftNestedSetting('pomodoro', 'enabled', v)}
            />
            <DurationInput
              label="Work Duration"
              value={s.pomodoro.workDuration}
              onChange={(v) => updateDraftNestedSetting('pomodoro', 'workDuration', v)}
            />
            <DurationInput
              label="Break Duration"
              value={s.pomodoro.breakDuration}
              onChange={(v) => updateDraftNestedSetting('pomodoro', 'breakDuration', v)}
            />
            <DurationInput
              label="Long Break Duration"
              value={s.pomodoro.longBreakDuration}
              onChange={(v) => updateDraftNestedSetting('pomodoro', 'longBreakDuration', v)}
            />
            <Slider
              label="Sessions before Long Break"
              value={s.pomodoro.sessionsBeforeLongBreak}
              onChange={(v) => updateDraftNestedSetting('pomodoro', 'sessionsBeforeLongBreak', v)}
              min={1}
              max={10}
            />
            <div className="pt-2 border-t border-[var(--border)]">
              <p className="text-xs text-[var(--muted)] mb-3 font-medium">Alarm</p>
              <div className="space-y-2">
                <Input
                  label="Alarm Sound URL"
                  value={s.pomodoro.alarmSound && s.pomodoro.alarmSound !== 'default' && !s.pomodoro.alarmSound.startsWith('data:') ? s.pomodoro.alarmSound : ''}
                  onChange={(v) => updateDraftNestedSetting('pomodoro', 'alarmSound', v || 'default')}
                />
                <input
                  ref={alarmFileRef}
                  type="file"
                  accept="audio/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (!file) return
                    const reader = new FileReader()
                    reader.onload = () => {
                      updateDraftNestedSetting('pomodoro', 'alarmSound', reader.result as string)
                    }
                    reader.readAsDataURL(file)
                  }}
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => alarmFileRef.current?.click()}
                    className="visionos-btn flex-1 py-2.5 text-xs"
                  >
                    <FileAudio className="w-3.5 h-3.5" />
                    {s.pomodoro.alarmSound && s.pomodoro.alarmSound.startsWith('data:') ? 'Change File' : 'Upload Sound'}
                  </button>
                  {s.pomodoro.alarmSound && s.pomodoro.alarmSound !== 'default' && (
                    <button
                      onClick={() => updateDraftNestedSetting('pomodoro', 'alarmSound', 'default')}
                      className="visionos-btn-danger py-2.5 px-3 text-xs"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                {s.pomodoro.alarmSound && s.pomodoro.alarmSound !== 'default' && (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--surface-raised)] text-xs text-[var(--muted)]">
                    <Music className="w-3 h-3 shrink-0" />
                    <span className="truncate">
                      {s.pomodoro.alarmSound.startsWith('data:') ? 'Custom uploaded sound' : s.pomodoro.alarmSound}
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-3">
                <Slider
                  label="Alarm Volume"
                  value={s.pomodoro.alarmVolume}
                  onChange={(v) => updateDraftNestedSetting('pomodoro', 'alarmVolume', v)}
                  min={0}
                  max={100}
                />
              </div>
            </div>
          </CollapsibleSection>

          {/* World Clocks */}
          <CollapsibleSection label="World Clocks" icon={SECTION_ICONS['World Clocks']}>
            <Toggle
              label="Enabled"
              checked={s.worldClocks.enabled}
              onChange={(v) => updateDraftNestedSetting('worldClocks', 'enabled', v)}
            />
          </CollapsibleSection>

          {/* Reset */}
          <div className="pt-4 border-t border-[var(--border)]">
            <button
              onClick={resetSettings}
              className="visionos-btn-danger w-full py-3"
            >
              Reset All Settings
            </button>
          </div>

          <div className="text-center py-4 text-sm text-[var(--subtle)] glass-card px-4">
            Crafted in <span className="flag-container"><span className="flag-bar" /><span className="flag-bar" /><span className="flag-bar" /></span> BHARAT with <span className="heart-beat">❤️</span> by BHUPENDRA BHATI
          </div>
        </div>

        <div className="border-t border-[var(--border)] p-4 flex items-center gap-3">
          <button
            onClick={close}
            className="flex-1 py-3 text-sm rounded-full border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 text-sm rounded-full border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-all"
          >
            Save
          </button>
        </div>
      </div>

      <LocalFileManager open={localFileManagerOpen} onClose={() => setLocalFileManagerOpen(false)} />
    </>
  )
}

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="input-field cursor-pointer"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  )
}

function Input({ label, value, onChange, type = 'text' }: { label?: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      {label && <label className="block text-xs text-[var(--muted)] mb-1">{label}</label>}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-field"
      />
    </div>
  )
}

function Slider({ label, value, onChange, min, max, step }: { label: string; value: number; onChange: (v: number) => void; min: number; max: number; step?: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs text-[var(--muted)] mb-1">
        <span>{label}</span>
        <span className="text-[var(--fg)] font-mono">{value}</span>
      </div>
      <input
        type="range"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        min={min}
        max={max}
        className="w-full accent-[var(--accent)]"
        step={step ?? 1}
      />
    </div>
  )
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center justify-between cursor-pointer py-1">
      <span className="text-sm text-[var(--fg)]">{label}</span>
      <div
        className={`w-10 h-6 rounded-full relative transition-all duration-200 ${checked ? 'bg-[var(--accent)]' : 'bg-[var(--surface-strong)]'}`}
        onClick={() => onChange(!checked)}
      >
        <div
          className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all duration-200 ${checked ? 'left-5' : 'left-1'}`}
        />
      </div>
    </label>
  )
}
