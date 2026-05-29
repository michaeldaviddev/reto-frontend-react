import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import axios from 'axios'
import heroUrl from '../../assets/home/hero.jpg'
import chevronUrl from '../../assets/home/chevron.svg'
import checkUrl from '../../assets/home/check.svg'
import { Header } from '../../components/Header'
import { useFormContext } from '../../context/FormContext'
import './Home.scss'

const DOCUMENT_TYPES = ['DNI', 'CE', 'PAS'] as const

type DocumentType = (typeof DOCUMENT_TYPES)[number]

type Errors = Partial<Record<keyof ReturnType<typeof getFormValues>, string>>

function getFormValues(
  documentType: DocumentType,
  documentNumber: string,
  phone: string,
  privacyAccepted: boolean,
  commercialAccepted: boolean,
) {
  return { documentType, documentNumber, phone, privacyAccepted, commercialAccepted }
}

function validate(values: ReturnType<typeof getFormValues>): Errors {
  const errors: Errors = {}

  if (!values.documentNumber.trim()) {
    errors.documentNumber = 'Este campo es obligatorio'
  }

  if (!values.phone.trim()) {
    errors.phone = 'Este campo es obligatorio'
  }

  if (!values.privacyAccepted) {
    errors.privacyAccepted = 'Debes aceptar la Política de Privacidad'
  }

  if (!values.commercialAccepted) {
    errors.commercialAccepted = 'Debes aceptar las Comunicaciones Comerciales'
  }

  return errors
}

export function Component() {
  const navigate = useNavigate()
  const { setUserData, setFormData } = useFormContext()

  const [documentType, setDocumentType] = useState<DocumentType>('DNI')
  const [documentNumber, setDocumentNumber] = useState('87654321')
  const [phone, setPhone] = useState('987654321')
  const [privacyAccepted, setPrivacyAccepted] = useState(true)
  const [commercialAccepted, setCommercialAccepted] = useState(true)
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function fetchUser() {
      try {
        const { data } = await axios.get(
          'https://rimac-front-end-challenge.netlify.app/api/user.json',
        )
        if (!cancelled) {
          setUserData(data)
        }
      } catch {
        if (!cancelled) {
          setUserData({ name: 'Rocío', lastName: '', birthDay: '' })
        }
      }
    }
    fetchUser()
    return () => { cancelled = true }
  }, [setUserData])

  const values = getFormValues(
    documentType,
    documentNumber,
    phone,
    privacyAccepted,
    commercialAccepted,
  )

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    setLoading(true)
    setFormData(values)
    navigate('/plans')
  }

  return (
    <div className="home min-h-svh w-full">
      <Header />

      {loading && <div className="home__loading">Cargando...</div>}

      <main className="home__main">
        <div
          className="home__hero-image-wrap home__hero-image-wrap--desktop"
          aria-hidden
        >
          <img
            src={heroUrl}
            alt=""
            className="home__hero-image"
          />
        </div>

        <div className="home__content">
          <section className="home__hero-top" aria-labelledby="home-title">
            <div className="home__hero-copy">
              <span className="home__badge">Seguro Salud Flexible</span>
              <h1 id="home-title" className="home__title">
                Creado para ti y tu familia
              </h1>
              <p className="home__subtitle--desktop">
                Tú eliges cuánto pagar. Ingresa tus datos, cotiza y recibe nuestra
                asesoría. 100% online.
              </p>
            </div>
            <div className="home__hero-image-wrap home__hero-image-wrap--mobile">
              <img
                src={heroUrl}
                alt="Familia sonriendo"
                className="home__hero-image"
              />
            </div>
          </section>

          <hr className="home__divider lg:hidden" />

          <p className="home__subtitle lg:hidden">
            Tú eliges cuánto pagar. Ingresa tus datos, cotiza y recibe nuestra
            asesoría, 100% online.
          </p>

          <form className="home__form" onSubmit={handleSubmit} noValidate style={{ '--check-url': `url("${checkUrl}")` } as React.CSSProperties}>
            <div className="home__field">
              <label className="home__label" htmlFor="document-type">
                Documento
              </label>
              <div className="home__document-row">
                <div className="home__select-wrap">
                  <select
                    id="document-type"
                    className="home__select"
                    value={documentType}
                    onChange={(e) =>
                      setDocumentType(e.target.value as DocumentType)
                    }
                  >
                    {DOCUMENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <img
                    src={chevronUrl}
                    alt=""
                    className="home__select-chevron"
                    aria-hidden
                  />
                </div>
                <input
                  id="document-number"
                  className={`home__input home__input--document${errors.documentNumber ? ' home__input--error' : ''}`}
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="87654321"
                  value={documentNumber}
                  onChange={(e) => setDocumentNumber(e.target.value)}
                  aria-label="Número de documento"
                  aria-invalid={!!errors.documentNumber}
                  aria-describedby={errors.documentNumber ? 'error-documentNumber' : undefined}
                />
              </div>
              {errors.documentNumber && (
                <p className="home__field-error" id="error-documentNumber" role="alert">
                  {errors.documentNumber}
                </p>
              )}
            </div>

            <div className="home__field">
              <label className="home__label" htmlFor="phone">
                Celular
              </label>
              <input
                id="phone"
                className={`home__input${errors.phone ? ' home__input--error' : ''}`}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="987654321"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? 'error-phone' : undefined}
              />
              {errors.phone && (
                <p className="home__field-error" id="error-phone" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="home__legal">
              <label className={`home__checkbox-row${errors.privacyAccepted ? ' home__checkbox-row--error' : ''}`}>
                <input
                  type="checkbox"
                  className="home__checkbox"
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  aria-invalid={!!errors.privacyAccepted}
                  aria-describedby={errors.privacyAccepted ? 'error-privacyAccepted' : undefined}
                />
                <span className="home__checkbox-label">
                  Acepto la Política de Privacidad
                </span>
              </label>

              <label className={`home__checkbox-row${errors.commercialAccepted ? ' home__checkbox-row--error' : ''}`}>
                <input
                  type="checkbox"
                  className="home__checkbox"
                  checked={commercialAccepted}
                  onChange={(e) => setCommercialAccepted(e.target.checked)}
                  aria-invalid={!!errors.commercialAccepted}
                  aria-describedby={errors.commercialAccepted ? 'error-commercialAccepted' : undefined}
                />
                <span className="home__checkbox-label">
                  Acepto la Política Comunicaciones Comerciales
                </span>
              </label>

              {errors.privacyAccepted && (
                <p className="home__field-error" id="error-privacyAccepted" role="alert">
                  {errors.privacyAccepted}
                </p>
              )}
              {errors.commercialAccepted && (
                <p className="home__field-error" id="error-commercialAccepted" role="alert">
                  {errors.commercialAccepted}
                </p>
              )}

              <button type="button" className="home__terms-link">
                Aplican Términos y Condiciones.
              </button>
            </div>

            <button
              type="submit"
              className="home__submit"
            >
              Cotiza aquí
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
