import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

const products = [
  { _id: '1', name: 'מנורת שולחן', description: 'אור רך לפינת עבודה', price: 100, category: 'תאורה', imageUrl: '/1.png', inStock: true, stockQuantity: 5 },
  { _id: '2', name: 'אגרטל', description: 'זכוכית בעבודת יד', price: 50, category: 'כלי בית', imageUrl: '/2.png', inStock: false, stockQuantity: 0 },
]

const cardOf = name => screen.getByText(name).closest('.product-card')

beforeEach(() => {
  window.history.pushState({}, '', '/products')
  vi.stubGlobal('alert', vi.fn())
  // Stands in for the API: returns the products, filtered by the category parameter
  vi.stubGlobal('fetch', vi.fn(async url => {
    const category = new URL(url).searchParams.get('category')
    const data = products.filter(product => !category || product.category === category)
    return { json: async () => ({ success: true, data }) }
  }))
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test('the catalog lists products from the API', async () => {
  render(<App />)

  expect(await screen.findByText('מנורת שולחן')).toBeTruthy()
  expect(screen.getByText('אגרטל')).toBeTruthy()
})

test('choosing a category requests and shows only that category', async () => {
  render(<App />)
  await screen.findByText('אגרטל')

  await userEvent.click(screen.getByRole('button', { name: 'תאורה' }))

  await waitFor(() => expect(screen.queryByText('אגרטל')).toBeNull())
  expect(screen.getByText('מנורת שולחן')).toBeTruthy()
})

test('a product that is out of stock cannot be added to the cart', async () => {
  render(<App />)
  await screen.findByText('אגרטל')

  expect(within(cardOf('אגרטל')).getByRole('button').disabled).toBe(true)
})

test('a product added from the catalog appears in the cart', async () => {
  render(<App />)
  await screen.findByText('מנורת שולחן')

  await userEvent.click(within(cardOf('מנורת שולחן')).getByRole('button'))
  await userEvent.click(document.querySelector('header a[href="/cart"]'))

  expect(screen.getByText('סה"כ: ₪100')).toBeTruthy()
})
