import './Stepper.scss'

type StepperProps = {
  currentStep: 1 | 2
}

export function Stepper({ currentStep }: StepperProps) {
  return (
    <nav className="stepper" aria-label="Pasos del cotizador">
      <div className="stepper__step">
        <div className="stepper__step-badge">
          <img
            src={
              currentStep >= 1
                ? '/assets/plans/stepper-active.svg'
                : '/assets/plans/stepper-inactive.svg'
            }
            alt=""
            className="stepper__step-badge-img"
          />
          <span
            className={`stepper__step-number stepper__step-number--${currentStep >= 1 ? 'active' : 'inactive'}`}
          >
            1
          </span>
        </div>
        <span
          className={`stepper__step-label stepper__step-label--${currentStep >= 1 ? 'active' : 'inactive'}`}
        >
          Planes y coberturas
        </span>
      </div>
      <div className="stepper__connector" aria-hidden>
        <img
          src="/assets/plans/stepper-line.svg"
          alt=""
          className="stepper__connector-img"
        />
      </div>
      <div className="stepper__step">
        <div className="stepper__step-badge">
          <img
            src={
              currentStep >= 2
                ? '/assets/plans/stepper-active.svg'
                : '/assets/plans/stepper-inactive.svg'
            }
            alt=""
            className="stepper__step-badge-img"
          />
          <span
            className={`stepper__step-number stepper__step-number--${currentStep >= 2 ? 'active' : 'inactive'}`}
          >
            2
          </span>
        </div>
        <span
          className={`stepper__step-label stepper__step-label--${currentStep >= 2 ? 'active' : 'inactive'}`}
        >
          Resumen
        </span>
      </div>
    </nav>
  )
}
