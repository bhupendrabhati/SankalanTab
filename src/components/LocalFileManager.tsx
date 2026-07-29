import { useState, useCallback, useRef } from 'react'
import { Upload, X, Trash2, Film } from 'lucide-react'
import type { LocalFile, LocalFileMode } from '../types'
import { useSettingsStore } from '../store'

const DB_NAME = 'FocusHubCache'
const LOCAL_STORE = 'localFiles'

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 3)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains('backgrounds')) {
        db.createObjectStore('backgrounds', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains('history')) {
        const h = db.createObjectStore('history', { keyPath: 'timestamp' })
        h.createIndex('timestamp', 'timestamp', { unique: false })
      }
      if (!db.objectStoreNames.contains('favourites')) {
        db.createObjectStore('favourites', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains(LOCAL_STORE)) {
        db.createObjectStore(LOCAL_STORE, { keyPath: 'id' })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function persistLocalFiles(files: LocalFile[]) {
  try {
    const db = await openDB()
    const tx = db.transaction(LOCAL_STORE, 'readwrite')
    tx.objectStore(LOCAL_STORE).put({ id: 'localFiles', files })
    tx.oncomplete = () => db.close()
  } catch (err) {
    console.error('Failed to persist local files:', err)
  }
}

interface LocalFileManagerProps {
  open: boolean
  onClose: () => void
}

export function LocalFileManager({ open, onClose }: LocalFileManagerProps) {
  const { settings, draft, updateNestedSetting, updateDraftNestedSetting } = useSettingsStore()
  const bg = (draft ?? settings).background
  const { localFiles, localFileMode } = bg
  const update = draft ? updateDraftNestedSetting : updateNestedSetting
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)

  const addFiles = useCallback((files: FileList | File[]) => {
    const readers: Promise<LocalFile>[] = Array.from(files)
      .filter((f) => f.type.startsWith('image/') || f.type.startsWith('video/'))
      .map((f) => new Promise((resolve) => {
        const reader = new FileReader()
        reader.onload = () => {
          resolve({
            id: crypto.randomUUID?.() || Math.random().toString(36).slice(2),
            name: f.name,
            data: reader.result as string,
            type: f.type.startsWith('video/') ? 'video' : 'image',
            size: f.size,
            addedAt: Date.now(),
          })
        }
        reader.readAsDataURL(f)
      }))
    Promise.all(readers).then((newFiles) => {
      const updated = [...localFiles, ...newFiles]
      update('background', 'localFiles', updated)
      persistLocalFiles(updated)
    })
  }, [localFiles, update])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files)
  }, [addFiles])

  const removeFile = useCallback((id: string) => {
    const updated = localFiles.filter((f) => f.id !== id)
    update('background', 'localFiles', updated)
    persistLocalFiles(updated)
  }, [localFiles, update])

  const clearAll = useCallback(() => {
    update('background', 'localFiles', [])
    persistLocalFiles([])
  }, [update])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) addFiles(e.target.files)
  }, [addFiles])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[1001] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[80vh] glass-card rounded-2xl p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-[var(--fg)]">Local Files</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-[var(--surface-raised)] transition-all cursor-pointer">
            <X size={18} />
          </button>
        </div>

        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer mb-6 ${
            dragOver ? 'border-[var(--accent)] bg-[var(--accent)]/10' : 'border-[var(--border)] hover:border-[var(--accent)]/50'
          }`}
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={32} className="mx-auto mb-3 text-[var(--subtle)]" />
          <p className="text-sm text-[var(--muted)]">Drop images/videos here or click to browse</p>
          <input ref={fileInputRef} type="file" multiple accept="image/*,video/*" className="hidden" onChange={handleFileSelect} />
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-[var(--muted)]">{localFiles.length} file{localFiles.length !== 1 ? 's' : ''}</span>
          <div className="flex items-center gap-3">
            <select
              value={localFileMode}
              onChange={(v) => update('background', 'localFileMode', v.target.value as LocalFileMode)}
              className="input-field text-sm py-1"
            >
              <option value="random">Random</option>
              <option value="sequential">Sequential</option>
              <option value="single">Single File</option>
            </select>
            {localFiles.length > 0 && (
              <button onClick={clearAll} className="text-xs text-[var(--danger)] hover:underline cursor-pointer">
                Clear All
              </button>
            )}
          </div>
        </div>

        {localFiles.length === 0 && (
          <p className="text-center text-sm text-[var(--subtle)] py-8">No files uploaded yet</p>
        )}

        <div className="grid grid-cols-3 gap-3">
          {localFiles.map((file) => (
            <div key={file.id} className="relative group rounded-xl overflow-hidden aspect-video bg-[var(--surface-raised)] border border-[var(--border)]">
              {file.type === 'image' ? (
                <img src={file.data} alt={file.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-black/40">
                  <Film size={24} className="text-[var(--muted)]" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <button
                  onClick={(e) => { e.stopPropagation(); removeFile(file.id) }}
                  className="p-1.5 rounded-lg bg-red-500/80 text-white hover:bg-red-500 transition-all cursor-pointer"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                <p className="text-xs text-white truncate">{file.name}</p>
                <p className="text-[10px] text-white/60">{(file.size / 1024 / 1024).toFixed(1)} MB</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
