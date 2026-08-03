import React from 'react';
export function Badge({children,tone='primary'}){
const tones={primary:{background:'var(--tubby-blue)',color:'var(--on-primary)'},sun:{background:'var(--sun-yellow)',color:'var(--ink)'},navy:{background:'var(--ink)',color:'#fff'}};
return React.createElement('span',{style:{...tones[tone],borderRadius:'var(--radius-full)',padding:'6px 16px',fontFamily:'var(--font-body)',fontWeight:700,fontSize:'var(--text-label-caps-size)',letterSpacing:'var(--tracking-caps)',textTransform:'uppercase',display:'inline-block'}},children);
}
