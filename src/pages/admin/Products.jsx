import { useState, useEffect } from 'react'
import api from '../../lib/api'
import { useToast } from '../../components/ui/Toast'
const GRADS=['linear-gradient(155deg,#FFF0D0,#D4A84B)','linear-gradient(155deg,#FFE8C0,#C49A3C)','linear-gradient(155deg,#F5D48A,#8B6520)','linear-gradient(155deg,#FDECC8,#A07830)','linear-gradient(155deg,#FFD080,#C49A3C)','linear-gradient(155deg,#F0C840,#8B6520)']
const EMPTY={name:'',description:'',category:'BUNDLES',price:'',comparePrice:'',lengths:'',colors:'',stock:'',featured:false,active:true,tags:''}
function Modal({open,onClose,product,onSaved}){
  const toast=useToast()
  const [form,setForm]=useState(EMPTY)
  const [saving,setSaving]=useState(false)
  useEffect(()=>{if(product){setForm({...product,lengths:product.lengths?.join(', ')||'',colors:product.colors?.join(', ')||'',tags:product.tags?.join(', ')||'',comparePrice:product.comparePrice||''})}else{setForm(EMPTY)}},[product,open])
  const set=(k,v)=>setForm(f=>({...f,[k]:v}))
  const save=async()=>{
    setSaving(true)
    try{
      const p={...form,price:parseFloat(form.price)||0,comparePrice:parseFloat(form.comparePrice)||null,stock:parseInt(form.stock)||0,lengths:form.lengths.split(',').map(s=>s.trim()).filter(Boolean),colors:form.colors.split(',').map(s=>s.trim()).filter(Boolean),tags:form.tags.split(',').map(s=>s.trim()).filter(Boolean)}
      if(product?._id){await api.put('/products/'+product._id,p);toast('Product updated')}else{await api.post('/products',p);toast('Product created')}
      onSaved();onClose()
    }catch(err){toast(err.message,'error')}finally{setSaving(false)}
  }
  if(!open)return null
  const inp=(label,k,type='text')=>(
    <div style={{display:'flex',flexDirection:'column',gap:5}}>
      <label style={{fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:'#8B7355'}}>{label}</label>
      <input type={type} value={form[k]} onChange={e=>set(k,e.target.value)} style={{padding:'9px 12px',background:'#FAFAF8',border:'1px solid #E8D5B0',color:'#1A1208',fontSize:12,outline:'none',borderRadius:2}}/>
    </div>
  )
  return(
    <div style={{position:'fixed',inset:0,background:'rgba(26,18,8,.5)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:9000}} onClick={onClose}>
      <div style={{background:'white',border:'1px solid #E8D5B0',width:'100%',maxWidth:520,maxHeight:'90vh',overflow:'auto',padding:32,borderRadius:2,boxShadow:'0 24px 80px rgba(196,154,60,.2)'}} onClick={e=>e.stopPropagation()}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:24}}>
          <h2 style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:22,fontWeight:400,color:'#1A1208'}}>{product?'Edit':'New'} Product</h2>
          <button onClick={onClose} style={{background:'none',border:'none',color:'#B8A080',fontSize:22,cursor:'pointer',lineHeight:1}}>×</button>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          {inp('Name *','name')}
          <div style={{display:'flex',flexDirection:'column',gap:5}}>
            <label style={{fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:'#8B7355'}}>Category</label>
            <select value={form.category} onChange={e=>set('category',e.target.value)} style={{padding:'9px 12px',background:'#FAFAF8',border:'1px solid #E8D5B0',color:'#1A1208',fontSize:12,outline:'none',borderRadius:2}}>
              {['BUNDLES','FRONTALS','CLOSURES','WIGS','ACCESSORIES'].map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
            {inp('Price ($) *','price','number')}
            {inp('Compare Price ($)','comparePrice','number')}
          </div>
          {inp('Stock','stock','number')}
          {inp('Lengths (comma separated)','lengths')}
          {inp('Colors (comma separated)','colors')}
          <div style={{display:'flex',flexDirection:'column',gap:5}}>
            <label style={{fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:'#8B7355'}}>Description</label>
            <textarea value={form.description} onChange={e=>set('description',e.target.value)} style={{padding:'9px 12px',background:'#FAFAF8',border:'1px solid #E8D5B0',color:'#1A1208',fontSize:12,outline:'none',resize:'vertical',minHeight:72,borderRadius:2}}/>
          </div>
          {inp('Tags (comma separated)','tags')}
          <div style={{display:'flex',gap:20}}>
            {[['featured','Featured'],['active','Active']].map(([k,l])=>(
              <label key={k} style={{display:'flex',alignItems:'center',gap:8,fontSize:13,color:'#6B5744',cursor:'pointer'}}>
                <input type="checkbox" checked={form[k]} onChange={e=>set(k,e.target.checked)} style={{accentColor:'#C49A3C',width:15,height:15}}/>{l}
              </label>
            ))}
          </div>
        </div>
        <div style={{display:'flex',gap:10,marginTop:24}}>
          <button onClick={onClose} style={{flex:1,padding:11,background:'none',border:'1px solid #E8D5B0',color:'#8B7355',fontSize:11,letterSpacing:1.5,textTransform:'uppercase',cursor:'pointer',borderRadius:2}}>Cancel</button>
          <button onClick={save} disabled={saving} style={{flex:2,padding:11,background:'linear-gradient(135deg,#C49A3C,#A07830)',color:'white',border:'none',fontSize:11,letterSpacing:1.5,textTransform:'uppercase',cursor:'pointer',borderRadius:2}}>{saving?'Saving...':product?'Save Changes':'Create Product'}</button>
        </div>
      </div>
    </div>
  )
}
export default function Products(){
  const toast=useToast()
  const [products,setProducts]=useState([])
  const [loading,setLoading]=useState(true)
  const [modal,setModal]=useState({open:false,product:null})
  const load=()=>{setLoading(true);api.get('/products/admin/all').then(r=>setProducts(r.data)).catch(console.error).finally(()=>setLoading(false))}
  useEffect(load,[])
  const del=async id=>{if(!confirm('Deactivate this product?'))return;try{await api.delete('/products/'+id);toast('Product deactivated');load()}catch(err){toast(err.message,'error')}}
  return(
    <div style={{display:'flex',flexDirection:'column',flex:1,overflow:'hidden'}}>
      <div style={{height:60,flexShrink:0,background:'white',borderBottom:'1px solid #F0E8D8',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 32px'}}>
        <div style={{fontSize:16,fontWeight:500,color:'#1A1208'}}>Products</div>
        <button onClick={()=>setModal({open:true,product:null})} style={{padding:'9px 20px',background:'linear-gradient(135deg,#C49A3C,#A07830)',color:'white',border:'none',fontSize:10,letterSpacing:1.5,textTransform:'uppercase',cursor:'pointer',borderRadius:2,fontFamily:'Outfit,sans-serif'}}>+ Add Product</button>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:'28px 32px',background:'#FAFAF8'}}>
        {loading?<div style={{padding:48,textAlign:'center',color:'#B8A080'}}>Loading...</div>:(
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:20}}>
            {products.map((p,i)=>(
              <div key={p._id} style={{background:'white',border:'1px solid #F0E8D8',borderRadius:2,overflow:'hidden',boxShadow:'0 2px 8px rgba(196,154,60,.06)'}}>
                <div style={{height:140,background:GRADS[i%GRADS.length],position:'relative'}}>
                  {!p.active&&<div style={{position:'absolute',top:10,right:10,background:'#C0504A',color:'white',fontSize:8,letterSpacing:1,textTransform:'uppercase',padding:'3px 8px',borderRadius:2}}>Inactive</div>}
                  {p.featured&&<div style={{position:'absolute',top:10,left:10,background:'#C49A3C',color:'white',fontSize:8,letterSpacing:1,textTransform:'uppercase',padding:'3px 8px',borderRadius:2}}>Featured</div>}
                </div>
                <div style={{padding:'14px 16px'}}>
                  <div style={{fontSize:14,fontWeight:500,color:'#1A1208',marginBottom:3}}>{p.name}</div>
                  <div style={{fontSize:10,color:'#B8A080',marginBottom:12,letterSpacing:1,textTransform:'uppercase'}}>{p.category}</div>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <span style={{fontSize:16,fontWeight:600,color:'#C49A3C'}}>${p.price}</span>
                    <span style={{fontSize:11,color:p.stock<=5?'#C0504A':'#8B7355'}}>{p.stock<=5?'⚠ Low: ':''}{p.stock} in stock</span>
                  </div>
                </div>
                <div style={{display:'flex',borderTop:'1px solid #F0E8D8'}}>
                  <button onClick={()=>setModal({open:true,product:p})} style={{flex:1,padding:'10px',background:'none',border:'none',borderRight:'1px solid #F0E8D8',color:'#8B7355',fontSize:11,letterSpacing:1.5,textTransform:'uppercase',cursor:'pointer',fontFamily:'Outfit,sans-serif'}}>Edit</button>
                  <button onClick={()=>del(p._id)} style={{flex:1,padding:'10px',background:'none',border:'none',color:'#C0504A',fontSize:11,letterSpacing:1.5,textTransform:'uppercase',cursor:'pointer',fontFamily:'Outfit,sans-serif'}}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Modal open={modal.open} product={modal.product} onClose={()=>setModal({open:false,product:null})} onSaved={load}/>
    </div>
  )
}