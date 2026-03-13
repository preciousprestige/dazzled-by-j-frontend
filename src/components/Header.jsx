import { useNavigate, Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
export default function Header() {
  const navigate = useNavigate()
  const count = useCartStore(s => s.items.reduce((a,i) => a+i.quantity, 0))
  return (
    <header style={{position:'sticky',top:0,zIndex:100,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 48px',height:64,background:'#FDFBF8',borderBottom:'1px solid #DED6CC'}}>
      <Link to="/" style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:20,color:'#0F0D0B',textDecoration:'none'}}>
        Dazzled <em style={{fontStyle:'italic',color:'#9E8258'}}>by J</em>
      </Link>
      <nav style={{display:'flex',gap:32}}>
        {[['/',  'Shop'],['/?category=BUNDLES','Bundles'],['/?category=WIGS','Wigs'],['/?category=FRONTALS','Frontals']].map(([href,label]) => (
          <Link key={label} to={href} style={{fontSize:11,letterSpacing:2,textTransform:'uppercase',color:'#837268',textDecoration:'none'}}>{label}</Link>
        ))}
      </nav>
      <button onClick={() => navigate('/cart')} style={{background:'none',border:'none',cursor:'pointer',position:'relative',display:'flex',alignItems:'center',color:'#221E1C'}}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        {count > 0 && <span style={{position:'absolute',top:-6,right:-7,background:'#9E8258',color:'white',fontSize:9,width:16,height:16,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center'}}>{count}</span>}
      </button>
    </header>
  )
}