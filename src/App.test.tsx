import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('scene navigation', () => {
  it('moves directly from the invitation to January', async () => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Open the envelope' }))
    await user.click(screen.getByRole('button', { name: 'Our 2026 ❤️' }))
    expect(await screen.findByRole('heading', { name: 'January' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Open the storybook' })).not.toBeInTheDocument()
  })
})
