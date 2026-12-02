import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'
import ProductCard from '../components/ProductCard'
import Toast from '../components/Toast'
export default function Products() {
  const [products,setProducts] = useState(api.products.list())
  const [search,setSearch] = useState('')
  const [category,setCategory] = useState('Todas')
  const [toast,setToast] = useState('')
  const categories = ['Todas', ...new Set(products.map(p=>p.category))]
  const filtered = useMemo(()=>products.filter(p=>(p.name.toLowerCase().includes(search.toLowerCase()))&&(category==='Todas'||p.category===category)),[products,search,category])
  const remove = id => { if(window.confirm('Deseja excluir este produto?')) { const next=products.filter(p=>p.id!==id); setProducts(next); api.products.save(next); setToast('Produto excluído.') } }
  return <><div className="page-heading"><div><span className="eyebrow">CATÁLOGO</span><h1>Produtos</h1><p>Confira e gerencie os produtos da sua loja.</p></div><Link to="/produtos/novo" className="btn btn-primary"><i className="bi bi-plus-lg me-2"/>Novo produto</Link></div>
    <div className="filter-bar"><div className="search-box"><i className="bi bi-search"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar produto pelo nome..." aria-label="Buscar produto"/></div><select className="form-select category-select" value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filtrar categoria">{categories.map(c=><option key={c}>{c}</option>)}</select></div>
    <div className="section-caption">{filtered.length} produtos encontrados</div><div className="products-grid">{filtered.map(p=><div key={p.id} className="product-wrap"><ProductCard product={p}/><div className="product-actions"><Link to={`/produtos/${p.id}/editar`}><i className="bi bi-pencil"/> Editar</Link><button onClick={()=>remove(p.id)}><i className="bi bi-trash"/> Excluir</button></div></div>)}</div>
    {filtered.length===0&&<div className="empty-state"><i className="bi bi-search"/><h3>Nenhum produto encontrado</h3><p>Tente mudar sua busca ou categoria.</p></div>}<Toast message={toast} onClose={()=>setToast('')}/>
  </>
}
