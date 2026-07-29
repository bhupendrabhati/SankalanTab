import { useState, useEffect, useRef } from 'react'
import { X, Plus, Trash2, GripVertical } from 'lucide-react'
import type { TabCategory } from '../types'
import { v4 } from '../utils/id'

interface AddCategoryModalProps {
  open: boolean
  onClose: () => void
  onAdd: (cat: TabCategory) => void
}

const PRESET_ICONS = ['💼', '💻', '⚙️', '🤖', '☁️', '📱', '📚', '🎨', '🛒', '💳', '🎮', '🏋️', '🎵', '📰', '✈️']
const PRESET_COLORS = [
  '#6366f1', '#22c55e', '#f59e0b', '#ec4899', '#3b82f6',
  '#8b5cf6', '#14b8a6', '#ef4444', '#f97316', '#06b6d4',
]

export function AddCategoryModal({ open, onClose, onAdd }: AddCategoryModalProps) {
  const [name, setName] = useState('')
  const [icon, setIcon] = useState(PRESET_ICONS[0])
  const [accentColor, setAccentColor] = useState(PRESET_COLORS[0])
  const [sites, setSites] = useState<{ name: string; url: string }[]>([])
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setName('')
      setIcon(PRESET_ICONS[0])
      setAccentColor(PRESET_COLORS[0])
      setSites([{ name: '', url: '' }])
      setTimeout(() => nameRef.current?.focus(), 100)
    }
  }, [open])

  const handleAdd = () => {
    if (!name.trim()) return
    const validSites = sites.filter((s) => s.name.trim() && s.url.trim()).map((s) => ({
      id: v4(),
      name: s.name.trim(),
      url: /^https?:\/\//i.test(s.url.trim()) ? s.url.trim() : 'https://' + s.url.trim(),
      pinned: false,
    }))
    onAdd({
      id: v4(),
      name: name.trim(),
      icon,
      accentColor,
      bgColor: accentColor + '25',
      sites: validSites,
      pinned: false,
      collapsed: false,
      order: 0,
    })
    onClose()
  }

  const updateSite = (idx: number, field: 'name' | 'url', value: string) => {
    setSites((prev) => prev.map((s, i) => (i === idx ? { ...s, [field]: value } : s)))
  }

  const addSite = () => setSites((prev) => [...prev, { name: '', url: '' }])

  const removeSite = (idx: number) => setSites((prev) => prev.filter((_, i) => i !== idx))

  if (!open) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-[999]" onClick={onClose} />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-[1000] glass-panel rounded-card overflow-hidden animate-fade-in max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-[var(--border)] shrink-0">
          <h3 className="text-sm font-semibold text-[var(--fg)]">Add Category</h3>
          <button onClick={onClose} className="p-1 rounded text-[var(--muted)] hover:bg-[var(--surface-raised)] cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto flex-1">
          {/* Name */}
          <div>
            <label className="block text-xs text-[var(--muted)] mb-1">Category Name</label>
            <input
              ref={nameRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Work, Social..."
              className="input-field"
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            />
          </div>

          {/* Icon */}
          <div>
            <label className="block text-xs text-[var(--muted)] mb-1">Icon</label>
            <div className="flex flex-wrap gap-2">
              {PRESET_ICONS.map((ic) => (
                <button
                  key={ic}
                  onClick={() => setIcon(ic)}
                  className={`w-9 h-9 rounded-[8px] text-lg flex items-center justify-center transition-all cursor-pointer ${
                    icon === ic ? 'ring-2 ring-[var(--accent)] bg-[var(--surface-raised)]' : 'hover:bg-[var(--surface-overlay)]'
                  }`}
                >
                  {ic}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div>
            <label className="block text-xs text-[var(--muted)] mb-1">Accent Color</label>
            <div className="flex flex-wrap gap-2">
              {PRESET_COLORS.map((clr) => (
                <button
                  key={clr}
                  onClick={() => setAccentColor(clr)}
                  className={`w-8 h-8 rounded-full transition-all cursor-pointer ${
                    accentColor === clr ? 'ring-2 ring-white scale-110' : ''
                  }`}
                  style={{ background: clr }}
                />
              ))}
            </div>
          </div>

          {/* Sites */}
          <div>
            <label className="block text-xs text-[var(--muted)] mb-1">Websites</label>
            <div className="space-y-2">
              {sites.map((site, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <GripVertical className="w-3.5 h-3.5 text-[var(--subtle)] shrink-0" />
                  <input
                    type="text"
                    value={site.name}
                    onChange={(e) => updateSite(idx, 'name', e.target.value)}
                    placeholder="Site name"
                    className="input-field text-sm py-1.5 flex-1 min-w-0"
                  />
                  <input
                    type="url"
                    value={site.url}
                    onChange={(e) => updateSite(idx, 'url', e.target.value)}
                    placeholder="URL"
                    className="input-field text-sm py-1.5 flex-[2] min-w-0"
                  />
                  {sites.length > 1 && (
                    <button onClick={() => removeSite(idx)} className="p-1 rounded text-[var(--subtle)] hover:text-[var(--danger)] cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addSite}
                className="w-full flex items-center justify-center gap-1 py-2 rounded-[8px] text-xs text-[var(--subtle)] hover:text-[var(--accent-light)] hover:bg-[var(--surface-overlay)] transition-all cursor-pointer border border-dashed border-[var(--border)]"
              >
                <Plus className="w-3 h-3" /> Add Website
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-3 p-4 border-t border-[var(--border)] shrink-0">
          <button onClick={onClose} className="visionos-btn flex-1 py-2.5">
            Cancel
          </button>
          <button onClick={handleAdd} className="visionos-btn-primary flex-1 py-2.5">
            Add Category
          </button>
        </div>
      </div>
    </>
  )
}
