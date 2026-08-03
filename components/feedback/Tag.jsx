import React from 'react';
export function Tag({children,active,onClick}){
return React.createElement('button',{onClick,style:{background:active?'var(--tubby-blue)':'var(--surface-container)',color:active?'#fff':'var(--on-surface-variant)',border:'none',borderRadius:'var(--radius-full)',padding:'8px 18px',fontFamily:'var(--font-body)',fontWeight:600,fontSize:14,cursor:'pointer'}},children);
}
