import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
const NAV = [
  {to:'/admin/dashboard',label:'Dashboard',icon:'▦'},
  {to:'/admin/orders',label:'Orders',icon:'◈'},
  {to:'/admin/products',label:'Products',icon:'⊞'},
  {to:'/admin/analytics',label:'Analytics',icon:'◎'},
  {to:'/admin/settings',label:'Settings',icon:'⊙'},
]
export default function AdminLayout() {
  const navigate = useNavigate()
  const { admin, logout } = useAuthStore()
  return (
    <div style={{display:'flex',height:'100vh',overflow:'hidden',background:'#FAFAF8',fontFamily:'Outfit,sans-serif',color:'#2C1810'}}>
      <aside style={{width:220,flexShrink:0,background:'#fff',borderRight:'1px solid #F0E8D8',display:'flex',flexDirection:'column',boxShadow:'2px 0 12px rgba(196,154,60,.06)'}}>
        <div style={{padding:'24px 20px',borderBottom:'1px solid #F0E8D8'}}>
          <div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:18,color:'#1A1208'}}>Dazzled <em style={{fontStyle:'italic',color:'#C49A3C'}}>by Jay</em></div>
          <div style={{fontSize:8,letterSpacing:2.5,textTransform:'uppercase',color:'#B8A080',marginTop:3}}>Admin Panel</div>
        </div>
        <nav style={{padding:'16px 12px',flex:1}}>
          {NAV.map(item => (
            <NavLink key={item.to} to={item.to} style={({isActive}) => ({display:'flex',alignItems:'center',gap:10,padding:'9px 12px',borderRadius:6,marginBottom:2,textDecoration:'none',color:isActive?'#C49A3C':'#8B7355',background:isActive?'#FFF8E7':'none',fontSize:13,fontWeight:isActive?500:400,transition:'all .18s'})}>
              <span style={{fontSize:14}}>{item.icon}</span>{item.label}
            </NavLink>
          ))}
        </nav>
        <div style={{padding:'12px',borderTop:'1px solid #F0E8D8'}}>
          <div style={{display:'flex',alignItems:'center',gap:10,padding:'10px 12px',cursor:'pointer',borderRadius:6,background:'#FAFAF8'}} onClick={() => {logout();navigate('/admin/login')}}>
            <div style={{width:32,height:32,borderRadius:'50%',background:'linear-gradient(135deg,#C49A3C,#8B6520)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:11,color:'white',fontWeight:600}}>
              {admin?.name?.slice(0,2).toUpperCase()||'AD'}
            </div>
            <div>
              <div style={{fontSize:12,fontWeight:500,color:'#1A1208'}}>{admin?.name||'Admin'}</div>
              <div style={{fontSize:10,letterSpacing:1,textTransform:'uppercase',color:'#C49A3C'}}>Logout</div>
            </div>
          </div>
        </div>
      </aside>
      <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
        <Outlet/>
      </div>
    </div>
  )
}