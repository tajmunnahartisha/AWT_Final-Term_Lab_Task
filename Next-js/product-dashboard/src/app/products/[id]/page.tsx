import Link from 'next/link'
import { notFound } from 'next/navigation'
import { products } from '@/data/products'

type ProductDetailsPageProps = {
  params: Promise<{ id: string }>
}

export default async function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  const { id } = await params
  const product = products.find((p) => String(p.id) === id)

  if (!product) notFound()

  return (
    <section>
      <Link href="/products" className="link">← Back to products</Link>
      <h1 className="page-title">{product.name}</h1>
      <dl className="details">
        <dt>ID</dt><dd>{product.id}</dd>
        <dt>Description</dt><dd>{product.description ?? 'No description'}</dd>
        <dt>Price</dt><dd>${Number(product.price).toFixed(2)}</dd>
        <dt>Stock</dt><dd>{product.stock}</dd>
        <dt>Category</dt><dd>{product.category}</dd>
        <dt>Status</dt><dd>{product.isActive ? 'Active' : 'Inactive'}</dd>
        <dt>Created at</dt><dd>{product.createdAt}</dd>
        <dt>Updated at</dt><dd>{product.updatedAt}</dd>
      </dl>
    </section>
  )
}