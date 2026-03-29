import { AppShell } from '@/components/layout/AppShell'
import { useKeyboard } from '@/hooks/useKeyboard'
import { useJtrEvents } from '@/hooks/useJtrEvents'

export default function App() {
  useKeyboard()
  useJtrEvents()

  return <AppShell />
}
