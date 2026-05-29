import { Header } from '../components/Header'
import { Stepper } from '../components/Stepper'
import { BackLink } from '../components/BackLink'
import './Summary.scss'

const SUMMARY_DATA = {
  personName: 'Rocio Miranda Díaz',
  document: 'DNI: 444888888',
  phone: 'Celular: 5130216147',
  planName: 'Plan en Casa y Clínica',
  planCost: 'Costo del Plan: $99 al mes',
} as const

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
                  {SUMMARY_DATA.personName}
                </p>
              </div>
            </header>

            <hr className="summary__card-divider" />

            <DetailGroup
              title="Responsable de pago"
              lines={[SUMMARY_DATA.document, SUMMARY_DATA.phone]}
            />

            <DetailGroup
              title="Plan elegido"
              lines={[SUMMARY_DATA.planName, SUMMARY_DATA.planCost]}
            />
          </article>
        </div>
      </main>
    </div>
  )
}
