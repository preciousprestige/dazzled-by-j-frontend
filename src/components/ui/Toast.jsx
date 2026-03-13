import { createContext, useContext, useState, useCallback } from 'react'
const Ctx = createContext(null)
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const add = useCallback((msg, type = 'success') => {
    const id = Date.now()
    setToasts(p => [...p, { id, msg, type }])
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3200)
  }, [])
  return (
    <Ctx.Provider value={add}>
      {children}
      <div style={{position:'fixed',bottom:28,right:28,zIndex:9999,display:'flex',flexDirection:'column',gap:8}}>
        {toasts.map(t => (
          <div key={t.id} style={{display:'flex',alignItems:'center',gap:10,background:'#0F0D0B',color:'white',padding:'13px 20px',fontSize:12,boxShadow:'0 12px 48px rgba(0,0,0,.3)',animation:'fadeIn .3s ease',minWidth:220}}>
            <div style={{width:6,height:6,borderRadius:'50%',background:t.type==='error'?'#B07878':'#9E8258',flexShrink:0}}/>
            {t.msg}
          </div>
        ))}
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}`}</style>
    </Ctx.Provider>
  )
}
export const useToast = () => useContext(Ctx)