export type BeneficiaryType = 'self' | 'other'

export type PlanFeature = {
  bold: string
  regular: string
}

export type Plan = {
  id: string
  name: string
  originalPrice: number
  price: number
  discount: boolean
  recommended: boolean
  icon: string
  features: PlanFeature[]
  age: number
}
