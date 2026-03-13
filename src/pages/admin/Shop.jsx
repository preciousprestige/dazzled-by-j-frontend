import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import api from '../lib/api'
const CATS = ['All','BUNDLES','FRONTALS','CLOSURES','WIGS']
export default function Shop() {
  const [params] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState(params.get('category')||'All')
  useEffect(() => {
    setLoading(true)
    const q = category !== 'All' ? '?category='+category : ''
    api.get('/products'+q).then(r => setProducts(r.data.products)).catch(console.error).finally(() => setLoading(false))
  }, [category])
  return (
    <div>
      <section style={{display:'grid',gridTemplateColumns:'1fr 1fr',minHeight:'calc(100vh - 64px)'}}>
        <div style={{display:'flex',flexDirection:'column',justifyContent:'center',padding:'80px 64px 80px 48px'}}>
          <div style={{fontSize:10,letterSpacing:3,textTransform:'uppercase',color:'#9E8258',marginBottom:20,display:'flex',alignItems:'center',gap:12}}>
            <span style={{display:'block',width:24,height:1,background:'#9E8258'}}/>New Collection 2025
          </div>
          <h1 style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:'clamp(40px,4.5vw,64px)',fontWeight:400,lineHeight:1.08,marginBottom:20,color:'#0F0D0B'}}>
            Hair that makes you <em style={{fontStyle:'italic'}}>unforgettable</em>
          </h1>
          <p style={{fontSize:14,color:'#837268',lineHeight:1.85,maxWidth:380,marginBottom:36,fontWeight:300}}>
            Premium 100% virgin hair extensions, wigs and bundles crafted for the woman who demands excellence.
          </p>
          <div style={{display:'flex',gap:12}}>
            <button onClick={()=>document.getElementById('products').scrollIntoView({behavior:'smooth'})} style={{padding:'12px 28px',background:'#0F0D0B',color:'white',border:'none',fontSize:11,letterSpacing:2,textTransform:'uppercase',cursor:'pointer'}}>Shop Collection</button>
          </div>
          <div style={{display:'flex',gap:40,marginTop:48,paddingTop:32,borderTop:'1px solid #DED6CC'}}>
            {[['2K+','Happy Clients'],['50+','Styles'],['100%','Virgin Hair']].map(([n,l])=>(
              <div key={l}>
                <div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:30,fontWeight:300,color:'#9E8258',lineHeight:1}}>{n}</div>
                <div style={{fontSize:9,letterSpacing:2,textTransform:'uppercase',color:'#837268',marginTop:4}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{background:'#E8E0D5',display:'flex',alignItems:'center',justifyContent:'center'}}>
          <svg style={{opacity:.15}} width="300" height="450" viewBox="0 0 300 450" fill="none">
            <ellipse cx="150" cy="90" rx="55" ry="68" fill="#9E8258"/>
            <path d="M75 210 Q80 158 105 133 Q130 114 150 110 Q170 114 195 133 Q220 158 225 210 L240 450 L60 450 Z" fill="#8A7058"/>
          </svg>
        </div>
      </section>
      <section id="products" style={{padding:'72px 48px'}}>
        <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',marginBottom:40}}>
          <h2 style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:34,fontWeight:400}}>Featured <em style={{fontStyle:'italic'}}>Styles</em></h2>
          <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
            {CATS.map(cat=>(
              <button key={cat} onClick={()=>setCategory(cat)} style={{padding:'6px 14px',fontSize:10,letterSpacing:'1.5px',textTransform:'uppercase',background:'none',cursor:'pointer',border:category===cat?'1px solid #9E8258':'1px solid #DED6CC',color:category===cat?'#9E8258':'#837268'}}>
                {cat==='All'?'All':cat.charAt(0)+cat.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>
        {loading ? (
          <div style={{display:'flex',justifyContent:'center',padding:80}}><div style={{width:24,height:24,border:'2px solid #DED6CC',borderTopColor:'#9E8258',borderRadius:'50%',animation:'spin .7s linear infinite'}}/></div>
        ) : (
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:28}}>
            {products.map((p,i) => <ProductCard key={p._id} product={p} index={i}/>)}
          </div>
        )}
      </section>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}