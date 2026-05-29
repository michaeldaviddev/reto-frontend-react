import { type ReactNode } from 'react'
import { QuoteProvider } from '../stores/QuoteContext'

export function AppProvider({ children }: { children: ReactNode }) {
  return <QuoteProvider>{children}</QuoteProvider>
}
