import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { useToast } from '../components/ui/Toast'
import api from '../lib/api'
const GRADS = {'BUNDLES':'linear-gradient(155deg,#E8E0D4,#C8B090)','FRONTALS':'linear-gradient(155deg,#BFA07A,#0F0D0B 110%)','CLOSURES':'linear-gradient(155deg,#0F0D0B,#9E8258 130%)','WIGS':'linear-gradient(155deg,#EBE3D8,#B8906A)','ACCESSORIES':'linear-gradient(155deg,#9E8258,#221E1C)'}
export default function ProductDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const addItem = useCartStore(s => s.addItem)
  const toast = useToast()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [length, setLength] = useState(null)
  const [color, setColor] = useState(null)
  const [qty, setQty] = useState(1)
  useEffect(() => {
    api.get('/products/'+slug).then(r => { setProduct(r.data); setLength(r.data.lengths?.[0]||null); setColor(r.data.colors?.[0]||null) }).catch(() => navigate('/')).finally(() => setLoading(false))
  }, [slug])
  if (loading) return <div style={{display:'flex',justifyContent:'center',padding:80}}><div style={{width:24,height:24,border:'2px solid #DED6CC',borderTopColor:'#9E8258',borderRadius:'50%',animation:'spin .7s linear infinite'}}/><style>{"@keyframes spin{to{transform:rotate(360deg)}}"}</style></div>
  if (!product) return null
  return (
    <div>
      <div style={{padding:'14px 48px',borderBottom:'1px solid #DED6CC',fontSize:11,color:'#837268',display:'flex',gap:8}}>
        <span style={{cursor:'pointer'}} onClick={()=>navigate('/')}>Shop</span><span>›</span><span>{product.name}</span>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:64,padding:48}}>
        <div style={{aspectRatio:'1',background:GRADS[product.category]||GRADS.BUNDLES}}/>
        <div>
          <div style={{fontSize:10,letterSpacing:2,textTransform:'uppercase',color:'#9E8258',marginBottom:10}}>{product.category}</div>
          <h1 style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:40,fontWeight:400,lineHeight:1.1,marginBottom:16}}>{product.name}</h1>
          <div style={{display:'flex',alignItems:'baseline',gap:10,marginBottom:16}}>
            <span style={{fontSize:26,fontWeight:500,color:'#9E8258'}}>${product.price}</span>
            {product.comparePrice && <span style={{fontSize:16,color:'#837268',textDecoration:'line-through'}}>${product.comparePrice}</span>}
          </div>
          <p style={{fontSize:13,color:'#837268',lineHeight:1.9,marginBottom:24}}>{product.description}</p>
          <div style={{height:1,background:'#DED6CC',margin:'20px 0'}}/>
          {product.lengths?.length>0&&(
            <div style={{marginBottom:18}}>
              <div style={{fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:'#837268',marginBottom:10}}>Length — <span style={{color:'#9E8258'}}>{length}</span></div>
              <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                {product.lengths.map(l=><button key={l} onClick={()=>setLength(l)} style={{padding:'7px 13px',fontSize:12,cursor:'pointer',border:length===l?'1px solid #9E8258':'1px solid #DED6CC',color:length===l?'#9E8258':'#221E1C',background:'none'}}>{l}</button>)}
              </div>
            </div>
          )}
          {product.colors?.length>0&&(
            <div style={{marginBottom:20}}>
              <div style={{fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:'#837268',marginBottom:10}}>Color — <span style={{color:'#9E8258'}}>{color}</span></div>
              <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                {product.colors.map(c=><button key={c} onClick={()=>setColor(c)} style={{padding:'7px 13px',fontSize:12,cursor:'pointer',border:color===c?'1px solid #9E8258':'1px solid #DED6CC',color:color===c?'#9E8258':'#221E1C',background:'none'}}>{c}</button>)}
              </div>
            </div>
          )}
          <div style={{display:'flex',border:'1px solid #DED6CC',width:'fit-content',marginBottom:20}}>
            <button onClick={()=>setQty(q=>Math.max(1,q-1))} style={{width:40,height:40,background:'none',border:'none',cursor:'pointer',fontSize:18}}>-</button>
            <span style={{width:48,textAlign:'center',lineHeight:'40px'}}>{qty}</span>
            <button onClick={()=>setQty(q=>q+1)} style={{width:40,height:40,background:'none',border:'none',cursor:'pointer',fontSize:18}}>+</button>
          </div>
          <div style={{display:'flex',gap:12,marginBottom:24}}>
            <button onClick={()=>{addItem(product,{length,color,quantity:qty});toast(product.name+' added to cart')}} style={{flex:2,padding:'13px 28px',background:'#0F0D0B',color:'white',border:'none',fontSize:11,letterSpacing:2,textTransform:'uppercase',cursor:'pointer'}}>Add to Cart</button>
            <button onClick={()=>{addItem(product,{length,color,quantity:qty});navigate('/cart')}} style={{flex:1,padding:'13px 28px',background:'#9E8258',color:'white',border:'none',fontSize:11,letterSpacing:2,textTransform:'uppercase',cursor:'pointer'}}>Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  )
}