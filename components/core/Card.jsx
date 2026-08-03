import React from 'react';
export function Card({title,children,image,hover=true}){
const [h,setH]=React.useState(false);
return React.createElement('div',{onMouseEnter:()=>setH(true),onMouseLeave:()=>setH(false),style:{background:'var(--surface-container-low)',border:`1px solid ${h&&hover?'var(--tubby-blue)':'var(--card-border)'}`,borderRadius:'var(--radius-card)',padding:24,transition:'transform .15s ease, border-color .15s ease, box-shadow .15s ease',transform:h&&hover?'translateY(-4px)':'none',boxShadow:h&&hover?'var(--shadow-card-hover)':'var(--shadow-card)'}},
image&&React.createElement('div',{style:{width:'100%',height:140,borderRadius:'var(--radius-md)',overflow:'hidden',marginBottom:16,background:'var(--surface-container-high)'}},
React.createElement('img',{src:image,alt:'',style:{width:'100%',height:'100%',objectFit:'cover'}})),
title&&React.createElement('h3',{style:{fontFamily:'var(--font-display)',fontSize:'var(--text-card-h3-size)',fontWeight:600,color:'var(--ink)',margin:'0 0 8px'}},title),
React.createElement('div',{style:{fontFamily:'var(--font-body)',fontSize:'var(--text-body-md-size)',color:'var(--on-surface-variant)',lineHeight:'var(--lh-relaxed)'}},children));
}
