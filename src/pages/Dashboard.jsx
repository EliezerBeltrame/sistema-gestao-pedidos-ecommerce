import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { api } from '../services/api'
import StatCard from '../components/StatCard'
export default function Dashboard() {
  const [products] = useState(api.products.list())
  const [customers] = useState(api.customers.list())
  const [orders] = useState(api.orders.list())
  const revenue = orders.filter(o => o.status !== 'Cancelado').reduce((s,o) => s + o.total, 0)
  return <><div className="page-heading"><div><span className="eyebrow">VISÃO GERAL</span><h1>Bom dia! 👋</h1><p>Acompanhe o resumo da sua loja.</p></div><Link to="/produtos" className="btn btn-primary"><i className="bi bi-plus-lg me-2"/>Ver produtos</Link></div>
    <div className="stats-grid"><StatCard icon="bi-currency-dollar" label="Vendas registradas" value={revenue.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})} note="Total dos pedidos ativos"/><StatCard icon="bi-receipt" label="Pedidos" value={orders.length} note="Pedidos cadastrados"/><StatCard icon="bi-box-seam" label="Produtos" value={products.length} note="Itens no catálogo"/><StatCard icon="bi-people" label="Clientes" value={customers.length} note="Clientes cadastrados"/></div>
    <div className="content-grid"><section className="panel"><div className="panel-heading"><div><h2>Pedidos recentes</h2><p>Últimas compras registradas</p></div><Link to="/pedidos">Ver todos <i className="bi bi-arrow-right"/></Link></div><div className="table-responsive"><table className="table align-middle"><thead><tr><th>Pedido</th><th>Cliente</th><th>Data</th><th>Total</th><th>Status</th></tr></thead><tbody>{orders.slice(0,5).map(o=><tr key={o.id}><td>#{o.id}</td><td>{o.customerName}</td><td>{new Date(o.date+'T12:00:00').toLocaleDateString('pt-BR')}</td><td>{o.total.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</td><td><span className={`status status-${o.status.toLowerCase()}`}>{o.status}</span></td></tr>)}</tbody></table></div></section><section className="welcome-panel"><div className="welcome-emoji">🛍️</div><h2>Sua loja em um só lugar</h2><p>Gerencie produtos, clientes e pedidos de forma simples.</p><Link to="/clientes" className="btn btn-outline-light">Gerenciar clientes</Link></section></div>
  </>
}
