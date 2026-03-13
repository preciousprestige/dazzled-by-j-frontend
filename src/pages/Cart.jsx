import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
const GRADS=['linear-gradient(155deg,#E8E0D4,#C8B090)','linear-gradient(155deg,#BFA07A,#0F0D0B)','linear-gradient(155deg,#0F0D0B,#9E8258)','linear-gradient(155deg,#EBE3D8,#B8906A)']
export default function Cart() {
  const navigate = useNavigate()
  const { items, updateQty, removeItem } = useCartStore()
  const subtotal = items.reduce((s,i)=>s+i.price*i.quantity,0)
  const shipping = subtotal>=150?0:12
  const tax = subtotal*0.08
  const total = subtotal+shipping+tax
  if (!items.length) return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:'60vh',gap:16}}>
      <h3 style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:26,fontWeight:400}}>Your cart is empty</h3>
      <button onClick={()=>navigate('/')} style={{padding:'12px 28px',background:'#0F0D0B',color:'white',border:'none',fontSize:11,letterSpacing:2,textTransform:'uppercase',cursor:'pointer'}}>Continue Shopping</button>
    </div>
  )
  return (
    <div style={{display:'grid',gridTemplateColumns:'1fr 340px',gap:48,padding:48,alignItems:'start'}}>
      <div>
        <h1 style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:30,fontWeight:400,marginBottom:28}}>Your Cart</h1>
        {items.map((item,idx)=>(
          <div key={item.key} style={{display:'grid',gridTemplateColumns:'80px 1fr auto',gap:18,padding:'20px 0',borderBottom:'1px solid #DED6CC',alignItems:'center'}}>
            <div style={{width:80,height:96,background:GRADS[idx%GRADS.length],cursor:'pointer'}} onClick={()=>navigate('/products/'+item.slug)}/>
            <div>
              <div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:16,marginBottom:4}}>{item.name}</div>
              <div style={{fontSize:11,color:'#837268',marginBottom:10}}>{[item.length,item.color].filter(Boolean).join(' · ')}</div>
              <button onClick={()=>removeItem(item.key)} style={{background:'none',border:'none',fontSize:10,letterSpacing:1,textTransform:'uppercase',color:'#837268',cursor:'pointer',padding:0}}>Remove</button>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontSize:15,fontWeight:500,color:'#9E8258',marginBottom:8}}>${(item.price*item.quantity).toFixed(2)}</div>
              <div style={{display:'flex',border:'1px solid #DED6CC'}}>
                <button onClick={()=>updateQty(item.key,item.quantity-1)} style={{width:28,height:28,background:'none',border:'none',cursor:'pointer'}}>-</button>
                <span style={{width:32,textAlign:'center',lineHeight:'28px',fontSize:12}}>{item.quantity}</span>
                <button onClick={()=>updateQty(item.key,item.quantity+1)} style={{width:28,height:28,background:'none',border:'none',cursor:'pointer'}}>+</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{background:'#E8E0D5',padding:28,position:'sticky',top:88}}>
        <div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:20,marginBottom:20}}>Order Summary</div>
        {[['Subtotal','$'+subtotal.toFixed(2)],['Shipping',shipping===0?'Free':'$'+shipping.toFixed(2)],['Tax','$'+tax.toFixed(2)]].map(([l,v])=>(
          <div key={l} style={{display:'flex',justifyContent:'space-between',fontSize:13,color:'#837268',marginBottom:10}}><span>{l}</span><span>{v}</span></div>
        ))}
        <div style={{display:'flex',justifyContent:'space-between',fontSize:16,fontWeight:500,borderTop:'1px solid #CFC0AB',paddingTop:14,marginTop:10,marginBottom:18}}><span>Total</span><span>${total.toFixed(2)}</span></div>
        <button onClick={()=>navigate('/checkout')} style={{width:'100%',padding:'13px',background:'#0F0D0B',color:'white',border:'none',fontSize:11,letterSpacing:2,textTransform:'uppercase',cursor:'pointer',marginBottom:10}}>Checkout</button>
        <button onClick={()=>navigate('/')} style={{width:'100%',padding:'13px',background:'none',border:'1px solid #DED6CC',fontSize:11,letterSpacing:2,textTransform:'uppercase',cursor:'pointer',color:'#221E1C'}}>Continue Shopping</button>
      </div>
    </div>
  )
}