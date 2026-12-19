import { products } from '@/data/products'

export default function HomePage() {
  const total = products.length
  const active = products.filter((p) => p.isActive).length
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0)

  return (
    <section>
      <h1 className="page-title">Product Inventory Dashboard</h1>
      <p>Manage your products, stock and categories in one place.</p>
      <div className="stats">
        <div className="stat"><strong>{total}</strong>Total products</div>
        <div className="stat"><strong>{active}</strong>Active products</div>
        <div className="stat"><strong>{totalStock}</strong>Total stock</div>
      </div>
    </section>
  )
}