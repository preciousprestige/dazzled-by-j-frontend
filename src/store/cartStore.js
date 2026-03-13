import { create } from 'zustand'
import { persist } from 'zustand/middleware'
export const useCartStore = create(persist((set, get) => ({
  items: [],
  addItem: (product, options = {}) => {
    const { length, color, quantity = 1 } = options
    const key = product.id + '-' + (length||'') + '-' + (color||'')
    const items = get().items
    const existing = items.find(i => i.key === key)
    if (existing) {
      set({ items: items.map(i => i.key === key ? { ...i, quantity: i.quantity + quantity } : i) })
    } else {
      set({ items: [...items, { key, productId: product._id || product.id, name: product.name, price: product.price, length: length||null, color: color||null, quantity, slug: product.slug }] })
    }
  },
  updateQty: (key, quantity) => {
    if (quantity < 1) return get().removeItem(key)
    set({ items: get().items.map(i => i.key === key ? { ...i, quantity } : i) })
  },
  removeItem: key => set({ items: get().items.filter(i => i.key !== key) }),
  clearCart: () => set({ items: [] }),
}), { name: 'dbj-cart' }))