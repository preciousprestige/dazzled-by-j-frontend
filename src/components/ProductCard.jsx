import { useNavigate } from 'react-router-dom'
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
          <span style={{fontSize:14,fontWeight:500,color:'#9E8258'}}>${product.price}</span>
          {product.comparePrice && <span style={{fontSize:12,color:'#837268',textDecoration:'line-through'}}>${product.comparePrice}</span>}
        </div>
      </div>
    </div>
  )
}