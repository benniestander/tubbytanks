import React from 'react';
export function Select({label,options=[],value}){
return React.createElement('label',{style:{display:'flex',flexDirection:'column',gap:6,fontFamily:'var(--font-body)',fontSize:14,color:'var(--on-surface-variant)',width:'100%'}},
label&&React.createElement('span',null,label),
React.createElement('select',{defaultValue:value,style:{background:'var(--surface-container-low)',border:'1px solid var(--card-border)',borderRadius:'var(--radius-input)',padding:'12px 16px',fontSize:15,fontFamily:'var(--font-body)',color:'var(--on-surface)'}},
options.map(o=>React.createElement('option',{key:o,value:o},o))));
}
