import { render, screen, fireEvent } from '@testing-library/react'
import { InputField } from '../components/InputField'
import React from 'react'

describe('InputField', () => {
  it('renders label and helper text', () => {
    render(<InputField label="Email" helperText="We never share your email" />)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByText('We never share your email')).toBeInTheDocument()
  })

  it('shows error message when invalid', () => {
    render(<InputField label="Name" invalid errorMessage="Required" />)
    expect(screen.getByText('Required')).toBeInTheDocument()
    const input = screen.getByLabelText('Name')
    expect(input).toHaveAttribute('aria-invalid', 'true')
  })

  it('clears value when Clear is clicked', () => {
    const Wrapper = () => {
      const [v, setV] = React.useState('hello')
      return <InputField label="Field" value={v} onChange={(e) => setV(e.target.value)} allowClear />
    }
    render(<Wrapper />)
    const btn = screen.getByRole('button', { name: 'Clear input' })
    fireEvent.click(btn)
    const input = screen.getByLabelText('Field') as HTMLInputElement
    expect(input.value).toBe('')
  })

  it('toggles password visibility', () => {
    render(<InputField label="Password" type="password" passwordToggle />)
    const toggle = screen.getByRole('button', { name: 'Show password' })
    fireEvent.click(toggle)
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text')
  })
})