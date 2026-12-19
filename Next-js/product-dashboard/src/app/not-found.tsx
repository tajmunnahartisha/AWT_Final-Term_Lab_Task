import Link from 'next/link'

export default function NotFound() {
  return (
    <section>
      <h1 className="page-title">404 - Not Found</h1>
      <p>The page or product you are looking for does not exist.</p>
      <Link href="/products" className="link">Back to products</Link>
    </section>
  )
}