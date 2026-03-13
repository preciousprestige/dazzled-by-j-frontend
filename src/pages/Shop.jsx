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
    <div style={{background:'#fff'}}>
      <section style={{display:'grid',gridTemplateColumns:'1fr 1fr',minHeight:'calc(100vh - 64px)'}}>
        <div style={{display:'flex',flexDirection:'column',justifyContent:'center',padding:'80px 64px 80px 48px',background:'#fff'}}>
          <div style={{fontSize:10,letterSpacing:3,textTransform:'uppercase',color:'#C49A3C',marginBottom:20,display:'flex',alignItems:'center',gap:12}}>
            <span style={{display:'block',width:24,height:1,background:'#C49A3C'}}/>New Collection 2025
          </div>
          <h1 style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:'clamp(40px,4.5vw,64px)',fontWeight:400,lineHeight:1.08,marginBottom:20,color:'#1A1208'}}>
            Hair that makes you <em style={{fontStyle:'italic',color:'#C49A3C'}}>unforgettable</em>
          </h1>
          <p style={{fontSize:15,color:'#6B5744',lineHeight:1.85,maxWidth:380,marginBottom:36,fontWeight:300}}>
            Premium 100% virgin hair extensions, wigs and bundles crafted for the woman who demands excellence.
          </p>
          <div style={{display:'flex',gap:12}}>
            <button onClick={()=>document.getElementById('products').scrollIntoView({behavior:'smooth'})} style={{padding:'13px 32px',background:'#1A1208',color:'white',border:'none',fontSize:11,letterSpacing:2,textTransform:'uppercase',cursor:'pointer',fontFamily:'Outfit,sans-serif'}}>Shop Collection</button>
            <button style={{padding:'13px 32px',background:'none',border:'1px solid #E8D5B0',fontSize:11,letterSpacing:2,textTransform:'uppercase',cursor:'pointer',color:'#1A1208',fontFamily:'Outfit,sans-serif'}}>View Lookbook</button>
          </div>
          <div style={{display:'flex',gap:40,marginTop:48,paddingTop:32,borderTop:'1px solid #E8D5B0'}}>
            {[['2K+','Happy Clients'],['50+','Styles'],['100%','Virgin Hair']].map(([n,l])=>(
              <div key={l}>
                <div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:32,fontWeight:300,color:'#C49A3C',lineHeight:1}}>{n}</div>
                <div style={{fontSize:9,letterSpacing:2,textTransform:'uppercase',color:'#8B7355',marginTop:6}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{background:'linear-gradient(135deg,#FFF8E7 0%,#FDECC8 50%,#F5D48A 100%)',display:'flex',alignItems:'center',justifyContent:'center',position:'relative',overflow:'hidden'}}>
          <div style={{position:'absolute',top:40,right:40,width:120,height:120,borderRadius:'50%',background:'rgba(196,154,60,.15)'}}/>
          <div style={{position:'absolute',bottom:60,left:40,width:80,height:80,borderRadius:'50%',background:'rgba(196,154,60,.1)'}}/>
          <svg style={{opacity:.25,position:'relative',zIndex:1}} width="300" height="450" viewBox="0 0 300 450" fill="none">
            <ellipse cx="150" cy="90" rx="55" ry="68" fill="#C49A3C"/>
            <path d="M75 210 Q80 158 105 133 Q130 114 150 110 Q170 114 195 133 Q220 158 225 210 L240 450 L60 450 Z" fill="#A07830"/>
          </svg>
        </div>
      </section>

      <div style={{background:'linear-gradient(90deg,#1A1208,#3D2B10)',padding:'13px 0',overflow:'hidden'}}>
        <div style={{display:'flex',width:'max-content',animation:'scroll 22s linear infinite'}}>
          {Array(2).fill(['100% Virgin Hair','Free Shipping over $150','Brazilian · Peruvian · Indian','Lace Frontals & Closures','Dazzled by Jay']).flat().map((t,i)=>(
            <span key={i} style={{display:'inline-flex',alignItems:'center',gap:16,padding:'0 28px',fontSize:10,letterSpacing:'2.5px',textTransform:'uppercase',color:'rgba(255,255,255,.7)',whiteSpace:'nowrap'}}>
              {t}<span style={{width:3,height:3,background:'#C49A3C',borderRadius:'50%'}}/>
            </span>
          ))}
        </div>
      </div>

      <section id="products" style={{padding:'72px 48px',background:'#FFFDF8'}}>
        <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',marginBottom:40}}>
          <div>
            <div style={{fontSize:10,letterSpacing:'2.5px',textTransform:'uppercase',color:'#C49A3C',marginBottom:8}}>Our Collection</div>
            <h2 style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:36,fontWeight:400,color:'#1A1208'}}>Featured <em style={{fontStyle:'italic'}}>Styles</em></h2>
          </div>
          <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
            {CATS.map(cat=>(
              <button key={cat} onClick={()=>setCategory(cat)} style={{padding:'7px 16px',fontSize:10,letterSpacing:'1.5px',textTransform:'uppercase',background:category===cat?'#1A1208':'white',cursor:'pointer',fontFamily:'Outfit,sans-serif',border:category===cat?'1px solid #1A1208':'1px solid #E8D5B0',color:category===cat?'white':'#8B7355',transition:'all .18s'}}>
                {cat==='All'?'All':cat.charAt(0)+cat.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>
        {loading ? (
          <div style={{display:'flex',justifyContent:'center',padding:80}}>
            <div style={{width:28,height:28,border:'2px solid #E8D5B0',borderTopColor:'#C49A3C',borderRadius:'50%',animation:'spin .7s linear infinite'}}/>
          </div>
        ) : products.length === 0 ? (
          <div style={{textAlign:'center',padding:80,color:'#8B7355'}}>No products found</div>
        ) : (
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:32}}>
            {products.map((p,i) => <ProductCard key={p._id} product={p} index={i}/>)}
          </div>
        )}
      </section>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>
    </div>
  )
}