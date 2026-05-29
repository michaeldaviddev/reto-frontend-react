import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { Header } from './Header'

describe('Header', () => {
  it('renders logo link and phone number', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    )
    expect(screen.getByText('(01) 411 6001')).toBeInTheDocument()
    expect(screen.getByLabelText('RIMAC - Inicio')).toBeInTheDocument()
  })
})
