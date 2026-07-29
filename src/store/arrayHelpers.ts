export function addItem<T extends { id: string; order: number }>(items: T[], item: T): T[] {
  return [...items, { ...item, order: items.length }]
}

export function deleteItem<T extends { id: string }>(items: T[], id: string): T[] {
  return items.filter((i) => i.id !== id)
}

export function duplicateItem<T extends { id: string; order: number }>(items: T[], item: T, suffix = '(copy)'): T[] {
  const newItem = { ...item, id: crypto.randomUUID(), label: (item as any).label ? (item as any).label + ` ${suffix}` : undefined, name: (item as any).name ? (item as any).name + ` ${suffix}` : undefined, order: items.length }
  return [...items, newItem]
}

export function toggleItem<T extends { id: string }>(items: T[], id: string, key: keyof T): T[] {
  return items.map((i) => i.id === id ? { ...i, [key]: !i[key] } : i)
}

export function updateItem<T extends { id: string }>(items: T[], id: string, updates: Partial<T>): T[] {
  return items.map((i) => i.id === id ? { ...i, ...updates } : i)
}


