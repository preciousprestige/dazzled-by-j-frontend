import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import api from '../lib/api'
export default function CheckoutSuccess() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const clearCart = useCartStore(s => s.clearCart)
  const [order, setOrder] = useState(null)
  useEffect(() => {
    const id = params.get('session_id')
    if (!id) { navigate('/'); return }
    clearCart()
    api.get('/payments/session/'+id).then(r => setOrder(r.data.order)).catch(console.error)
  }, [])
  return (
    <div style={{minHeight:'80vh',display:'flex',alignItems:'center',justifyContent:'center',padding:48}}>
      <div style={{maxWidth:460,width:'100%',textAlign:'center'}}>
        <div style={{width:68,height:68,background:'#EBE3D8',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 20px'}}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9E8258" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h1 style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:36,fontWeight:400,marginBottom:10}}>Order Confirmed</h1>
        <p style={{fontSize:14,color:'#837268',lineHeight:1.8,marginBottom:28}}>Thank you! Your order has been placed and is being prepared with care.</p>
        {order&&(
          <div style={{background:'#E8E0D5',padding:20,marginBottom:28,textAlign:'left',display:'flex',justifyContent:'space-between'}}>
            <div><div style={{fontSize:9,letterSpacing:2,textTransform:'uppercase',color:'#9E8258',marginBottom:3}}>Order</div><div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:17}}>{order.orderNumber}</div></div>
            <div style={{textAlign:'right'}}><div style={{fontSize:9,letterSpacing:2,textTransform:'uppercase',color:'#9E8258',marginBottom:3}}>Total</div><div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:17}}>${order.total?.toFixed(2)}</div></div>
          </div>
        )}
        <button onClick={()=>navigate('/')} style={{padding:'12px 32px',background:'#0F0D0B',color:'white',border:'none',fontSize:11,letterSpacing:2,textTransform:'uppercase',cursor:'pointer'}}>Continue Shopping</button>
      </div>
    </div>
  )
}