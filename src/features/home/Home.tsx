import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import heroUrl from './assets/hero.jpg'
import chevronUrl from './assets/chevron.svg'
import checkUrl from './assets/check.svg'
import { Header } from '../../components/Header'
import { useQuoteContext } from '../../stores/QuoteContext'
import { fetchUserData } from './api/user'
import { DOCUMENT_TYPES, type DocumentType, type HomeErrors, type HomeFormValues } from './types'
import { CheckboxField } from './components/CheckboxField'
import './Home.scss'

function validate(values: HomeFormValues): HomeErrors {
  const errors: HomeErrors = {}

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
  const { setUserData, setFormData } = useQuoteContext()

  const [documentType, setDocumentType] = useState<DocumentType>('DNI')
  const [documentNumber, setDocumentNumber] = useState('')
  const [phone, setPhone] = useState('')
  const [privacyAccepted, setPrivacyAccepted] = useState(false)
  const [commercialAccepted, setCommercialAccepted] = useState(false)
  const [errors, setErrors] = useState<HomeErrors>({})

  useEffect(() => {
    let cancelled = false
    async function loadUser() {
      const data = await fetchUserData()
      if (!cancelled) {
        setUserData(data)
      }
    }
    loadUser()
    return () => { cancelled = true }
  }, [setUserData])

  const formStyle = { '--check-url': `url("${checkUrl}")` } as React.CSSProperties

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const values: HomeFormValues = {
      documentType, documentNumber, phone, privacyAccepted, commercialAccepted,
    }
    const validationErrors = validate(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    setFormData(values)
    navigate('/plans')
  }

  return (
    <div className="home min-h-svh w-full">
      <Header />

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

          <form className="home__form" onSubmit={handleSubmit} noValidate style={formStyle}>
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
                  placeholder=""
                  value={documentNumber}
                  onChange={(e) => setDocumentNumber(e.target.value)}
                  aria-label="Número de documento"
                  aria-invalid={!!errors.documentNumber}
                  aria-describedby={errors.documentNumber && 'error-documentNumber'}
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
                placeholder=""
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone && 'error-phone'}
              />
              {errors.phone && (
                <p className="home__field-error" id="error-phone" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="home__legal">
              <CheckboxField
                checked={privacyAccepted}
                onChange={setPrivacyAccepted}
                error={errors.privacyAccepted}
                label="Acepto la Política de Privacidad"
              />

              <CheckboxField
                checked={commercialAccepted}
                onChange={setCommercialAccepted}
                error={errors.commercialAccepted}
                label="Acepto la Política Comunicaciones Comerciales"
              />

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
