import { useState } from 'react'
import { Link } from 'react-router'
import { Header } from '../components/Header'
import { Stepper } from '../components/Stepper'
import { BackLink } from '../components/BackLink'
import './Plans.scss'

type BeneficiaryType = 'self' | 'other'

type PlanFeature = {
  bold: string
  regular: string
}

type Plan = {
  id: string
  name: string
  price: string
  recommended?: boolean
  icon: string
  features: PlanFeature[]
}

const BENEFICIARY_OPTIONS: {
  id: BeneficiaryType
  title: string
  description: string
  icon: string
}[] = [
  {
    id: 'self',
    title: 'Para mí',
    description:
      'Cotiza tu seguro de salud y agrega familiares si así lo deseas.',
    icon: '/assets/plans/icon-protection-person.svg',
  },
  {
    id: 'other',
    title: 'Para alguien más',
    description:
      'Realiza una cotización para uno de tus familiares o cualquier persona.',
    icon: '/assets/plans/icon-add-user-plus.svg',
  },
]

const PLANS: Plan[] = [
  {
    id: 'casa',
    name: 'Plan en Casa',
    price: '$39 al mes',
    icon: '/assets/plans/icon-home.svg',
    features: [
      {
        bold: 'Médico general a domicilio ',
        regular: 'por S/20 y medicinas cubiertas al 100%.',
      },
      {
        bold: 'Videoconsulta',
        regular:
          ' y orientación telefónica  al 100% en medicina general + pediatría',
      },
      {
        bold: 'Indemnización',
        regular:
          ' de S/300 en caso de hospitalización por más de un día.',
      },
    ],
  },
  {
    id: 'casa-clinica',
    name: 'Plan en Casa y Clínica',
    price: '$99 al mes',
    recommended: true,
    icon: '/assets/plans/icon-hospital.svg',
    features: [
      {
        bold: 'Consultas en clínica',
        regular: ' para cualquier especialidad. ',
      },
      {
        bold: 'Medicinas y exámenes ',
        regular: 'derivados cubiertos al 80%',
      },
      {
        bold: 'Atención médica en ',
        regular: 'más de 200 clínicas del país.',
      },
    ],
  },
  {
    id: 'casa-chequeo',
    name: 'Plan en Casa + Chequeo',
    price: '$49 al mes',
    icon: '/assets/plans/icon-home.svg',
    features: [
      {
        bold: 'Un Chequeo preventivo general ',
        regular: 'de manera presencial o virtual.',
      },
      {
        bold: 'Acceso a Vacunas',
        regular:
          ' en el Programa del MINSA en centros privados. ',
      },
      {
        bold: 'Incluye todos los beneficios del Plan en Casa. ',
        regular: '',
      },
    ],
  },
]

const USER_NAME = 'Rocío'

function RadioIndicator({ checked }: { checked: boolean }) {
  return (
    <img
      src={checked ? '/assets/plans/radio-checked.svg' : '/assets/plans/radio-default.svg'}
      alt=""
      className="plans__radio"
      aria-hidden
    />
  )
}

function PlanCard({
  plan,
}: {
  plan: Plan
}) {
  return (
    <article
      className={`plans__plan-card${plan.recommended ? ' plans__plan-card--recommended' : ''}`}
    >
      {plan.recommended && (
        <span className="plans__plan-badge">Plan recomendado</span>
      )}

      <div className="plans__plan-header">
        <div className="plans__plan-header-text">
          <h3
            className={`plans__plan-name${plan.recommended ? '' : ' plans__plan-name--compact'}`}
          >
            {plan.name}
          </h3>
          <p className="plans__plan-cost-label">Costo del plan</p>
          <p className="plans__plan-price">{plan.price}</p>
        </div>
        <img
          src={plan.icon}
          alt=""
          className="plans__plan-icon"
          aria-hidden
        />
      </div>

      <hr className="plans__plan-divider" />

      <ul className="plans__plan-features">
        {plan.features.map((feature) => (
          <li key={feature.bold} className="plans__plan-feature">
            <span>
              <strong>{feature.bold}</strong>
              {feature.regular}
            </span>
          </li>
        ))}
      </ul>

      <button type="button" className="plans__plan-cta">
        Seleccionar plan
      </button>
    </article>
  )
}

export function Component() {
  const [beneficiary, setBeneficiary] = useState<BeneficiaryType>('self')
  const [planIndex, setPlanIndex] = useState(0)

  const currentPlan = PLANS[planIndex]
  const totalPlans = PLANS.length

  function goToPrevPlan() {
    setPlanIndex((index) => Math.max(0, index - 1))
  }

  function goToNextPlan() {
    setPlanIndex((index) => Math.min(totalPlans - 1, index + 1))
  }

  return (
    <div className="plans w-full">
      <Header />

      <div className="plans__stepper-mobile">
        <div className="plans__stepper-row">
          <Link
            to="/"
            className="plans__back-btn"
            aria-label="Volver al paso anterior"
          >
            <img
              src="/assets/plans/btn-back.svg"
              alt=""
              className="plans__back-btn-icon"
            />
          </Link>
          <span className="plans__step-label">Paso 1 de 2</span>
          <progress
            className="plans__progress"
            value={1}
            max={2}
            aria-label="Progreso del flujo"
          />
        </div>
        <div className="plans__stepper-divider" />
      </div>

      <Stepper currentStep={1} />

      <BackLink to="/" />

      <main className="plans__main">
        <section className="plans__intro" aria-labelledby="plans-title">
          <h1 id="plans-title" className="plans__title">
            {USER_NAME} ¿Para quién deseas cotizar?
          </h1>
          <p className="plans__description">
            Selecciona la opción que se ajuste más a tus necesidades.
          </p>
        </section>

        <section className="plans__beneficiary" aria-label="Tipo de beneficiario">
          {BENEFICIARY_OPTIONS.map((option) => {
            const selected = beneficiary === option.id
            return (
              <button
                key={option.id}
                type="button"
                className={`plans__beneficiary-card${selected ? ' plans__beneficiary-card--selected' : ''}`}
                onClick={() => setBeneficiary(option.id)}
                aria-pressed={selected}
              >
                <RadioIndicator checked={selected} />
                <div className="plans__beneficiary-body">
                  <div className="plans__beneficiary-head">
                    <img
                      src={option.icon}
                      alt=""
                      className="plans__beneficiary-icon"
                      aria-hidden
                    />
                    <h2 className="plans__beneficiary-title">{option.title}</h2>
                  </div>
                  <p className="plans__beneficiary-text">{option.description}</p>
                </div>
              </button>
            )
          })}
        </section>

        <section className="plans__plans-section" aria-label="Planes disponibles">
          <div className="plans__carousel lg:hidden">
            <div className="plans__carousel-viewport">
              <div className="plans__carousel-fade plans__carousel-fade--left" aria-hidden />
              <PlanCard plan={currentPlan} />
              <div className="plans__carousel-fade" aria-hidden />
            </div>

            <div className="plans__pagination">
              <button
                type="button"
                className="plans__pagination-btn"
                onClick={goToPrevPlan}
                disabled={planIndex === 0}
                aria-label="Plan anterior"
              >
                <span className="plans__pagination-btn-inner">
                  <img
                    src="/assets/plans/chevron-carousel-left.svg"
                    alt=""
                    className="plans__pagination-btn-icon"
                  />
                </span>
              </button>
              <span className="plans__pagination-text">
                {planIndex + 1} / {totalPlans}
              </span>
              <button
                type="button"
                className="plans__pagination-btn"
                onClick={goToNextPlan}
                disabled={planIndex === totalPlans - 1}
                aria-label="Plan siguiente"
              >
                <span className="plans__pagination-btn-inner">
                  <img
                    src="/assets/plans/chevron-carousel-right.svg"
                    alt=""
                    className="plans__pagination-btn-icon"
                  />
                </span>
              </button>
            </div>
          </div>

          <div className="plans__plans-grid">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
