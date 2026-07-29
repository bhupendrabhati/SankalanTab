import type { MediaResult } from '../../types'
export type { MediaResult }

export interface ProviderInterface {
  name: string
  search(query: string, count?: number): Promise<MediaResult[]>
  getRandom(query?: string): Promise<MediaResult>
  getTrending(count?: number): Promise<MediaResult[]>
}
