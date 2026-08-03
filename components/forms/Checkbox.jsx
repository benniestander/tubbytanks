import React from 'react';
export function Checkbox({label,checked,onChange}){
return React.createElement('label',{style:{display:'inline-flex',alignItems:'center',gap:10,fontFamily:'var(--font-body)',fontSize:14,color:'var(--on-surface)',cursor:'pointer'}},
React.createElement('input',{type:'checkbox',checked,onChange,style:{width:20,height:20,accentColor:'var(--tubby-blue)',borderRadius:'var(--radius-sm)'}}),
label);
}
