import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import StatCard from '../components/StatCard'
describe('StatCard', () => {
  it('exibe o título e o valor informado', () => {
    render(<StatCard icon="bi-box" label="Produtos" value="6" note="Itens no catálogo" />)
    expect(screen.getByText('Produtos')).toBeInTheDocument()
    expect(screen.getByText('6')).toBeInTheDocument()
  })
})
