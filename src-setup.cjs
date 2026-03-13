const fs = require('fs');
const path = require('path');
const mk = p => fs.mkdirSync(p, {recursive:true});
const write = (p, c) => { mk(path.dirname(p)); fs.writeFileSync(p, c); console.log('✓', p); };

write('src/main.jsx', `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
)`);

write('src/lib/api.js', `import axios from 'axios'
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 15000 })
api.interceptors.response.use(res => res, err => {
  const message = err.response?.data?.error || err.message || 'Something went wrong'
  return Promise.reject(new Error(message))
})
export default api`);

write('src/store/cartStore.js', `import { create } from 'zustand'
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
}), { name: 'dbj-cart' }))`);

write('src/store/authStore.js', `import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../lib/api'
export const useAuthStore = create(persist((set, get) => ({
  token: null,
  admin: null,
  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    api.defaults.headers.common['Authorization'] = 'Bearer ' + data.token
    set({ token: data.token, admin: data.admin })
    return data
  },
  logout: () => {
    delete api.defaults.headers.common['Authorization']
    set({ token: null, admin: null })
  },
  init: () => {
    const token = get().token
    if (token) api.defaults.headers.common['Authorization'] = 'Bearer ' + token
  }
}), { name: 'dbj-auth' }))`);

write('src/components/ui/Toast.jsx', `import { createContext, useContext, useState, useCallback } from 'react'
const Ctx = createContext(null)
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const add = useCallback((msg, type = 'success') => {
    const id = Date.now()
    setToasts(p => [...p, { id, msg, type }])
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3200)
  }, [])
  return (
    <Ctx.Provider value={add}>
      {children}
      <div style={{position:'fixed',bottom:28,right:28,zIndex:9999,display:'flex',flexDirection:'column',gap:8}}>
        {toasts.map(t => (
          <div key={t.id} style={{display:'flex',alignItems:'center',gap:10,background:'#0F0D0B',color:'white',padding:'13px 20px',fontSize:12,boxShadow:'0 12px 48px rgba(0,0,0,.3)',animation:'fadeIn .3s ease',minWidth:220}}>
            <div style={{width:6,height:6,borderRadius:'50%',background:t.type==='error'?'#B07878':'#9E8258',flexShrink:0}}/>
            {t.msg}
          </div>
        ))}
      </div>
      <style>{\`@keyframes fadeIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}\`}</style>
    </Ctx.Provider>
  )
}
export const useToast = () => useContext(Ctx)`);

write('src/components/Layout.jsx', `import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
export default function Layout() {
  return (
    <div style={{display:'flex',flexDirection:'column',minHeight:'100vh'}}>
      <Header />
      <main style={{flex:1}}><Outlet /></main>
      <Footer />
    </div>
  )
}`);

write('src/components/Header.jsx', `import { useNavigate, Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
export default function Header() {
  const navigate = useNavigate()
  const count = useCartStore(s => s.items.reduce((a,i) => a+i.quantity, 0))
  return (
    <header style={{position:'sticky',top:0,zIndex:100,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 48px',height:64,background:'#FDFBF8',borderBottom:'1px solid #DED6CC'}}>
      <Link to="/" style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:20,color:'#0F0D0B',textDecoration:'none'}}>
        Dazzled <em style={{fontStyle:'italic',color:'#9E8258'}}>by Jay</em>
      </Link>
      <nav style={{display:'flex',gap:32}}>
        {[['/',  'Shop'],['/?category=BUNDLES','Bundles'],['/?category=WIGS','Wigs'],['/?category=FRONTALS','Frontals']].map(([href,label]) => (
          <Link key={label} to={href} style={{fontSize:11,letterSpacing:2,textTransform:'uppercase',color:'#837268',textDecoration:'none'}}>{label}</Link>
        ))}
      </nav>
      <button onClick={() => navigate('/cart')} style={{background:'none',border:'none',cursor:'pointer',position:'relative',display:'flex',alignItems:'center',color:'#221E1C'}}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        {count > 0 && <span style={{position:'absolute',top:-6,right:-7,background:'#9E8258',color:'white',fontSize:9,width:16,height:16,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center'}}>{count}</span>}
      </button>
    </header>
  )
}`);

write('src/components/Footer.jsx', `export default function Footer() {
  return (
    <footer style={{background:'#0F0D0B',color:'rgba(255,255,255,.4)',padding:'48px 48px 24px'}}>
      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr',gap:48,marginBottom:32}}>
        <div>
          <div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:18,color:'white',marginBottom:10}}>
            Dazzled <em style={{fontStyle:'italic',color:'#9E8258'}}>by Jay</em>
          </div>
          <p style={{fontSize:12,lineHeight:1.9,fontWeight:300}}>Premium 100% virgin hair extensions and wigs.</p>
        </div>
        {[{title:'Shop',links:['Bundles','Frontals','Closures','Wigs']},{title:'Help',links:['Shipping','Returns','FAQs','Contact']}].map(col => (
          <div key={col.title}>
            <h4 style={{fontSize:9,letterSpacing:'2.5px',textTransform:'uppercase',color:'#BFA07A',marginBottom:14,fontWeight:500}}>{col.title}</h4>
            <ul style={{listStyle:'none',display:'flex',flexDirection:'column',gap:8}}>
              {col.links.map(l => <li key={l} style={{fontSize:12}}>{l}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div style={{borderTop:'1px solid rgba(255,255,255,.07)',paddingTop:20,fontSize:11}}>
        © 2025 Dazzled by Jay. All rights reserved.
      </div>
    </footer>
  )
}`);

write('src/components/ProductCard.jsx', `import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { useToast } from './ui/Toast'
const GRADS = ['linear-gradient(155deg,#E8E0D4,#C8B090)','linear-gradient(155deg,#BFA07A,#0F0D0B 110%)','linear-gradient(155deg,#0F0D0B,#9E8258 130%)','linear-gradient(155deg,#EBE3D8,#B8906A)','linear-gradient(155deg,#B8906A,#E2D8CC)','linear-gradient(155deg,#221E1C,#9E8258 115%)']
export default function ProductCard({ product, index = 0 }) {
  const navigate = useNavigate()
  const addItem = useCartStore(s => s.addItem)
  const toast = useToast()
  const discount = product.comparePrice ? Math.round((product.comparePrice - product.price) / product.comparePrice * 100) : null
  return (
    <div style={{cursor:'pointer'}} onClick={() => navigate('/products/'+product.slug)}>
      <div style={{aspectRatio:'3/4',overflow:'hidden',position:'relative',background:'#E8E0D5',marginBottom:14}}>
        <div style={{width:'100%',height:'100%',background:GRADS[index%GRADS.length]}}/>
        <div style={{position:'absolute',top:12,left:12,display:'flex',flexDirection:'column',gap:4}}>
          {product.tags?.includes('bestseller') && <span style={{background:'#9E8258',color:'white',fontSize:8,letterSpacing:1.5,textTransform:'uppercase',padding:'3px 9px'}}>Best Seller</span>}
          {discount && <span style={{background:'#0F0D0B',color:'white',fontSize:8,letterSpacing:1.5,textTransform:'uppercase',padding:'3px 9px'}}>-{discount}%</span>}
        </div>
        <div style={{position:'absolute',bottom:0,left:0,right:0,background:'rgba(15,13,11,.88)',display:'flex',gap:8,padding:10,opacity:0,transition:'opacity .3s'}}
          onMouseEnter={e=>e.currentTarget.style.opacity=1} onMouseLeave={e=>e.currentTarget.style.opacity=0}>
          <button style={{flex:1,background:'#9E8258',color:'white',border:'none',padding:'9px',fontFamily:'Outfit,sans-serif',fontSize:10,letterSpacing:1.5,textTransform:'uppercase',cursor:'pointer'}}
            onClick={e=>{e.stopPropagation();addItem(product);toast(product.name+' added to cart')}}>Add to Cart</button>
        </div>
      </div>
      <h3 style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:17,fontWeight:400,marginBottom:4,color:'#0F0D0B'}}>{product.name}</h3>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <span style={{fontSize:11,color:'#837268'}}>{product.category?.charAt(0)+product.category?.slice(1).toLowerCase()}</span>
        <div style={{display:'flex',gap:6,alignItems:'center'}}>
          <span style={{fontSize:14,fontWeight:500,color:'#9E8258'}}>\${product.price}</span>
          {product.comparePrice && <span style={{fontSize:12,color:'#837268',textDecoration:'line-through'}}>\${product.comparePrice}</span>}
        </div>
      </div>
    </div>
  )
}`);

write('src/components/admin/AdminLayout.jsx', `import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
const NAV = [
  {to:'/admin/dashboard',label:'Dashboard'},
  {to:'/admin/orders',label:'Orders'},
  {to:'/admin/products',label:'Products'},
  {to:'/admin/analytics',label:'Analytics'},
  {to:'/admin/settings',label:'Settings'},
]
export default function AdminLayout() {
  const navigate = useNavigate()
  const { admin, logout } = useAuthStore()
  return (
    <div style={{display:'flex',height:'100vh',overflow:'hidden',background:'#0C0B0A',fontFamily:'Outfit,sans-serif',color:'rgba(248,244,238,.88)'}}>
      <aside style={{width:210,flexShrink:0,background:'#161412',borderRight:'1px solid rgba(255,255,255,.06)',display:'flex',flexDirection:'column'}}>
        <div style={{padding:'24px 20px',borderBottom:'1px solid rgba(255,255,255,.06)'}}>
          <div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:17}}>Dazzled <em style={{fontStyle:'italic',color:'#9E8258'}}>by Jay</em></div>
          <div style={{fontSize:8,letterSpacing:2,textTransform:'uppercase',color:'rgba(248,244,238,.36)',marginTop:2}}>Admin Panel</div>
        </div>
        <nav style={{padding:'16px 10px',flex:1}}>
          {NAV.map(item => (
            <NavLink key={item.to} to={item.to} style={({isActive}) => ({display:'flex',alignItems:'center',gap:10,padding:'9px 12px',borderRadius:4,marginBottom:1,textDecoration:'none',color:isActive?'#9E8258':'rgba(248,244,238,.36)',background:isActive?'#272220':'none',fontSize:12.5,transition:'all .18s'})}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div style={{padding:'12px 10px',borderTop:'1px solid rgba(255,255,255,.06)'}}>
          <div style={{display:'flex',alignItems:'center',gap:10,padding:'8px 12px',cursor:'pointer',borderRadius:4}} onClick={() => {logout();navigate('/admin/login')}}>
            <div style={{width:28,height:28,borderRadius:'50%',background:'linear-gradient(135deg,#9E8258,#6A4828)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,color:'white'}}>
              {admin?.name?.slice(0,2).toUpperCase()||'AD'}
            </div>
            <div>
              <div style={{fontSize:11,fontWeight:500}}>{admin?.name||'Admin'}</div>
              <div style={{fontSize:9,letterSpacing:1,textTransform:'uppercase',color:'#9E8258'}}>Logout</div>
            </div>
          </div>
        </div>
      </aside>
      <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}><Outlet /></div>
    </div>
  )
}`);

console.log('\n✅ Core files written! Writing pages next...');
