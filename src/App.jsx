import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import { ToastProvider } from './components/ui/Toast'
import Layout from './components/Layout'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import CheckoutSuccess from './pages/CheckoutSuccess'
import AdminLayout from './components/admin/AdminLayout'
import AdminLogin from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import Orders from './pages/admin/Orders'
import Products from './pages/admin/Products'
import Analytics from './pages/admin/Analytics'
import Settings from './pages/admin/Settings'

function Guard({children}){
  const t = useAuthStore(s => s.token)
  return t ? children : <Navigate to="/admin/login" replace/>
}

export default function App(){
  return(
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          <Route element={<Layout/>}>
            <Route path="/" element={<Shop/>}/>
            <Route path="/products/:slug" element={<ProductDetail/>}/>
            <Route path="/cart" element={<Cart/>}/>
            <Route path="/checkout" element={<Checkout/>}/>
            <Route path="/checkout/success" element={<CheckoutSuccess/>}/>
          </Route>
          <Route path="/admin/login" element={<AdminLogin/>}/>
          <Route path="/admin" element={<Guard><AdminLayout/></Guard>}>
            <Route index element={<Navigate to="/admin/dashboard" replace/>}/>
            <Route path="dashboard" element={<Dashboard/>}/>
            <Route path="orders" element={<Orders/>}/>
            <Route path="products" element={<Products/>}/>
            <Route path="analytics" element={<Analytics/>}/>
            <Route path="settings" element={<Settings/>}/>
          </Route>
          <Route path="*" element={<Navigate to="/" replace/>}/>
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  )
}