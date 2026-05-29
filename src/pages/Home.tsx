import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Header } from '../components/Header'
import './Home.scss'

const DOCUMENT_TYPES = ['DNI', 'CE', 'PAS'] as const

type DocumentType = (typeof DOCUMENT_TYPES)[number]

export function Component() {
  const navigate = useNavigate()
  const [documentType, setDocumentType] = useState<DocumentType>('DNI')
  const [documentNumber, setDocumentNumber] = useState('87654321')
  const [phone, setPhone] = useState('987654321')
  const [privacyAccepted, setPrivacyAccepted] = useState(true)
  const [commercialAccepted, setCommercialAccepted] = useState(true)

  const canSubmit =
    documentNumber.trim().length > 0 &&
    phone.trim().length > 0 &&
    privacyAccepted &&
    commercialAccepted

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSubmit) return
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
            src="/assets/home/hero.jpg"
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
                src="/assets/home/hero.jpg"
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

          <form className="home__form" onSubmit={handleSubmit} noValidate>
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
                    src="/assets/home/chevron.svg"
                    alt=""
                    className="home__select-chevron"
                    aria-hidden
                  />
                </div>
                <input
                  id="document-number"
                  className="home__input home__input--document"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="87654321"
                  value={documentNumber}
                  onChange={(e) => setDocumentNumber(e.target.value)}
                  aria-label="Número de documento"
                />
              </div>
            </div>

            <div className="home__field">
              <label className="home__label" htmlFor="phone">
                Celular
              </label>
              <input
                id="phone"
                className="home__input"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="987654321"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="home__legal">
              <label className="home__checkbox-row">
                <input
                  type="checkbox"
                  className="home__checkbox"
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                />
                <span className="home__checkbox-label">
                  Acepto la Política de Privacidad
                </span>
              </label>

              <label className="home__checkbox-row">
                <input
                  type="checkbox"
                  className="home__checkbox"
                  checked={commercialAccepted}
                  onChange={(e) => setCommercialAccepted(e.target.checked)}
                />
                <span className="home__checkbox-label">
                  Acepto la Política Comunicaciones Comerciales
                </span>
              </label>

              <button type="button" className="home__terms-link">
                Aplican Términos y Condiciones.
              </button>
            </div>

            <button
              type="submit"
              className="home__submit"
              disabled={!canSubmit}
            >
              Cotiza aquí
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
