import { useState, useEffect } from 'react'
import api from '../../lib/api'
import { useToast } from '../../components/ui/Toast'
function Toggle({on,onChange}){
  return(
    <div onClick={onChange} style={{width:40,height:22,background:on?'#C49A3C':'#E8D5B0',borderRadius:11,cursor:'pointer',position:'relative',transition:'background .2s',flexShrink:0}}>
      <div style={{position:'absolute',top:3,left:on?21:3,width:16,height:16,background:'white',borderRadius:'50%',transition:'left .2s',boxShadow:'0 1px 4px rgba(0,0,0,.2)'}}/>
    </div>
  )
}
export default function Settings(){
  const toast=useToast()
  const [s,setS]=useState(null)
  const [saving,setSaving]=useState(false)
  const [tab,setTab]=useState('Store Info')
  useEffect(()=>{api.get('/settings/admin').then(r=>setS(r.data)).catch(console.error)},[])
  const set=(k,v)=>setS(p=>({...p,[k]:v}))
  const save=async()=>{setSaving(true);try{await api.put('/settings',s);toast('Settings saved')}catch(err){toast(err.message,'error')}finally{setSaving(false)}}
  const inp=(label,k,type='text')=>(
    <div style={{display:'flex',flexDirection:'column',gap:6}}>
      <label style={{fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:'#8B7355'}}>{label}</label>
      <input type={type} value={s?.[k]||''} onChange={e=>set(k,type==='number'?parseFloat(e.target.value)||0:e.target.value)} style={{padding:'10px 13px',background:'#FAFAF8',border:'1px solid #E8D5B0',color:'#1A1208',fontSize:13,outline:'none',borderRadius:2,width:'100%'}}/>
    </div>
  )
  return(
    <div style={{display:'flex',flexDirection:'column',flex:1,overflow:'hidden'}}>
      <div style={{height:60,flexShrink:0,background:'white',borderBottom:'1px solid #F0E8D8',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 32px'}}>
        <div style={{fontSize:16,fontWeight:500,color:'#1A1208'}}>Settings</div>
        <button onClick={save} disabled={saving} style={{padding:'9px 22px',background:'linear-gradient(135deg,#C49A3C,#A07830)',color:'white',border:'none',fontSize:10,letterSpacing:1.5,textTransform:'uppercase',cursor:'pointer',borderRadius:2,fontFamily:'Outfit,sans-serif'}}>{saving?'Saving...':'Save Changes'}</button>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:'28px 32px',background:'#FAFAF8'}}>
        <div style={{display:'flex',gap:8,marginBottom:24}}>
          {['Store Info','Shipping & Tax','Features'].map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{padding:'8px 18px',fontSize:11,letterSpacing:1.5,textTransform:'uppercase',background:tab===t?'#1A1208':'white',border:'1px solid '+(tab===t?'#1A1208':'#E8D5B0'),color:tab===t?'white':'#8B7355',cursor:'pointer',borderRadius:2,fontFamily:'Outfit,sans-serif'}}>{t}</button>
          ))}
        </div>
        {!s?<div style={{padding:48,textAlign:'center',color:'#B8A080'}}>Loading...</div>:(
          <div style={{background:'white',border:'1px solid #F0E8D8',padding:32,maxWidth:580,borderRadius:2,boxShadow:'0 2px 8px rgba(196,154,60,.06)'}}>
            {tab==='Store Info'&&<div style={{display:'flex',flexDirection:'column',gap:16}}>
              {inp('Store Name','storeName')}{inp('Store Email','storeEmail','email')}{inp('Store Phone','storePhone')}{inp('Instagram Handle','instagramHandle')}{inp('Meta Title','metaTitle')}
              <div style={{display:'flex',flexDirection:'column',gap:6}}>
                <label style={{fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:'#8B7355'}}>Meta Description</label>
                <textarea value={s.metaDesc||''} onChange={e=>set('metaDesc',e.target.value)} style={{padding:'10px 13px',background:'#FAFAF8',border:'1px solid #E8D5B0',color:'#1A1208',fontSize:13,outline:'none',resize:'vertical',minHeight:80,borderRadius:2}}/>
              </div>
            </div>}
            {tab==='Shipping & Tax'&&<div style={{display:'flex',flexDirection:'column',gap:16}}>
              {inp('Free Shipping Threshold ($)','freeShipping','number')}{inp('Standard Rate ($)','standardRate','number')}{inp('Express Rate ($)','expressRate','number')}{inp('Overnight Rate ($)','overnightRate','number')}{inp('Tax Rate (0.08 = 8%)','taxRate','number')}
            </div>}
            {tab==='Features'&&<div style={{display:'flex',flexDirection:'column',gap:4}}>
              {[['reviewsEnabled','Product Reviews','Allow customers to leave reviews'],['wishlistEnabled','Wishlist','Enable wishlist feature'],['promoEnabled','Promo Codes','Enable promo code discounts'],['maintenanceMode','Maintenance Mode','Show maintenance page to visitors']].map(([k,l,sub])=>(
                <div key={k} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 0',borderBottom:'1px solid #FAF3E8'}}>
                  <div><div style={{fontSize:13,color:'#1A1208',fontWeight:500}}>{l}</div><div style={{fontSize:12,color:'#B8A080',marginTop:3}}>{sub}</div></div>
                  <Toggle on={s[k]} onChange={()=>set(k,!s[k])}/>
                </div>
              ))}
            </div>}
          </div>
        )}
      </div>
    </div>
  )
}