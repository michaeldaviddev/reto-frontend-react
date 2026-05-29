import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router'
import axios from 'axios'
import protectionIconUrl from '../../assets/plans/icon-protection-person.svg'
import addUserIconUrl from '../../assets/plans/icon-add-user-plus.svg'
import hospitalIconUrl from '../../assets/plans/icon-hospital.svg'
import homeIconUrl from '../../assets/plans/icon-home.svg'
import radioCheckedUrl from '../../assets/plans/radio-checked.svg'
import radioDefaultUrl from '../../assets/plans/radio-default.svg'
import btnBackUrl from '../../assets/plans/btn-back.svg'
import carouselLeftUrl from '../../assets/plans/chevron-carousel-left.svg'
import carouselRightUrl from '../../assets/plans/chevron-carousel-right.svg'
import { Header } from '../../components/Header'
import { Stepper } from '../../components/Stepper'
import { BackLink } from '../../components/BackLink'
import { useFormContext } from '../../context/FormContext'
import { formatPrice, calculateAge } from '../../lib/utils'
import './Plans.scss'

const PLANS_API = 'https://rimac-front-end-challenge.netlify.app/api/plans.json'

type BeneficiaryType = 'self' | 'other'

type ApiPlan = {
  name: string
  price: number
  description: string[]
  age: number
}

type PlanFeature = {
  bold: string
  regular: string
}

type Plan = {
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
    icon: protectionIconUrl,
  },
  {
    id: 'other',
    title: 'Para alguien más',
    description:
      'Realiza una cotización para uno de tus familiares o cualquier persona.',
    icon: addUserIconUrl,
  },
]

function getPlanIcon(name: string): string {
  if (name === 'Plan en Casa y Clínica') return hospitalIconUrl
  return homeIconUrl
}

function RadioIndicator({ checked }: { checked: boolean }) {
  return (
    <img
      src={checked ? radioCheckedUrl : radioDefaultUrl}
      alt=""
      className="plans__radio"
      aria-hidden
    />
  )
}

function PlanCard({
  plan,
  onSelect,
}: {
  plan: Plan
  onSelect: () => void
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
          <p className="plans__plan-price">
            {plan.discount && (
              <span className="plans__plan-price--original">
                {formatPrice(plan.originalPrice)}
              </span>
            )}
            <span>{formatPrice(plan.price)}</span>
          </p>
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
          <li key={feature.regular} className="plans__plan-feature">
            <span>
              {feature.bold && <strong>{feature.bold}</strong>}
              {feature.regular}
            </span>
          </li>
        ))}
      </ul>

      <button type="button" className="plans__plan-cta" onClick={onSelect}>
        Seleccionar plan
      </button>
    </article>
  )
}

export function Component() {
  const navigate = useNavigate()
  const { userData, beneficiary, setBeneficiary, setSelectedPlan } = useFormContext()

  const [apiPlans, setApiPlans] = useState<ApiPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [planIndex, setPlanIndex] = useState(0)

  useEffect(() => {
    if (!userData) {
      navigate('/', { replace: true })
    }
  }, [userData, navigate])

  useEffect(() => {
    let cancelled = false
    async function fetchPlans() {
      try {
        const { data } = await axios.get<{ list: ApiPlan[] }>(PLANS_API)
        if (!cancelled) {
          setApiPlans(data.list)
          setError(false)
        }
      } catch {
        if (!cancelled) setError(true)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchPlans()
    return () => { cancelled = true }
  }, [])

  const userAge = userData ? calculateAge(userData.birthDay) : 0

  const filteredPlans: Plan[] = apiPlans
    .filter((p) => userAge <= p.age)
    .map((p) => {
      const isDiscounted = beneficiary === 'other'
      const discountedPrice = isDiscounted ? Math.round(p.price * 95) / 100 : p.price
      return {
        id: p.name.replace(/\s+/g, '-').toLowerCase(),
        name: p.name.trim(),
        originalPrice: p.price,
        price: discountedPrice,
        discount: isDiscounted,
        recommended: false,
        icon: getPlanIcon(p.name),
        features: p.description.map((desc) => ({
          bold: '',
          regular: desc,
        })),
        age: p.age,
      }
    })
    .sort((a, b) => b.originalPrice - a.originalPrice)
    .map((p, i, arr) => ({
      ...p,
      recommended: arr.length > 0 && i === 0,
    }))

  const totalPlans = filteredPlans.length
  const currentPlan = filteredPlans[planIndex]

  useEffect(() => {
    setPlanIndex(0)
  }, [beneficiary, filteredPlans.length])

  function handleSelectPlan(plan: Plan) {
    setSelectedPlan({
      name: plan.name,
      price: plan.price,
      originalPrice: plan.discount ? plan.originalPrice : undefined,
    })
    navigate('/summary')
  }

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
              src={btnBackUrl}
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

      <BackLink to="/" className="plans__back-link" />

      <main className="plans__main">
        <section className="plans__intro" aria-labelledby="plans-title">
          <h1 id="plans-title" className="plans__title">
            {userData?.name ?? 'Usuario'} ¿Para quién deseas cotizar?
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

        {beneficiary && (
          <section className="plans__plans-section" aria-label="Planes disponibles">
            {loading && (
              <p className="plans__status">Cargando planes...</p>
            )}

            {error && !loading && (
              <p className="plans__status plans__status--error">
                No pudimos cargar los planes. Intenta de nuevo.
              </p>
            )}

            {!loading && !error && totalPlans === 0 && (
              <p className="plans__status">
                No hay planes disponibles para tu edad.
              </p>
            )}

            {!loading && !error && totalPlans > 0 && (
              <>
                <div className="plans__carousel lg:hidden">
                  <div className="plans__carousel-viewport">
                    <div className="plans__carousel-fade plans__carousel-fade--left" aria-hidden />
                    {currentPlan && (
                      <PlanCard
                        plan={currentPlan}
                        onSelect={() => handleSelectPlan(currentPlan)}
                      />
                    )}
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
                          src={carouselLeftUrl}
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
                          src={carouselRightUrl}
                          alt=""
                          className="plans__pagination-btn-icon"
                        />
                      </span>
                    </button>
                  </div>
                </div>

                <div className="plans__plans-grid">
                  {filteredPlans.map((plan) => (
                    <PlanCard
                      key={plan.id}
                      plan={plan}
                      onSelect={() => handleSelectPlan(plan)}
                    />
                  ))}
                </div>
              </>
            )}
          </section>
        )}
      </main>
    </div>
  )
}
