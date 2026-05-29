import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Stepper } from './Stepper'

describe('Stepper', () => {
  it('marks step 1 active when currentStep is 1', () => {
    render(<Stepper currentStep={1} />)
    expect(screen.getByText('1').closest('.stepper__step-number--active')).toBeInTheDocument()
  })

  it('marks step 2 active when currentStep is 2', () => {
    render(<Stepper currentStep={2} />)
    expect(screen.getByText('2').closest('.stepper__step-number--active')).toBeInTheDocument()
  })
})
