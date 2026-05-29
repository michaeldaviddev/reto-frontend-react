import type { Plan } from '../types/plan'
import { formatPrice } from '../../../lib/utils'

type PlanCardProps = {
  plan: Plan
  onSelect: () => void
}

export function PlanCard({ plan, onSelect }: PlanCardProps) {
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
