import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CheckboxField } from './CheckboxField'

describe('CheckboxField', () => {
  it('calls onChange with true when checkbox is clicked', async () => {
    const onChange = vi.fn()
    render(<CheckboxField checked={false} onChange={onChange} label="Acepto" />)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(onChange).toHaveBeenCalledWith(true)
  })
})
