import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import api from '../../lib/api'
const COLORS=['#C49A3C','#4A8C5C','#D4803A','#C0504A','#3A7CB8']
export default function Analytics(){
  const [chart,setChart]=useState([])
  const [breakdown,setBreakdown]=useState([])
  const [metrics,setMetrics]=useState(null)
  useEffect(()=>{
    Promise.all([api.get('/analytics/revenue-chart?months=8'),api.get('/analytics/category-breakdown'),api.get('/analytics/key-metrics')])
      .then(([c,b,m])=>{setChart(c.data);setBreakdown(b.data);setMetrics(m.data)})
      .catch(console.error)
  },[])
  return(
    <div style={{display:'flex',flexDirection:'column',flex:1,overflow:'hidden'}}>
      <div style={{height:60,flexShrink:0,background:'white',borderBottom:'1px solid #F0E8D8',display:'flex',alignItems:'center',padding:'0 32px'}}>
        <div style={{fontSize:16,fontWeight:500,color:'#1A1208'}}>Analytics</div>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:'28px 32px',background:'#FAFAF8'}}>
        <div style={{background:'white',border:'1px solid #F0E8D8',padding:24,marginBottom:20,borderRadius:2,boxShadow:'0 2px 8px rgba(196,154,60,.06)'}}>
          <div style={{fontSize:13,fontWeight:500,color:'#1A1208',marginBottom:4}}>Revenue Over Time</div>
          <div style={{fontSize:11,color:'#B8A080',marginBottom:20}}>Monthly revenue for the last 8 months</div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chart}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0E8D8"/>
              <XAxis dataKey="month" tick={{fontSize:10,fill:'#B8A080',fontFamily:'Outfit,sans-serif'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10,fill:'#B8A080',fontFamily:'Outfit,sans-serif'}} axisLine={false} tickLine={false} tickFormatter={v=>'$'+v}/>
              <Tooltip contentStyle={{background:'white',border:'1px solid #E8D5B0',fontSize:12,fontFamily:'Outfit,sans-serif',color:'#1A1208',borderRadius:2}}/>
              <Line type="monotone" dataKey="revenue" stroke="#C49A3C" strokeWidth={2.5} dot={{fill:'#C49A3C',r:4,strokeWidth:0}}/>
              <Line type="monotone" dataKey="orders" stroke="#4A8C5C" strokeWidth={1.5} strokeDasharray="4 3" dot={false}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20}}>
          <div style={{background:'white',border:'1px solid #F0E8D8',padding:24,borderRadius:2,boxShadow:'0 2px 8px rgba(196,154,60,.06)'}}>
            <div style={{fontSize:13,fontWeight:500,color:'#1A1208',marginBottom:20}}>Sales by Category</div>
            <div style={{display:'flex',gap:24,alignItems:'center'}}>
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={breakdown} cx="50%" cy="50%" innerRadius={44} outerRadius={72} dataKey="count" paddingAngle={3}>
                    {breakdown.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                  </Pie>
                  <Tooltip contentStyle={{background:'white',border:'1px solid #E8D5B0',fontSize:12,borderRadius:2}}/>
                </PieChart>
              </ResponsiveContainer>
              <div style={{display:'flex',flexDirection:'column',gap:10,flex:1}}>
                {breakdown.map((b,i)=>(
                  <div key={b.category} style={{display:'flex',alignItems:'center',gap:8}}>
                    <div style={{width:8,height:8,borderRadius:2,background:COLORS[i%COLORS.length],flexShrink:0}}/>
                    <span style={{fontSize:12,color:'#6B5744',flex:1}}>{b.category.charAt(0)+b.category.slice(1).toLowerCase()}</span>
                    <span style={{fontSize:12,fontWeight:600,color:'#1A1208'}}>{b.percent}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{background:'white',border:'1px solid #F0E8D8',borderRadius:2,boxShadow:'0 2px 8px rgba(196,154,60,.06)'}}>
            <div style={{fontSize:13,fontWeight:500,padding:'16px 24px',borderBottom:'1px solid #F0E8D8',color:'#1A1208'}}>Key Metrics</div>
            {metrics&&[['Average Order Value','$'+metrics.averageOrderValue],['Orders This Month',metrics.totalOrdersThisMonth],['Cancellation Rate',metrics.cancelRate+'%']].map(([l,v])=>(
              <div key={l} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 24px',borderBottom:'1px solid #FAF3E8'}}>
                <span style={{fontSize:12,color:'#8B7355'}}>{l}</span>
                <span style={{fontSize:18,fontWeight:300,color:'#C49A3C',fontFamily:'Cormorant Garamond,Georgia,serif'}}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}