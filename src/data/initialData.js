
export const initialProducts = [
  {
    id: 1,
    name: "Nike Air Force 1 '07",
    category: "Casual",
    price: 699.90,
    stock: 18,
    description: "Tênis clássico com design versátil e confortável para o dia a dia.",
    emoji: "👟"
  },
  {
    id: 2,
    name: "Nike Pegasus Plus",
    category: "Corrida",
    price: 999.90,
    stock: 12,
    description: "Tênis de corrida leve, com amortecimento e conforto.",
    emoji: "👟"
  },
  {
    id: 3,
    name: "Nike Pegasus 42",
    category: "Corrida",
    price: 899.90,
    stock: 15,
    description: "Tênis desenvolvido para oferecer conforto nas corridas diárias.",
    emoji: "👟"
  },
  {
    id: 4,
    name: "Nike Vomero Plus",
    category: "Corrida",
    price: 1099.90,
    stock: 9,
    description: "Tênis com amortecimento macio para corridas e caminhadas.",
    emoji: "👟"
  },
  {
    id: 5,
    name: "Nike Vomero Premium",
    category: "Corrida",
    price: 1199.90,
    stock: 7,
    description: "Tênis premium com foco em conforto e amortecimento.",
    emoji: "👟"
  },
  {
    id: 6,
    name: "Nike Court Vision Low",
    category: "Casual",
    price: 499.90,
    stock: 20,
    description: "Tênis casual inspirado no estilo clássico do basquete.",
    emoji: "👟"
  }
]

export const initialCustomers = [
  { id: 1, name: 'Ana Souza', email: 'ana@email.com', cpf: '123.456.789-00', phone: '(16) 99999-1111', cep: '13560-000' },
  { id: 2, name: 'Lucas Lima', email: 'lucas@email.com', cpf: '987.654.321-00', phone: '(16) 98888-2222', cep: '13561-000' }
]

export const initialOrders = [
  {
    id: 1001,
    customerId: 1,
    customerName: 'Ana Souza',
    date: '2026-11-28',
    total: 1199.80,
    status: 'Pago',
    payment: 'Pix',
    items: [
      { name: "Nike Air Force 1 '07", quantity: 1, price: 699.90 },
      { name: 'Nike Court Vision Low', quantity: 1, price: 499.90 }
    ]
  },
  {
    id: 1002,
    customerId: 2,
    customerName: 'Lucas Lima',
    date: '2026-11-29',
    total: 999.90,
    status: 'Enviado',
    payment: 'Cartão',
    items: [
      { name: 'Nike Pegasus Plus', quantity: 1, price: 999.90 }
    ]
  }
]
