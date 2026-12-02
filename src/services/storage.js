import { initialProducts, initialCustomers, initialOrders } from '../data/initialData'

const read = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}
export const getProducts = () => read('loja_products', initialProducts)
export const saveProducts = value => localStorage.setItem('loja_products', JSON.stringify(value))
export const getCustomers = () => read('loja_customers', initialCustomers)
export const saveCustomers = value => localStorage.setItem('loja_customers', JSON.stringify(value))
export const getOrders = () => read('loja_orders', initialOrders)
export const saveOrders = value => localStorage.setItem('loja_orders', JSON.stringify(value))
