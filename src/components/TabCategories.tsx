import { useState } from 'react'
import {
  FolderOpen, Plus, Trash2, Copy, Pin, PinOff,
  ChevronDown, ChevronRight, Search, ExternalLink,
  GripVertical, Download, Upload
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { TabCategory, TabCategorySite } from '../types'
import { v4 } from '../utils/id'

interface TabCategoriesProps {
  enabled: boolean
  categories: TabCategory[]
  onAdd: () => void
  onDelete: (id: string) => void
  onDuplicate: (cat: TabCategory) => void
  onTogglePin: (id: string) => void
  onToggleCollapse: (id: string) => void
  onRename: (id: string, name: string) => void
  onUpdateIcon: (id: string, icon: string) => void
  onUpdateColor: (id: string, color: string) => void
  onReorder: (categories: TabCategory[]) => void
  onAddSite: (catId: string, site: TabCategorySite) => void
  onRemoveSite: (catId: string, siteId: string) => void
  onReorderSites: (catId: string, sites: TabCategorySite[]) => void
}

export function TabCategories({
  enabled, categories, onAdd, onDelete, onDuplicate,
  onTogglePin, onToggleCollapse, onRename, onUpdateIcon: _onUpdateIcon, onUpdateColor: _onUpdateColor,
  onReorder, onAddSite, onRemoveSite, onReorderSites: _onReorderSites,
}: TabCategoriesProps) {
  const [search, setSearch] = useState('')
  const [dragIdx, setDragIdx] = useState<number | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [addingSiteTo, setAddingSiteTo] = useState<string | null>(null)
  const [newSiteName, setNewSiteName] = useState('')
  const [newSiteUrl, setNewSiteUrl] = useState('')
  const [localOrder, setLocalOrder] = useState<string[] | null>(null)

  if (!enabled || categories.length === 0) return null

  const sorted = [...categories].sort((a, b) => a.order - b.order)

  const displayList = localOrder
    ? localOrder.map(id => sorted.find(c => c.id === id)!).filter(Boolean)
    : sorted

  const filtered = search
    ? displayList.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.sites.some((s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.url.toLowerCase().includes(search.toLowerCase()))
      )
    : displayList

  const handleDragStart = (idx: number) => setDragIdx(idx)

  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault()
    if (dragIdx === null || dragIdx === idx) return
    const current = displayList
    const reordered = [...current]
    const [moved] = reordered.splice(dragIdx, 1)
    reordered.splice(idx, 0, moved)
    setLocalOrder(reordered.map(c => c.id))
    setDragIdx(idx)
  }

  const handleDrop = () => {
    if (localOrder) {
      const reordered = localOrder.map((id, i) => ({ ...sorted.find(c => c.id === id)!, order: i }))
      onReorder(reordered)
      setLocalOrder(null)
    }
    setDragIdx(null)
  }

  const handleDragEnd = () => {
    setLocalOrder(null)
    setDragIdx(null)
  }

  const handleAddSite = (catId: string) => {
    if (!newSiteName.trim() || !newSiteUrl.trim()) return
    let url = newSiteUrl.trim()
    if (!/^https?:\/\//i.test(url)) url = 'https://' + url
    onAddSite(catId, { id: v4(), name: newSiteName.trim(), url, pinned: false })
    setNewSiteName('')
    setNewSiteUrl('')
    setAddingSiteTo(null)
  }

  const handleExport = (cat: TabCategory) => {
    const blob = new Blob([JSON.stringify(cat, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${cat.name.replace(/\s+/g, '_')}.json`
    a.click()
  }

  const handleImport = async (catId: string) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return
      try {
        const text = await file.text()
        const data = JSON.parse(text)
        if (data.sites?.length) {
          data.sites.forEach((s: any) => {
            onAddSite(catId, { id: v4(), name: s.name || 'Untitled', url: s.url || 'https://', pinned: false })
          })
        }
      } catch (err) {
        console.error('Failed to import category:', err)
      }
    }
    input.click()
  }

  return (
    <div className="mb-10 animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-sm font-semibold flex items-center gap-2 text-[var(--muted)] uppercase tracking-wider">
          <FolderOpen className="w-4 h-4" />
          Tab Categories
        </h2>
        <button
          onClick={onAdd}
          className="visionos-btn px-4 py-1.5 text-xs"
        >
          + Add
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-4 max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--subtle)]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search categories & sites..."
          className="input-field pl-8 text-sm py-2"
        />
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
        <AnimatePresence>
          {filtered.map((cat, idx) => (
            <motion.div
              key={cat.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              draggable
              onDragStart={() => handleDragStart(idx)}
              onDragOver={(e) => handleDragOver(e, idx)}
              onDrop={handleDrop}
              onDragEnd={handleDragEnd}
              className={`glass-card p-4 relative group ${dragIdx === idx ? 'opacity-50' : ''}`}
            >
              <div className="absolute top-2 left-2 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity text-[var(--subtle)]">
                <GripVertical className="w-3.5 h-3.5" />
              </div>

              <div className="absolute top-2 right-2 flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => onTogglePin(cat.id)} className="p-1 rounded text-[var(--subtle)] hover:text-[var(--fg)] cursor-pointer" title="Pin">
                  {cat.pinned ? <PinOff className="w-3 h-3" /> : <Pin className="w-3 h-3" />}
                </button>
                <button onClick={() => onDuplicate(cat)} className="p-1 rounded text-[var(--subtle)] hover:text-[var(--fg)] cursor-pointer" title="Duplicate">
                  <Copy className="w-3 h-3" />
                </button>
                <button onClick={() => handleExport(cat)} className="p-1 rounded text-[var(--subtle)] hover:text-[var(--fg)] cursor-pointer" title="Export">
                  <Download className="w-3 h-3" />
                </button>
                <button onClick={() => handleImport(cat.id)} className="p-1 rounded text-[var(--subtle)] hover:text-[var(--fg)] cursor-pointer" title="Import">
                  <Upload className="w-3 h-3" />
                </button>
                <button onClick={() => onDelete(cat.id)} className="p-1 rounded text-[var(--subtle)] hover:text-[var(--danger)] cursor-pointer" title="Delete">
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>

              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-9 h-9 rounded-[10px] flex items-center justify-center text-lg shrink-0 cursor-pointer"
                  style={{ background: cat.bgColor }}
                  onClick={() => onToggleCollapse(cat.id)}
                >
                  {cat.collapsed ? (
                    <ChevronRight className="w-4 h-4" style={{ color: cat.accentColor }} />
                  ) : (
                    <ChevronDown className="w-4 h-4" style={{ color: cat.accentColor }} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  {editingId === cat.id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onBlur={() => { onRename(cat.id, editName); setEditingId(null) }}
                      onKeyDown={(e) => { if (e.key === 'Enter') { onRename(cat.id, editName); setEditingId(null) } }}
                      className="input-field text-sm py-0.5"
                      autoFocus
                    />
                  ) : (
                    <div
                      className="text-sm font-semibold text-[var(--fg)] truncate cursor-pointer hover:text-[var(--muted)]"
                      onDoubleClick={() => { setEditingId(cat.id); setEditName(cat.name) }}
                    >
                      {cat.name}
                    </div>
                  )}
                  <div className="text-[10px] text-[var(--subtle)]">{cat.sites.length} sites</div>
                </div>
                <button
                  onClick={() => {
                    cat.sites.forEach((s) => {
                      const a = document.createElement('a')
                      a.href = s.url
                      a.target = '_blank'
                      a.rel = 'noopener noreferrer'
                      a.click()
                    })
                  }}
                  className="visionos-btn px-3 py-1 text-[10px]"
                >
                  Open All
                </button>
              </div>

              {/* Sites */}
              <AnimatePresence>
                {!cat.collapsed && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-1">
                      {cat.sites.map((site) => (
                        <SiteRow key={site.id} site={site} catId={cat.id} onRemove={onRemoveSite} />
                      ))}
                    </div>

                    {/* Add site inline */}
                    {addingSiteTo === cat.id ? (
                      <div className="mt-2 space-y-1.5">
                        <input
                          type="text"
                          value={newSiteName}
                          onChange={(e) => setNewSiteName(e.target.value)}
                          placeholder="Site name"
                          className="input-field text-xs py-1.5"
                          onKeyDown={(e) => e.key === 'Enter' && handleAddSite(cat.id)}
                        />
                        <input
                          type="url"
                          value={newSiteUrl}
                          onChange={(e) => setNewSiteUrl(e.target.value)}
                          placeholder="URL"
                          className="input-field text-xs py-1.5"
                          onKeyDown={(e) => e.key === 'Enter' && handleAddSite(cat.id)}
                        />
                        <div className="flex gap-1.5">
                          <button onClick={() => handleAddSite(cat.id)} className="visionos-btn-primary px-3 py-1 text-[10px]">Add</button>
                          <button onClick={() => setAddingSiteTo(null)} className="visionos-btn px-3 py-1 text-[10px]">Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setAddingSiteTo(cat.id)}
                        className="visionos-btn w-full mt-2 py-1.5 text-[10px] border-dashed"
                      >
                        <Plus className="w-3 h-3" /> Add Site
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

function SiteRow({ site, catId, onRemove }: { site: TabCategorySite; catId: string; onRemove: (catId: string, siteId: string) => void }) {
  const [imgErr, setImgErr] = useState(false)
  const domain = (() => {
    try { return new URL(site.url).hostname } catch { return '' }
  })()

  return (
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[8px] text-[var(--fg)] hover:bg-[var(--surface-overlay)] transition-all group/site"
    >
      {!imgErr && domain ? (
        <img
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=32`}
          alt=""
          className="w-4 h-4 rounded shrink-0"
          onError={() => setImgErr(true)}
        />
      ) : (
        <div className="w-4 h-4 rounded shrink-0 flex items-center justify-center text-[10px] font-bold" style={{ background: 'var(--surface-raised)', color: 'var(--subtle)' }}>
          {site.name.charAt(0).toUpperCase()}
        </div>
      )}
      <span className="text-xs flex-1 truncate">{site.name}</span>
      <ExternalLink className="w-3 h-3 text-[var(--subtle)] opacity-0 group-hover/site:opacity-100 transition-opacity shrink-0" />
      <button
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); onRemove(catId, site.id) }}
        className="p-0.5 rounded text-[var(--subtle)] hover:text-[var(--danger)] opacity-0 group-hover/site:opacity-100 transition-all cursor-pointer shrink-0"
      >
        <Trash2 className="w-3 h-3" />
      </button>
    </a>
  )
}
