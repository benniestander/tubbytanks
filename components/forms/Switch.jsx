import React from 'react';
export function Switch({checked,onChange,onLabel='Sales',offLabel='Rental'}){
return React.createElement('button',{onClick:onChange,style:{display:'inline-flex',alignItems:'center',background:'var(--surface-container)',borderRadius:'var(--radius-full)',padding:4,border:'none',cursor:'pointer',width:200,position:'relative',height:44}},
React.createElement('div',{style:{position:'absolute',top:4,left:checked?4:'50%',width:'calc(50% - 4px)',height:36,background:'var(--tubby-blue)',borderRadius:'var(--radius-full)',transition:'left .2s ease'}}),
React.createElement('span',{style:{flex:1,zIndex:1,textAlign:'center',fontFamily:'var(--font-body)',fontWeight:700,fontSize:13,color:checked?'var(--on-primary)':'var(--on-surface-variant)'}},onLabel),
React.createElement('span',{style:{flex:1,zIndex:1,textAlign:'center',fontFamily:'var(--font-body)',fontWeight:700,fontSize:13,color:!checked?'var(--on-primary)':'var(--on-surface-variant)'}},offLabel));
}
