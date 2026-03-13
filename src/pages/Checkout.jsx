import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { useToast } from '../components/ui/Toast'
import api from '../lib/api'
export default function Checkout() {
  const navigate = useNavigate()
  const toast = useToast()
  const { items } = useCartStore()
  const [form, setForm] = useState({firstName:'',lastName:'',email:'',phone:'',street:'',city:'',state:'',zip:'',country:'United States'})
  const [shipping, setShipping] = useState('standard')
  const [loading, setLoading] = useState(false)
  const set = (k,v) => setForm(f=>({...f,[k]:v}))
  const subtotal = items.reduce((s,i)=>s+i.price*i.quantity,0)
  const sc = subtotal>=150?0:shipping==='express'?18:shipping==='overnight'?35:12
  const tax = subtotal*0.08
  const total = subtotal+sc+tax
  const handleCheckout = async () => {
    if (!form.firstName||!form.email||!form.street||!form.city) return toast('Please fill required fields','error')
    setLoading(true)
    try {
      const { data } = await api.post('/payments/checkout', {
        items:items.map(i=>({productId:i.productId,name:i.name,price:i.price,quantity:i.quantity,length:i.length,color:i.color})),
        customer:{name:form.firstName+' '+form.lastName,email:form.email,phone:form.phone},
        shippingAddress:{street:form.street,city:form.city,state:form.state,zip:form.zip,country:form.country},
        shippingMethod:shipping,
      })
      if (data.url) window.location.href = data.url
    } catch(err) { toast(err.message,'error') }
    finally { setLoading(false) }
  }
  if (!items.length) { navigate('/cart'); return null }
  const F = ({label,k,type='text',placeholder}) => (
    <div style={{display:'flex',flexDirection:'column',gap:5}}>
      <label style={{fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:'#837268'}}>{label}</label>
      <input type={type} value={form[k]} onChange={e=>set(k,e.target.value)} placeholder={placeholder} style={{padding:'10px 13px',border:'1px solid #DED6CC',fontSize:13,outline:'none',background:'white',color:'#221E1C'}}/>
    </div>
  )
  return (
    <div style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:56,padding:48,alignItems:'start'}}>
      <div>
        <h1 style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:28,fontWeight:400,marginBottom:28}}>Shipping Details</h1>
        <div style={{display:'flex',flexDirection:'column',gap:14,marginBottom:24}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}><F label="First Name *" k="firstName" placeholder="Alicia"/><F label="Last Name" k="lastName" placeholder="Morrow"/></div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}><F label="Email *" k="email" type="email" placeholder="hello@email.com"/><F label="Phone" k="phone" placeholder="+1 555 000 0000"/></div>
          <F label="Street Address *" k="street" placeholder="123 Main St"/>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}><F label="City *" k="city" placeholder="New York"/><F label="State" k="state" placeholder="NY"/></div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}><F label="ZIP" k="zip" placeholder="10001"/>
            <div style={{display:'flex',flexDirection:'column',gap:5}}>
              <label style={{fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:'#837268'}}>Country</label>
              <select value={form.country} onChange={e=>set('country',e.target.value)} style={{padding:'10px 13px',border:'1px solid #DED6CC',fontSize:13,outline:'none',background:'white'}}>
                {['United States','Canada','United Kingdom','Australia','Nigeria','Ghana'].map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div style={{marginBottom:28}}>
          <div style={{fontSize:10,letterSpacing:2,textTransform:'uppercase',color:'#837268',marginBottom:12}}>Shipping Method</div>
          {[{k:'standard',label:'Standard Shipping',sub:'5-7 business days',price:subtotal>=150?'Free':'$12.00'},{k:'express',label:'Express',sub:'2-3 days',price:'$18.00'},{k:'overnight',label:'Overnight',sub:'Next day',price:'$35.00'}].map(opt=>(
            <label key={opt.k} style={{display:'flex',alignItems:'center',gap:12,padding:'12px 14px',border:shipping===opt.k?'1px solid #9E8258':'1px solid #DED6CC',cursor:'pointer',marginBottom:8}}>
              <input type="radio" name="ship" value={opt.k} checked={shipping===opt.k} onChange={()=>setShipping(opt.k)} style={{accentColor:'#9E8258'}}/>
              <div style={{flex:1}}><div style={{fontSize:13}}>{opt.label}</div><div style={{fontSize:11,color:'#837268'}}>{opt.sub}</div></div>
              <span style={{fontWeight:500}}>{opt.price}</span>
            </label>
          ))}
        </div>
        <div style={{display:'flex',gap:12}}>
          <button onClick={()=>navigate('/cart')} style={{padding:'12px 24px',background:'none',border:'1px solid #DED6CC',fontSize:11,letterSpacing:2,textTransform:'uppercase',cursor:'pointer',color:'#221E1C'}}>Back</button>
          <button onClick={handleCheckout} disabled={loading} style={{flex:1,padding:'13px',background:'#0F0D0B',color:'white',border:'none',fontSize:11,letterSpacing:2,textTransform:'uppercase',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:10}}>
            {loading?'Processing...':'Continue to Payment'}
          </button>
        </div>
      </div>
      <div style={{background:'white',border:'1px solid #DED6CC',padding:24,position:'sticky',top:88}}>
        <div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:18,marginBottom:18}}>Order Summary</div>
        {items.map(item=>(
          <div key={item.key} style={{display:'flex',gap:12,marginBottom:12}}>
            <div style={{width:52,height:64,flexShrink:0,background:'linear-gradient(155deg,#E8E0D4,#C8B090)'}}/>
            <div style={{flex:1}}><div style={{fontSize:13}}>{item.name}</div><div style={{fontSize:10,color:'#837268'}}>Qty: {item.quantity}</div></div>
            <div style={{fontSize:13,fontWeight:500,color:'#9E8258'}}>${(item.price*item.quantity).toFixed(2)}</div>
          </div>
        ))}
        <div style={{height:1,background:'#DED6CC',margin:'14px 0'}}/>
        {[['Subtotal','$'+subtotal.toFixed(2)],['Shipping',sc===0?'Free':'$'+sc.toFixed(2)],['Tax','$'+tax.toFixed(2)]].map(([l,v])=>(
          <div key={l} style={{display:'flex',justifyContent:'space-between',fontSize:13,color:'#837268',marginBottom:8}}><span>{l}</span><span>{v}</span></div>
        ))}
        <div style={{display:'flex',justifyContent:'space-between',fontSize:16,fontWeight:500,borderTop:'1px solid #DED6CC',paddingTop:12,marginTop:8}}><span>Total</span><span>${total.toFixed(2)}</span></div>
      </div>
    </div>
  )
}