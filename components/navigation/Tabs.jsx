import React from 'react';
export function Tabs({tabs,active,onChange}){
return React.createElement('div',{style:{display:'flex',gap:4,background:'var(--surface-container)',borderRadius:'var(--radius-full)',padding:4,width:'fit-content'}},
tabs.map(t=>React.createElement('button',{key:t,onClick:()=>onChange(t),style:{border:'none',cursor:'pointer',padding:'10px 20px',borderRadius:'var(--radius-full)',fontFamily:'var(--font-body)',fontWeight:600,fontSize:14,background:active===t?'var(--tubby-blue)':'transparent',color:active===t?'#fff':'var(--on-surface-variant)',transition:'background .15s ease'}},t)));
}
