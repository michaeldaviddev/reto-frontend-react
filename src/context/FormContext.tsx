import { createContext, useContext, useState, type ReactNode } from 'react'

type UserData = {
  name: string
  lastName: string
  birthDay: string
}

export type FormData = {
  documentType: string
  documentNumber: string
  phone: string
  privacyAccepted: boolean
  commercialAccepted: boolean
}

export type PlanSelection = {
  name: string
  price: number
  originalPrice?: number
}

type FormContextValue = {
  userData: UserData | null
  setUserData: (data: UserData) => void
  formData: FormData
  setFormData: (data: FormData) => void
  beneficiary: 'self' | 'other' | null
  setBeneficiary: (b: 'self' | 'other' | null) => void
  selectedPlan: PlanSelection | null
  setSelectedPlan: (p: PlanSelection | null) => void
}

const defaultFormData: FormData = {
  documentType: 'DNI',
  documentNumber: '',
  phone: '',
  privacyAccepted: false,
  commercialAccepted: false,
}

const FormContext = createContext<FormContextValue | null>(null)

export function FormProvider({ children }: { children: ReactNode }) {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [formData, setFormData] = useState<FormData>(defaultFormData)
  const [beneficiary, setBeneficiary] = useState<'self' | 'other' | null>(null)
  const [selectedPlan, setSelectedPlan] = useState<PlanSelection | null>(null)

  return (
    <FormContext.Provider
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
    </FormContext.Provider>
  )
}

export function useFormContext() {
  const ctx = useContext(FormContext)
  if (!ctx) throw new Error('useFormContext must be used within FormProvider')
  return ctx
}
