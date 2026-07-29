import type { QuickLinkGroup, LinkSize } from '../types'

interface QuickLinksProps {
  enabled: boolean
  groups: QuickLinkGroup[]
  openInNewTab: boolean
  linkSize: LinkSize
  glassStyle: boolean
}

const sizeMap: Record<LinkSize, { icon: string; text: string }> = {
  small: { icon: 'w-8 h-8 text-lg', text: 'text-xs' },
  medium: { icon: 'w-10 h-10 text-xl', text: 'text-sm' },
  large: { icon: 'w-12 h-12 text-2xl', text: 'text-base' },
}

export function QuickLinks({ enabled, groups, openInNewTab, linkSize, glassStyle }: QuickLinksProps) {
  if (!enabled || groups.length === 0) return null

  const s = sizeMap[linkSize]

  return (
    <div className="mb-10 animate-fade-in">
      {groups.map((group) => (
        <div key={group.id} className="mb-6">
          <h3 className="text-sm font-semibold text-[var(--muted)] uppercase tracking-wider mb-4">
            {group.name}
          </h3>
          <div className="flex flex-wrap gap-3">
            {group.links.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target={openInNewTab ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-4 py-2 rounded-card transition-all duration-200 hover:-translate-y-0.5 ${
                  glassStyle
                    ? 'glass-card'
                    : 'bg-[var(--surface-overlay)] border border-[var(--border)] rounded-[8px]'
                }`}
              >
                {link.icon ? (
                  <img src={link.icon} alt="" className={`${s.icon} rounded-full`} />
                ) : (
                  <div className={`${s.icon} rounded-full bg-[var(--accent)]/20 flex items-center justify-center`}>
                    <span className="text-[var(--accent-light)]">
                      {link.title.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
                <span className={`${s.text} text-[var(--fg)] font-medium`}>{link.title}</span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
