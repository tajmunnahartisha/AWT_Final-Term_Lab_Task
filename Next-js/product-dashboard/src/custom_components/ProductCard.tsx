import Link from 'next/link'
import type { Product } from '@/types/product'
import styles from './ProductCard.module.css'

type ProductCardProps = {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <h3 className={styles.name}>{product.name}</h3>
      <span className={styles.category}>{product.category}</span>
      <p className={styles.description}>{product.description ?? 'No description'}</p>
      <div className={styles.row}>
        <span>${Number(product.price).toFixed(2)}</span>
        <span>Stock: {product.stock}</span>
      </div>
      <span className={`${styles.status} ${product.isActive ? styles.active : styles.inactiveText}`}>
        {product.isActive ? 'Active' : 'Inactive'}
      </span>
      <Link href={`/products/${product.id}`} className="link">View details</Link>
    </article>
  )
}