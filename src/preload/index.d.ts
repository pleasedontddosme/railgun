import type { RailgunAPI } from './index'

declare global {
  interface Window {
    api: RailgunAPI
  }
}
