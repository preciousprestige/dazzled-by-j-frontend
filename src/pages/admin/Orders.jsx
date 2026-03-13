import { useState, useEffect } from 'react'
import api from '../../lib/api'
import { useToast } from '../../components/ui/Toast'
const STATUSES=['ALL','PENDING','PROCESSING','FULFILLED','SHIPPED','DELIVERED','CANCELLED']
const SC={FULFILLED:'#4A8C5C',PROCESSING:'#C49A3C',PENDING:'#D4803A',CANCELLED:'#C0504A',SHIPPED:'#3A7CB8',DELIVERED:'#4A8C5C'}
export default function Orders(){
  const toast=useToast()
  const [orders,setOrders]=useState([])
  const [counts,setCounts]=useState({})
  const [status,setStatus]=useState('ALL')
  const [loading,setLoading]=useState(true)
  const load=()=>{
    setLoading(true)
    const q=new URLSearchParams({limit:50,...(status!=='ALL'&&{status})})
    Promise.all([api.get('/orders?'+q),api.get('/orders/counts/by-status')])
      .then(([o,c])=>{setOrders(o.data.orders);setCounts(c.data)})
      .catch(console.error).finally(()=>setLoading(false))
  }
  useEffect(()=>{load()},[status])
  const updateStatus=async(id,s)=>{try{await api.put('/orders/'+id+'/status',{status:s});toast('Status updated');load()}catch(err){toast(err.message,'error')}}
  return(
    <div style={{display:'flex',flexDirection:'column',flex:1,overflow:'hidden'}}>
      <div style={{height:60,flexShrink:0,background:'white',borderBottom:'1px solid #F0E8D8',display:'flex',alignItems:'center',padding:'0 32px'}}>
        <div style={{fontSize:16,fontWeight:500,color:'#1A1208'}}>Orders</div>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:'28px 32px',background:'#FAFAF8'}}>
        <div style={{display:'flex',gap:8,marginBottom:20,flexWrap:'wrap'}}>
          {STATUSES.map(s=>(
            <button key={s} onClick={()=>setStatus(s)} style={{padding:'6px 14px',fontSize:10,letterSpacing:'1.5px',textTransform:'uppercase',background:status===s?'#1A1208':'white',border:'1px solid '+(status===s?'#1A1208':'#E8D5B0'),color:status===s?'white':'#8B7355',cursor:'pointer',fontFamily:'Outfit,sans-serif',borderRadius:2,transition:'all .18s'}}>
              {s}{counts[s]?' ('+counts[s]+')':''}
            </button>
          ))}
        </div>
        <div style={{background:'white',border:'1px solid #F0E8D8',borderRadius:2,boxShadow:'0 2px 8px rgba(196,154,60,.06)',overflow:'auto'}}>
          {loading?<div style={{padding:48,textAlign:'center',color:'#B8A080'}}>Loading...</div>:(
            <table style={{width:'100%',borderCollapse:'collapse',minWidth:700}}>
              <thead>
                <tr style={{background:'#FAFAF8'}}>
                  {['Order','Customer','Date','Total','Status','Action'].map(h=>(
                    <th key={h} style={{textAlign:'left',fontSize:9,letterSpacing:2,textTransform:'uppercase',color:'#B8A080',padding:'12px 20px',borderBottom:'1px solid #F0E8D8',fontWeight:500}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.length===0
                  ?<tr><td colSpan={6} style={{padding:32,textAlign:'center',color:'#B8A080'}}>No orders yet</td></tr>
                  :orders.map(o=>(
                  <tr key={o._id} style={{borderBottom:'1px solid #FAF3E8'}}>
                    <td style={{padding:'14px 20px',fontFamily:'monospace',fontSize:11,color:'#B8A080'}}>{o.orderNumber}</td>
                    <td style={{padding:'14px 20px',fontSize:13,color:'#1A1208',fontWeight:500}}>{o.customer?.name}<div style={{fontSize:11,color:'#B8A080',fontWeight:400}}>{o.customer?.email}</div></td>
                    <td style={{padding:'14px 20px',fontSize:12,color:'#8B7355'}}>{new Date(o.createdAt).toLocaleDateString()}</td>
                    <td style={{padding:'14px 20px',fontSize:14,fontWeight:600,color:'#C49A3C'}}>${o.total?.toFixed(2)}</td>
                    <td style={{padding:'14px 20px'}}><span style={{fontSize:9,letterSpacing:1,textTransform:'uppercase',padding:'4px 10px',background:(SC[o.status]||'#C49A3C')+'18',color:SC[o.status]||'#C49A3C',borderRadius:2}}>{o.status}</span></td>
                    <td style={{padding:'14px 20px'}}><select value={o.status} onChange={e=>updateStatus(o._id,e.target.value)} style={{background:'white',border:'1px solid #E8D5B0',color:'#1A1208',fontSize:11,padding:'5px 10px',cursor:'pointer',outline:'none',borderRadius:2,fontFamily:'Outfit,sans-serif'}}>{STATUSES.slice(1).map(s=><option key={s}>{s}</option>)}</select></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}