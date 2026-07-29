import { RefreshCw, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react'

interface BackgroundControlsProps {
  loading: boolean
  error: string | null
  onPrev: () => void
  onNext: () => void
  onRefresh: () => void
}

export function BackgroundControls({
  loading, error, onPrev, onNext, onRefresh,
}: BackgroundControlsProps) {
  return (
    <>
      {error && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 border border-red-500/30 text-red-300 text-xs">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      <div className="fixed bottom-6 left-4 z-[60] flex items-center gap-2 glass-panel px-3 py-2 rounded-full">
        <button
          onClick={onPrev}
          className="p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-raised)] transition-all cursor-pointer"
          title="Previous"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={onRefresh}
          className={`p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-raised)] transition-all cursor-pointer ${loading ? 'animate-spin' : ''}`}
          title="Refresh"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        <button
          onClick={onNext}
          className="p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-raised)] transition-all cursor-pointer"
          title="Next"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </>
  )
}
