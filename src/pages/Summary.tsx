import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { Header } from '../components/Header'
import { Stepper } from '../components/Stepper'
import { BackLink } from '../components/BackLink'
import { useFormContext } from '../context/FormContext'
import './Summary.scss'

function formatPrice(price: number): string {
  const formatted = price % 1 === 0 ? `$${price}` : `$${price.toFixed(2)}`
  return `${formatted} al mes`
}

function DetailGroup({
  title,
  lines,
}: {
  title: string
  lines: string[]
}) {
  return (
    <div className="summary__detail-group">
      <h3 className="summary__detail-title">{title}</h3>
      {lines.map((line) => (
        <p key={line} className="summary__detail-text">
          {line}
        </p>
      ))}
    </div>
  )
}

export function Component() {
  const navigate = useNavigate()
  const { userData, formData, selectedPlan } = useFormContext()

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

      <BackLink to="/plans" />

      <main className="summary__main">
        <div className="summary__content">
          <h1 className="summary__title">Resumen del seguro</h1>

          <article className="summary__card" aria-label="Detalle del seguro">
            <header className="summary__card-header">
              <p className="summary__card-label">Precios calculados para:</p>
              <div className="summary__card-person">
                <img
                  src="/assets/summary/icon-family.svg"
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
