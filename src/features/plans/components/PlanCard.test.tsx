import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PlanCard } from './PlanCard'
import type { Plan } from '../types'

const basePlan: Plan = {
  id: '1',
  name: 'Plan Premium',
  originalPrice: 99,
  price: 79,
  discount: true,
  recommended: true,
  icon: '/icon.svg',
  features: [{ bold: 'Médico', regular: ' a domicilio' }],
  age: 30,
}

describe('PlanCard', () => {
  it('renders plan name and price', () => {
    render(<PlanCard plan={basePlan} onSelect={() => {}} />)
    expect(screen.getByText('Plan Premium')).toBeInTheDocument()
    expect(screen.getByText('$79 al mes')).toBeInTheDocument()
  })

  it('shows recommended badge when plan is recommended', () => {
    render(<PlanCard plan={basePlan} onSelect={() => {}} />)
    expect(screen.getByText('Plan recomendado')).toBeInTheDocument()
  })

  it('calls onSelect when button is clicked', async () => {
    const onSelect = vi.fn()
    render(<PlanCard plan={basePlan} onSelect={onSelect} />)
    await userEvent.click(screen.getByText('Seleccionar plan'))
    expect(onSelect).toHaveBeenCalledOnce()
  })
})
