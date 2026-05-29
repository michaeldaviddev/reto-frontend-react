import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import iconFamilyUrl from './assets/icon-family.svg'
import { Header } from '../../components/Header'
import { Stepper } from '../../components/Stepper'
import { BackLink } from '../../components/BackLink'
import { useQuoteContext } from '../../stores/QuoteContext'
import { formatPrice } from '../../lib/utils'
import { DetailGroup } from './components/DetailGroup'
import './Summary.scss'

export function Component() {
  const navigate = useNavigate()
  const { userData, formData, selectedPlan } = useQuoteContext()

  useEffect(() => {
    if (!selectedPlan) {
      navigate('/', { replace: true })
    }
  }, [selectedPlan, navigate])

  if (!selectedPlan) return null

  const personName = userData
    ? `${userData.name} ${userData.lastName}`.trim()
    : ''

  return (
    <div className="summary w-full">
      <Header />

      <Stepper currentStep={2} />

      <BackLink to="/plans" className="summary__back-link" />

      <main className="summary__main">
        <div className="summary__content">
          <h1 className="summary__title">Resumen del seguro</h1>

          <article className="summary__card" aria-label="Detalle del seguro">
            <header className="summary__card-header">
              <p className="summary__card-label">Precios calculados para:</p>
              <div className="summary__card-person">
                <img
                  src={iconFamilyUrl}
                  alt=""
                  className="summary__card-person-icon"
                  aria-hidden
                />
                <p className="summary__card-person-name">
                  {personName}
                </p>
              </div>
            </header>

            <hr className="summary__card-divider" />

            <DetailGroup
              title="Responsable de pago"
              lines={[
                `${formData.documentType}: ${formData.documentNumber}`,
                `Celular: ${formData.phone}`,
              ]}
            />

            <DetailGroup
              title="Plan elegido"
              lines={[
                selectedPlan.name,
                `Costo del Plan: ${formatPrice(selectedPlan.price)}`,
              ]}
            />
          </article>
        </div>
      </main>
    </div>
  )
}
