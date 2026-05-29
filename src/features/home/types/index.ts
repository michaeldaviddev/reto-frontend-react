export const DOCUMENT_TYPES = ['DNI', 'CE', 'PAS'] as const
export type DocumentType = (typeof DOCUMENT_TYPES)[number]

export type HomeFormValues = {
  documentType: DocumentType
  documentNumber: string
  phone: string
  privacyAccepted: boolean
  commercialAccepted: boolean
}

export type HomeErrors = Partial<Record<keyof HomeFormValues, string>>
