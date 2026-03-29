import { useEffect } from 'react'
import { useSessionStore, type SessionTab } from '@/stores/useSessionStore'
import { useStatsStore } from '@/stores/useStatsStore'
import type { JtrEvent } from '../../../shared/types/jtr.types'

export function useJtrEvents() {
  const { updateSessionTab } = useSessionStore()
  const { addEntry } = useStatsStore()

  useEffect(() => {
    const unsubscribe = window.api.jtr.onEvent((event: JtrEvent) => {
      switch (event.type) {
        case 'status':
          updateSessionTab(event.sessionId, {
            speed: event.data.speed,
            speedLabel: event.data.speedLabel,
            progress: event.data.progress,
            eta: event.data.eta,
            guesses: event.data.guesses
          } as Partial<SessionTab>)
          addEntry({
            timestamp: Date.now(),
            speed: event.data.speed,
            progress: event.data.progress,
            crackedCount: event.data.guesses
          })
          break

        case 'cracked': {
          const state = useSessionStore.getState()
          const tab = state.tabs.find((t) => t.id === event.sessionId) as SessionTab | undefined
          if (tab) {
            updateSessionTab(event.sessionId, {
              results: [
                ...(tab.results || []),
                {
                  id: `${event.sessionId}_${Date.now()}`,
                  password: event.data.password,
                  hash: event.data.hash,
                  user: event.data.user,
                  hashType: tab.config.hashFormat || 'unknown',
                  crackedAt: event.data.timestamp,
                  sessionId: event.sessionId
                }
              ],
              guesses: (tab.guesses || 0) + 1
            } as Partial<SessionTab>)
          }
          break
        }

        case 'complete':
          updateSessionTab(event.sessionId, {
            status: 'completed'
          } as Partial<SessionTab>)
          break

        case 'error':
          updateSessionTab(event.sessionId, {
            status: 'error'
          } as Partial<SessionTab>)
          break
      }
    })

    return unsubscribe
  }, [updateSessionTab, addEntry])
}
