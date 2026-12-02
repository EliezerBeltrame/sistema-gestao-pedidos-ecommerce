
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const images = {
  'air force': 'https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_1.0/h_386,c_limit/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/5daa00d9-afae-4125-a95c-fc71923b81c3/AIR+FORCE+1+%2707.png',

  'pegasus plus': 'https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_1.0/h_599,c_limit/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/6a69bd46-726a-4ccf-9de3-89a0f33c0465/NIKE+PEGASUS+PLUS+2.png',

  'pegasus 42': 'https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_1.0/h_599,c_limit/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/d23d4909-9a6b-4946-a4f6-1396b2db8e46/AIR+ZOOM+PEGASUS+42.png',

  'vomero plus': 'https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_1.0/h_386,c_limit/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/a50e4a6a-c2ee-4983-8d9a-c7153c8e6f2b/NIKE+VOMERO+PLUS.png',

  'vomero premium': 'https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_1.0/h_386,c_limit/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/b8485ee6-f4b9-48c2-990b-85a1ecc95d96/NIKE+VOMERO+PREMIUM.png',

  'court vision': 'https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_1.0/h_386,c_limit/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/93f9f44a-16db-4c4e-a214-de48f06d54fa/NIKE+COURT+VISION+LO.png'
}

export default function ProductCard({ product }) {
  const { add } = useCart()
  const [imageError, setImageError] = useState(false)

  const productName = product.name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

  const imageKey = Object.keys(images).find(key =>
    productName.includes(key)
  )

  const image = product.image || (imageKey ? images[imageKey] : null)

  return (
    <article className="product-card">
      <Link className="product-art" to={`/produtos/${product.id}`}>
        {image && !imageError ? (
          <img
            src={image}
            alt={product.name}
            className="product-image"
            onError={() => setImageError(true)}
          />
        ) : (
          <span>{product.emoji || '👟'}</span>
        )}
      </Link>

      <div className="product-info">
        <span className="category-label">
          {product.category}
        </span>

        <Link
          to={`/produtos/${product.id}`}
          className="product-name"
        >
          {product.name}
        </Link>

        <div className="product-bottom">
          <strong>
            {product.price.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL'
            })}
          </strong>

          <button
            className="btn btn-dark btn-sm"
            onClick={() => add(product)}
            disabled={product.stock < 1}
          >
            <i className="bi bi-plus-lg me-1" />
            Adicionar
          </button>
        </div>

        <small className="stock-text">
          {product.stock} em estoque
        </small>
      </div>
    </article>
  )
}
