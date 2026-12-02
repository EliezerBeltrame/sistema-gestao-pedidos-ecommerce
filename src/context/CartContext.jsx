import { createContext, useContext, useMemo, useState } from 'react'
const CartContext = createContext(null)
export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const add = product => setItems(current => {
    const found = current.find(item => item.id === product.id)
    return found
      ? current.map(item => item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item)
      : [...current, { ...product, quantity: 1 }]
  })
  const change = (id, quantity) => setItems(current => current.map(item => item.id === id ? { ...item, quantity: Math.max(1, Math.min(Number(quantity) || 1, item.stock)) } : item))
  const remove = id => setItems(current => current.filter(item => item.id !== id))
  const clear = () => setItems([])
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const value = useMemo(() => ({ items, add, change, remove, clear, total, count }), [items, total, count])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export const useCart = () => useContext(CartContext)
