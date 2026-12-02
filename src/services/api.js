// Camada de dados: atualmente usa localStorage como API simulada.
// A integração com fetch/axios pode ser centralizada neste arquivo.
import * as storage from './storage'
export const api = {
  products: { list: storage.getProducts, save: storage.saveProducts },
  customers: { list: storage.getCustomers, save: storage.saveCustomers },
  orders: { list: storage.getOrders, save: storage.saveOrders }
}
