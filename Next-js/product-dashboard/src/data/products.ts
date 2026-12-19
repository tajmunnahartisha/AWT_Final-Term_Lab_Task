import type { Product } from '@/types/product'

export const products: Product[] = [
  { id: 1, name: 'Gaming Laptop', description: '16GB RAM, 1TB SSD', price: 1299.99, stock: 25, category: 'Electronics', isActive: true, createdAt: '2026-12-01T09:00:00.000Z', updatedAt: '2026-12-01T09:00:00.000Z' },
  { id: 2, name: 'Smartphone X', description: 'Dual camera, 128GB', price: 799.5, stock: 40, category: 'Electronics', isActive: false, createdAt: '2026-12-02T09:00:00.000Z', updatedAt: '2026-12-02T09:00:00.000Z' },
  { id: 3, name: 'Office Chair', description: 'Ergonomic mesh chair', price: 149.0, stock: 15, category: 'Furniture', isActive: true, createdAt: '2026-12-03T09:00:00.000Z', updatedAt: '2026-12-03T09:00:00.000Z' },
  { id: 4, name: 'Standing Desk', description: null, price: 399.99, stock: 6, category: 'Furniture', isActive: true, createdAt: '2026-12-04T09:00:00.000Z', updatedAt: '2026-12-04T09:00:00.000Z' },
  { id: 5, name: 'Notebook Pack', description: 'Pack of 5 ruled notebooks', price: 12.5, stock: 120, category: 'Stationery', isActive: true, createdAt: '2026-12-05T09:00:00.000Z', updatedAt: '2026-12-05T09:00:00.000Z' },
  { id: 6, name: 'Ballpoint Pens', description: 'Box of 20 blue pens', price: 6.99, stock: 8, category: 'Stationery', isActive: true, createdAt: '2026-12-06T09:00:00.000Z', updatedAt: '2026-12-06T09:00:00.000Z' },
]