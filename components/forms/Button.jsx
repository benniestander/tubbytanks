import React from 'react';
export function Button({variant='primary',size='md',children,disabled,onClick,type='button'}){
const pad={sm:'8px 18px',md:'12px 24px',lg:'16px 32px'}[size];
const fontSize={sm:'13px',md:'var(--text-button-size)',lg:'17px'}[size];
const base={fontFamily:'var(--font-body)',fontWeight:700,fontSize,borderRadius:'var(--radius-full)',padding:pad,border:'none',cursor:disabled?'not-allowed':'pointer',opacity:disabled?0.5:1,transition:'transform .15s ease, box-shadow .15s ease, background .15s ease',display:'inline-flex',alignItems:'center',gap:'8px',justifyContent:'center'};
const variants={
primary:{background:'var(--sun-yellow)',color:'var(--ink)',boxShadow:'var(--shadow-sun-glow)'},
secondary:{background:'var(--tubby-blue)',color:'var(--on-primary)',boxShadow:'none'},
outline:{background:'transparent',color:'var(--tubby-blue)',border:'2px solid var(--tubby-blue)',boxShadow:'none'},
ghost:{background:'transparent',color:'var(--on-surface-variant)',boxShadow:'none'}
};
return React.createElement('button',{type,disabled,onClick,style:{...base,...variants[variant]},onMouseEnter:e=>{if(!disabled)e.currentTarget.style.transform='translateY(-2px)'},onMouseLeave:e=>{e.currentTarget.style.transform='translateY(0)'}},children);
}
