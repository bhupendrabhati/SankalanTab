import { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Settings } from 'lucide-react'
import { useSettingsStore } from '../store'
import { useBackground } from '../hooks/useBackground'
import { Greeting } from '../components/Greeting'
import { Clock } from '../components/Clock'
import { SearchBar } from '../components/SearchBar'
import { WorldClocks } from '../components/WorldClocks'
import { Weather } from '../components/Weather'
import { Quote } from '../components/Quote'
import { QuickLinks } from '../components/QuickLinks'
import { Notes } from '../components/Notes'
import { PomodoroTimer } from '../components/PomodoroTimer'
import { TabCategories } from '../components/TabCategories'
import { SettingsPanel } from '../settings/SettingsPanel'
import { AddClockModal } from '../components/AddClockModal'
import { AddCategoryModal } from '../components/AddCategoryModal'
import { BackgroundLayer } from '../components/BackgroundLayer'
import { BackgroundControls } from '../components/BackgroundControls'
import { TextureOverlay } from '../components/TextureOverlay'

export function App() {
  const loadSettings = useSettingsStore((s) => s.loadSettings)
  const setSettingsPanelOpen = useSettingsStore((s) => s.setSettingsPanelOpen)
  const settings = useSettingsStore((s) => s.settings)
  const hideSettingsIcon = useSettingsStore((s) => s.settings.hideSettingsIcon)
  const theme = useSettingsStore((s) => s.settings.theme)
  const addClock = useSettingsStore((s) => s.addClock)
  const deleteClock = useSettingsStore((s) => s.deleteClock)
  const duplicateClock = useSettingsStore((s) => s.duplicateClock)
  const togglePinClock = useSettingsStore((s) => s.togglePinClock)
  const updateClockFormat = useSettingsStore((s) => s.updateClockFormat)
  const updateClockStyle = useSettingsStore((s) => s.updateClockStyle)
  const toggleClockSeconds = useSettingsStore((s) => s.toggleClockSeconds)
  const renameClock = useSettingsStore((s) => s.renameClock)
  const reorderClocks = useSettingsStore((s) => s.reorderClocks)
  const addCategory = useSettingsStore((s) => s.addCategory)
  const deleteCategory = useSettingsStore((s) => s.deleteCategory)
  const duplicateCategory = useSettingsStore((s) => s.duplicateCategory)
  const togglePinCategory = useSettingsStore((s) => s.togglePinCategory)
  const toggleCollapseCategory = useSettingsStore((s) => s.toggleCollapseCategory)
  const renameCategory = useSettingsStore((s) => s.renameCategory)
  const reorderCategories = useSettingsStore((s) => s.reorderCategories)
  const addSiteToCategory = useSettingsStore((s) => s.addSiteToCategory)
  const removeSiteFromCategory = useSettingsStore((s) => s.removeSiteFromCategory)

  const {
    imageUrl, videoUrl, loading, error,
    refresh, prev, next,
  } = useBackground({
    type: settings.background.type,
    provider: settings.background.provider,
    videoProvider: settings.background.videoProvider,
    keyword: settings.background.keyword,
    frequency: settings.background.frequency,
    brightness: settings.background.brightness,
    blur: settings.background.blur,
    fadeInTime: settings.background.fadeInTime,
    solidStyle: settings.background.solidStyle,
    solidColor: settings.background.solidColor,
    solidSecondary: settings.background.solidSecondary,
    textureOverlay: settings.background.textureOverlay,
    muteVideo: settings.background.muteVideos,
    volume: settings.background.volume,
    loop: settings.background.loop,
    playbackSpeed: settings.background.playbackSpeed,
    urlInput: settings.background.urlInput,
    localFiles: settings.background.localFiles,
    localFileMode: settings.background.localFileMode,
    preloadNext: settings.background.preloadNext,
  })

  const [showAddClock, setShowAddClock] = useState(false)
  const [showAddCategory, setShowAddCategory] = useState(false)

  useEffect(() => {
    loadSettings()
  }, [loadSettings])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'disabled') {
      root.classList.add('light')
    } else {
      root.classList.remove('light')
    }
  }, [theme])

  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--accent', settings.accentColor)
    root.style.setProperty('--accent-light', settings.accentColor + 'cc')
    if (settings.fonts.color) {
      root.style.setProperty('--fg', settings.fonts.color)
    }
  }, [settings.accentColor, settings.fonts.color])

  const openSettings = useCallback(() => setSettingsPanelOpen(true), [setSettingsPanelOpen])

  const fontStyle: React.CSSProperties = {
    background: 'var(--bg-gradient)',
    color: 'var(--fg)',
    fontFamily: settings.fonts.family ? `${settings.fonts.family}, -apple-system, BlinkMacSystemFont, sans-serif` : "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    fontWeight: settings.fonts.weight || 400,
    fontSize: settings.fonts.size ? `${settings.fonts.size}px` : undefined,
    letterSpacing: settings.fonts.letterSpacing ? `${settings.fonts.letterSpacing}px` : undefined,
    textShadow: settings.fonts.shadow ? '0 2px 8px rgba(0,0,0,0.3)' : undefined,
  }

  return (
    <div
      className="min-h-screen relative"
      style={fontStyle}
    >
      <BackgroundLayer
        type={settings.background.type}
        provider={settings.background.provider}
        keyword={settings.background.keyword}
        imageUrl={imageUrl}
        videoUrl={videoUrl}
        solidStyle={settings.background.solidStyle}
        solidColor={settings.background.solidColor}
        solidSecondary={settings.background.solidSecondary}
        brightness={settings.background.brightness}
        blur={settings.background.blur}
        fadeInTime={settings.background.fadeInTime}
        muteVideo={settings.background.muteVideos}
        volume={settings.background.volume}
        loop={settings.background.loop}
        playbackSpeed={settings.background.playbackSpeed}
        textureOverlay={settings.background.textureOverlay}
        loading={loading}
      />
      <TextureOverlay type={settings.background.textureOverlay} />
      <BackgroundControls
        loading={loading}
        error={error}
        onPrev={prev}
        onNext={next}
        onRefresh={refresh}
      />
      <motion.div
        className="max-w-[1200px] mx-auto px-5 py-10 relative z-10"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.06 } },
        }}
      >
        <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
          <Greeting
            enabled={settings.greeting.enabled}
            mode={settings.greeting.mode}
            customName={settings.greeting.customName}
            animation={settings.greeting.animation}
            size={settings.greeting.size}
          />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
          <Clock
            enabled={settings.time.enabled}
            format={settings.time.format}
            showSeconds={settings.time.showSeconds}
            clockSize={settings.time.clockSize}
          />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
          <Weather
            enabled={settings.weather.enabled}
            apiKey={settings.weather.apiKey}
            unit={settings.weather.unit}
            locations={settings.weather.locations}
          />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
          <SearchBar engine={settings.search.engine} />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
          <WorldClocks
            enabled={settings.worldClocks.enabled}
            clocks={settings.worldClocks.clocks}
            onAdd={() => setShowAddClock(true)}
            onDelete={deleteClock}
            onDuplicate={duplicateClock}
            onTogglePin={togglePinClock}
            onUpdateFormat={updateClockFormat}
            onUpdateStyle={updateClockStyle}
            onToggleSeconds={toggleClockSeconds}
            onRename={renameClock}
            onReorder={reorderClocks}
          />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
          <TabCategories
            enabled={settings.tabCategories.enabled}
            categories={settings.tabCategories.categories}
            onAdd={() => setShowAddCategory(true)}
            onDelete={deleteCategory}
            onDuplicate={duplicateCategory}
            onTogglePin={togglePinCategory}
            onToggleCollapse={toggleCollapseCategory}
            onRename={renameCategory}
            onUpdateIcon={() => {}}
            onUpdateColor={() => {}}
            onReorder={reorderCategories}
            onAddSite={addSiteToCategory}
            onRemoveSite={removeSiteFromCategory}
            onReorderSites={() => {}}
          />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
          <QuickLinks
            enabled={settings.quickLinks.enabled}
            groups={settings.quickLinks.groups}
            openInNewTab={settings.quickLinks.openInNewTab}
            linkSize={settings.quickLinks.linkSize}
            glassStyle={settings.quickLinks.glassStyle}
          />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
          <Quote
            enabled={settings.quotes.enabled}
            category={settings.quotes.category}
          />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
          <Notes enabled={settings.notes.enabled} />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
          <PomodoroTimer
            enabled={settings.pomodoro.enabled}
            workDuration={settings.pomodoro.workDuration}
            breakDuration={settings.pomodoro.breakDuration}
            longBreakDuration={settings.pomodoro.longBreakDuration}
            sessionsBeforeLongBreak={settings.pomodoro.sessionsBeforeLongBreak}
            alarmSound={settings.pomodoro.alarmSound}
            alarmVolume={settings.pomodoro.alarmVolume}
          />
        </motion.div>

        <motion.footer
          variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
          className="text-center py-5 text-sm text-[var(--subtle)] glass-card px-4 max-w-md mx-auto"
        >
          Crafted in <span className="flag-container"><span className="flag-bar" /><span className="flag-bar" /><span className="flag-bar" /></span> BHARAT with <span className="heart-beat">❤️</span> by BHUPENDRA BHATI
        </motion.footer>
      </motion.div>

      {!hideSettingsIcon && (
        <button
          onClick={openSettings}
          className="visionos-btn-icon fixed bottom-6 right-6 z-50 shadow-lg"
          aria-label="Open settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      )}

      <SettingsPanel />
      <AddClockModal open={showAddClock} onClose={() => setShowAddClock(false)} onAdd={addClock} />
      <AddCategoryModal open={showAddCategory} onClose={() => setShowAddCategory(false)} onAdd={addCategory} />
    </div>
  )
}
