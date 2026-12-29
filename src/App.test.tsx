import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('scene navigation', () => {
  it('moves from the invitation to the journey', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Open the envelope' }))
    await user.click(screen.getByRole('button', { name: 'Our 2026 ❤️' }))
    expect(await screen.findByRole('button', { name: 'Open the storybook' })).toBeInTheDocument()
  })
})
