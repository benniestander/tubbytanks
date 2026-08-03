import React from 'react';
export function Tooltip({label,children}){
const [show,setShow]=React.useState(false);
return React.createElement('span',{style:{position:'relative',display:'inline-block'},onMouseEnter:()=>setShow(true),onMouseLeave:()=>setShow(false)},
children,
show&&React.createElement('span',{style:{position:'absolute',bottom:'calc(100% + 8px)',left:'50%',transform:'translateX(-50%)',background:'var(--ink)',color:'#fff',padding:'6px 12px',borderRadius:'var(--radius-sm)',fontSize:12,fontFamily:'var(--font-body)',whiteSpace:'nowrap',zIndex:10}},label));
}
