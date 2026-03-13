export default function Footer() {
  return (
    <footer style={{background:'#0F0D0B',color:'rgba(255,255,255,.4)',padding:'48px 48px 24px'}}>
      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr',gap:48,marginBottom:32}}>
        <div>
          <div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:18,color:'white',marginBottom:10}}>
            Dazzled <em style={{fontStyle:'italic',color:'#9E8258'}}>by J</em>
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
        © 2026 Dazzled by Jay. All rights reserved.
      </div>
    </footer>
  )
}