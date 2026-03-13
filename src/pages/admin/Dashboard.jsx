import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import api from '../../lib/api'
function Stat({label,value,change,color}){
  const up=parseFloat(change)>=0
  return(
    <div style={{background:'white',border:'1px solid #F0E8D8',padding:24,borderRadius:2,boxShadow:'0 2px 8px rgba(196,154,60,.06)'}}>
      <div style={{fontSize:9,letterSpacing:2,textTransform:'uppercase',color:'#B8A080',marginBottom:12}}>{label}</div>
      <div style={{fontFamily:'Cormorant Garamond,Georgia,serif',fontSize:32,fontWeight:300,color:'#1A1208',marginBottom:6,lineHeight:1}}>{value}</div>
      <div style={{fontSize:11,color:up?'#4A8C5C':'#C0504A',display:'flex',alignItems:'center',gap:4}}>{up?'↑':'↓'} {Math.abs(change)}% vs last month</div>
    </div>
  )
}
export default function Dashboard(){
  const navigate=useNavigate()
  const [overview,setOverview]=useState(null)
  const [chart,setChart]=useState([])
  const [orders,setOrders]=useState([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{
    Promise.all([api.get('/analytics/overview'),api.get('/analytics/revenue-chart'),api.get('/orders?limit=5')])
      .then(([ov,ch,ord])=>{setOverview(ov.data);setChart(ch.data);setOrders(ord.data.orders)})
      .catch(console.error).finally(()=>setLoading(false))
  },[])
  const SC={FULFILLED:'#4A8C5C',PROCESSING:'#C49A3C',PENDING:'#D4803A',CANCELLED:'#C0504A',SHIPPED:'#3A7CB8',DELIVERED:'#4A8C5C'}
  if(loading) return <div style={{flex:1,display:'flex',justifyContent:'center',alignItems:'center'}}><div style={{width:28,height:28,border:'2px solid #E8D5B0',borderTopColor:'#C49A3C',borderRadius:'50%',animation:'spin .7s linear infinite'}}/><style>{"@keyframes spin{to{transform:rotate(360deg)}}"}</style></div>
  return(
    <div style={{display:'flex',flexDirection:'column',flex:1,overflow:'hidden'}}>
      <div style={{height:60,flexShrink:0,background:'white',borderBottom:'1px solid #F0E8D8',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 32px'}}>
        <div>
          <div style={{fontSize:16,fontWeight:500,color:'#1A1208'}}>Dashboard</div>
          <div style={{fontSize:10,color:'#B8A080'}}>Good morning, {overview ? 'here is your store overview' : ''}</div>
        </div>
        <div style={{fontSize:11,color:'#8B7355'}}>{new Date().toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:'28px 32px',background:'#FAFAF8'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:16,marginBottom:24}}>
          <Stat label="Revenue This Month" value={'$'+(overview?.revenue.value||0).toLocaleString()} change={overview?.revenue.change||0}/>
          <Stat label="Total Orders" value={overview?.orders.value||0} change={overview?.orders.change||0}/>
          <Stat label="Customers" value={overview?.customers.value||0} change={0}/>
          <Stat label="Active Products" value={overview?.products.value||0} change={0}/>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:20,marginBottom:24}}>
          <div style={{background:'white',border:'1px solid #F0E8D8',padding:24,borderRadius:2,boxShadow:'0 2px 8px rgba(196,154,60,.06)'}}>
            <div style={{fontSize:13,fontWeight:500,color:'#1A1208',marginBottom:4}}>Revenue Overview</div>
            <div style={{fontSize:11,color:'#B8A080',marginBottom:20}}>Last 8 months</div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={chart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0E8D8"/>
                <XAxis dataKey="month" tick={{fontSize:10,fill:'#B8A080',fontFamily:'Outfit,sans-serif'}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fontSize:10,fill:'#B8A080',fontFamily:'Outfit,sans-serif'}} axisLine={false} tickLine={false} tickFormatter={v=>'$'+v}/>
                <Tooltip contentStyle={{background:'white',border:'1px solid #E8D5B0',fontSize:12,fontFamily:'Outfit,sans-serif',color:'#1A1208',borderRadius:2}}/>
                <Line type="monotone" dataKey="revenue" stroke="#C49A3C" strokeWidth={2.5} dot={{fill:'#C49A3C',r:3,strokeWidth:0}}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div style={{background:'white',border:'1px solid #F0E8D8',padding:24,borderRadius:2,boxShadow:'0 2px 8px rgba(196,154,60,.06)'}}>
            <div style={{fontSize:13,fontWeight:500,color:'#1A1208',marginBottom:20}}>Quick Stats</div>
            {[['Avg Order Value','$'+(overview?.orders.value?Math.round((overview?.revenue.value||0)/(overview?.orders.value||1)):0)],['This Month Orders',overview?.orders.value||0],['Products Listed',overview?.products.value||0]].map(([l,v])=>(
              <div key={l} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 0',borderBottom:'1px solid #F8F0E0'}}>
                <span style={{fontSize:12,color:'#8B7355'}}>{l}</span>
                <span style={{fontSize:16,fontWeight:500,color:'#C49A3C',fontFamily:'Cormorant Garamond,Georgia,serif'}}>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{background:'white',border:'1px solid #F0E8D8',borderRadius:2,boxShadow:'0 2px 8px rgba(196,154,60,.06)'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 24px',borderBottom:'1px solid #F0E8D8'}}>
            <div style={{fontSize:13,fontWeight:500,color:'#1A1208'}}>Recent Orders</div>
            <button onClick={()=>navigate('/admin/orders')} style={{background:'none',border:'none',fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:'#C49A3C',cursor:'pointer',fontFamily:'Outfit,sans-serif'}}>View All →</button>
          </div>
          {orders.length===0
            ?<div style={{padding:32,textAlign:'center',color:'#B8A080',fontSize:13}}>No orders yet</div>
            :orders.map(o=>(
              <div key={o._id} style={{display:'grid',gridTemplateColumns:'auto 1fr auto auto',gap:16,alignItems:'center',padding:'12px 24px',borderBottom:'1px solid #FAF3E8'}}>
                <div style={{width:36,height:36,borderRadius:'50%',background:'linear-gradient(135deg,#C49A3C,#8B6520)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:11,color:'white',fontWeight:600}}>{(o.customer?.name||'U').slice(0,2).toUpperCase()}</div>
                <div><div style={{fontSize:13,fontWeight:500,color:'#1A1208'}}>{o.customer?.name}</div><div style={{fontSize:11,color:'#B8A080'}}>{o.orderNumber}</div></div>
                <div style={{fontSize:14,fontWeight:600,color:'#C49A3C'}}>${o.total?.toFixed(2)}</div>
                <div style={{fontSize:9,letterSpacing:1,textTransform:'uppercase',padding:'4px 10px',background:(SC[o.status]||'#C49A3C')+'18',color:SC[o.status]||'#C49A3C',borderRadius:2}}>{o.status}</div>
              </div>
            ))
          }
        </div>
      </div>
      <style>{"@keyframes spin{to{transform:rotate(360deg)}}"}</style>
    </div>
  )
}