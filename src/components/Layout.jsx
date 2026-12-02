
import { NavLink, Outlet } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const links = [
  ['/', 'Início', 'bi-house'],
  ['/produtos', 'Produtos', 'bi-grid'],
  ['/clientes', 'Clientes', 'bi-people'],
  ['/pedidos', 'Pedidos', 'bi-receipt'],
  ['/carrinho', 'Carrinho', 'bi-bag']
]

export default function Layout() {
  const { count } = useCart()

  return (
    <div className="app-shell">
      <header className="store-header">
        <NavLink to="/" className="store-logo">
          LojaFácil
        </NavLink>

        <nav className="store-nav">
          {links.map(([to, label, icon]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                isActive ? 'store-link active' : 'store-link'
              }
            >
              <i className={`bi ${icon}`} />
              {label}
              {label === 'Carrinho' && count > 0 && (
                <span className="nav-count">{count}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="store-user">
          <i className="bi bi-person-circle" />
          Administrador
        </div>
      </header>

      <main className="main-area">
        <div className="page-wrap">
          <Outlet />
        </div>
      </main>

      <footer className="store-footer">
        <strong>LojaFácil</strong>
        <span>Sua loja, seu estilo.</span>
      </footer>
    </div>
  )
}
