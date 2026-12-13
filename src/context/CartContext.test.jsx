import { afterEach, expect, test } from 'vitest'
import { act, cleanup, renderHook } from '@testing-library/react'
import { CartProvider, useCart } from './CartContext'

const lamp = { _id: 'lamp', name: 'Lamp', price: 100, imageUrl: '/lamp.png' }
const vase = { _id: 'vase', name: 'Vase', price: 50, imageUrl: '/vase.png' }

const renderCart = () => renderHook(() => useCart(), { wrapper: CartProvider }).result

afterEach(cleanup)

test('adding the same product twice increases its quantity', () => {
  const cart = renderCart()

  act(() => cart.current.addToCart(lamp))
  act(() => cart.current.addToCart(lamp, 2))

  expect(cart.current.cart.items).toHaveLength(1)
  expect(cart.current.cart.items[0].quantity).toBe(3)
})

test('totals cover every product and its quantity', () => {
  const cart = renderCart()

  act(() => cart.current.addToCart(lamp, 2))
  act(() => cart.current.addToCart(vase))

  expect(cart.current.getTotalItems()).toBe(3)
  expect(cart.current.getTotalPrice()).toBe(250)
})

test('setting a quantity to zero removes only that product', () => {
  const cart = renderCart()
  act(() => cart.current.addToCart(lamp))
  act(() => cart.current.addToCart(vase))

  act(() => cart.current.updateQuantity('lamp', 0))

  expect(cart.current.cart.items.map(item => item._id)).toEqual(['vase'])
})

test('clearing the cart empties it', () => {
  const cart = renderCart()
  act(() => cart.current.addToCart(lamp))

  act(() => cart.current.clearCart())

  expect(cart.current.cart.items).toEqual([])
})
