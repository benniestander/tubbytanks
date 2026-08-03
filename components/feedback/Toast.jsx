import React from 'react';
export function Toast({message,tone='primary',onClose}){
const tones={primary:{background:'var(--ink)',color:'#fff'},error:{background:'var(--error)',color:'#fff'}};
return React.createElement('div',{style:{...tones[tone],borderRadius:'var(--radius-lg)',padding:'14px 20px',display:'flex',alignItems:'center',gap:12,boxShadow:'var(--shadow-float)',fontFamily:'var(--font-body)',fontSize:14,maxWidth:360}},
React.createElement('span',{style:{flex:1}},message),
onClose&&React.createElement('button',{onClick:onClose,style:{background:'none',border:'none',color:'inherit',cursor:'pointer',fontSize:16}},'×'));
}
