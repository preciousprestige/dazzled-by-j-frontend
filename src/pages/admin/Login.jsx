import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { useToast } from '../../components/ui/Toast'
export default function AdminLogin() {
  const navigate = useNavigate()
  const login = useAuthStore(s => s.login)
  const toast = useToast()
  const [email, setEmail] = useState('admin@dazzledbyjay.com')
  const [password, setPassword] = useState('admin123')
  const [loading, setLoading] = useState(false)
  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true)
    try { await login(email, password); navigate('/admin/dashboard') }
    catch(err) { toast(err.message, 'error') }
    finally { setLoading(false) }
  }
  return (
    <div style={{minHeight:'100vh',background:'linear-gradient(135deg,#FFF8E7 0%,#FDECC8 50%,#F5D48A 100%)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'Outfit,sans-serif'}}>
      <div style={{width:'100%',maxWidth:400,padding:'0 24px'}}>
        <div style={{textAlign:'center',marginBottom:36}}>
          <div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:28,color:'#1A1208',marginBottom:6}}>Dazzled <em style={{fontStyle:'italic',color:'#C49A3C'}}>by Jay</em></div>
          <div style={{fontSize:10,letterSpacing:'2.5px',textTransform:'uppercase',color:'#8B7355'}}>Admin Access</div>
        </div>
        <div style={{background:'white',borderRadius:2,boxShadow:'0 20px 60px rgba(196,154,60,.15)',padding:36}}>
          <h1 style={{fontSize:20,fontWeight:400,color:'#1A1208',marginBottom:24,fontFamily:'Cormorant Garamond,Georgia,serif'}}>Welcome back</h1>
          <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:16}}>
            {[['Email','email',email,setEmail],['Password','password',password,setPassword]].map(([label,type,val,setter])=>(
              <div key={label} style={{display:'flex',flexDirection:'column',gap:6}}>
                <label style={{fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:'#8B7355'}}>{label}</label>
                <input type={type} value={val} onChange={e=>setter(e.target.value)} required style={{padding:'11px 14px',background:'#FAFAF8',border:'1px solid #E8D5B0',color:'#1A1208',fontSize:13,outline:'none',borderRadius:2,transition:'border-color .18s'}} onFocus={e=>e.target.style.borderColor='#C49A3C'} onBlur={e=>e.target.style.borderColor='#E8D5B0'}/>
              </div>
            ))}
            <button type="submit" disabled={loading} style={{marginTop:8,padding:13,background:'linear-gradient(135deg,#C49A3C,#A07830)',color:'white',border:'none',fontSize:11,letterSpacing:2,textTransform:'uppercase',cursor:'pointer',borderRadius:2,fontFamily:'Outfit,sans-serif'}}>
              {loading?'Signing in...':'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}