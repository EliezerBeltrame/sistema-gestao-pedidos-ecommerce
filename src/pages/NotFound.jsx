import { Link } from 'react-router-dom'
export default function NotFound(){return <div className="empty-state"><div className="not-found">404</div><h2>Página não encontrada</h2><p>O endereço acessado não existe.</p><Link to="/" className="btn btn-primary">Voltar ao início</Link></div>}
