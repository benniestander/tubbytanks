import React from 'react';
export function IconButton({icon,label,variant='ghost',onClick}){
const variants={
ghost:{background:'transparent',color:'var(--on-surface)'},
filled:{background:'var(--tubby-blue)',color:'var(--on-primary)'},
subtle:{background:'var(--surface-container)',color:'var(--tubby-blue)'}
};
return React.createElement('button',{onClick,'aria-label':label,title:label,style:{...variants[variant],width:42,height:42,borderRadius:'var(--radius-full)',border:'none',display:'inline-flex',alignItems:'center',justifyContent:'center',cursor:'pointer',transition:'background .15s ease'}},
React.createElement('i',{className:`lucide lucide-${icon}`,style:{width:20,height:20}}));
}
