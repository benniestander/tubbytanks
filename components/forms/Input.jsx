import React from 'react';
export function Input({label,placeholder,type='text',error}){
return React.createElement('label',{style:{display:'flex',flexDirection:'column',gap:6,fontFamily:'var(--font-body)',fontSize:14,color:'var(--on-surface-variant)',width:'100%'}},
label&&React.createElement('span',null,label),
React.createElement('input',{type,placeholder,style:{background:'var(--surface-container-low)',border:`1px solid ${error?'var(--error)':'var(--card-border)'}`,borderRadius:'var(--radius-input)',padding:'12px 16px',fontSize:15,fontFamily:'var(--font-body)',color:'var(--on-surface)',outline:'none'}}),
error&&React.createElement('span',{style:{color:'var(--error)',fontSize:12}},error));
}
