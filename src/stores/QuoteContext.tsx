import { createContext, useContext, useState, type ReactNode } from 'react'
import type { UserData } from '../types/user'
import type { FormData } from '../types/form'
import type { PlanSelection } from '../types/plan'

type QuoteContextValue = {
  userData: UserData | null
  setUserData: (data: UserData) => void
  formData: FormData
  setFormData: (data: FormData) => void
  beneficiary: 'self' | 'other' | null
  setBeneficiary: (b: 'self' | 'other' | null) => void
  selectedPlan: PlanSelection | null
  setSelectedPlan: (p: PlanSelection | null) => void
}

const QuoteContext = createContext<QuoteContextValue | null>(null)

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [formData, setFormData] = useState<FormData>({
    documentType: 'DNI',
    documentNumber: '',
    phone: '',
    privacyAccepted: false,
    commercialAccepted: false,
  })
  const [beneficiary, setBeneficiary] = useState<'self' | 'other' | null>(null)
  const [selectedPlan, setSelectedPlan] = useState<PlanSelection | null>(null)

  return (
    <QuoteContext.Provider
      value={{
        userData,
        setUserData,
        formData,
        setFormData,
        beneficiary,
        setBeneficiary,
        selectedPlan,
        setSelectedPlan,
      }}
    >
      {children}
    </QuoteContext.Provider>
  )
}

export function useQuoteContext() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuoteContext must be used within QuoteProvider')
  return ctx
}
