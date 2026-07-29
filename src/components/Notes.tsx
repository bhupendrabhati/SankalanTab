import { useState } from 'react'
import { StickyNote } from 'lucide-react'
import type { Note } from '../types'
import { v4 as uuidv4 } from '../utils/id'

interface NotesProps {
  enabled: boolean
}

export function Notes({ enabled }: NotesProps) {
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('focusHub_notes') || '[]')
    } catch {
      return []
    }
  })
  const [newNote, setNewNote] = useState('')

  if (!enabled) return null

  const addNote = () => {
    if (!newNote.trim()) return
    const note: Note = {
      id: uuidv4(),
      content: newNote.trim(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    const updated = [note, ...notes]
    setNotes(updated)
    localStorage.setItem('focusHub_notes', JSON.stringify(updated))
    setNewNote('')
  }

  const deleteNote = (id: string) => {
    const updated = notes.filter((n) => n.id !== id)
    setNotes(updated)
    localStorage.setItem('focusHub_notes', JSON.stringify(updated))
  }

  return (
    <div className="glass-card p-5 mb-10 animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <StickyNote className="w-4 h-4 text-[var(--accent-light)]" />
        <h3 className="text-sm font-semibold text-[var(--muted)] uppercase tracking-wider">Notes</h3>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addNote()}
          placeholder="Add a note..."
          className="input-field flex-1"
        />
        <button onClick={addNote} className="visionos-btn-primary px-5 py-2.5 text-sm">
          Add
        </button>
      </div>

      <div className="space-y-2 max-h-48 overflow-y-auto">
        {notes.map((note) => (
          <div
            key={note.id}
            className="flex items-start justify-between gap-2 p-3 rounded-[8px] bg-[var(--surface-overlay)]"
          >
            <p className="text-sm text-[var(--fg)] flex-1 break-words line-clamp-4">{note.content}</p>
            <button
              onClick={() => deleteNote(note.id)}
              className="text-[var(--subtle)] hover:text-[var(--danger)] cursor-pointer shrink-0 transition-colors"
            >
              &times;
            </button>
          </div>
        ))}
        {notes.length === 0 && (
          <p className="text-sm text-[var(--subtle)] text-center py-4">
            No notes yet. Start writing!
          </p>
        )}
      </div>
    </div>
  )
}
