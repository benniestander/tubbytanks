import React from 'react';
export function Dialog({open,title,children,onClose}){
if(!open)return null;
return React.createElement('div',{style:{position:'fixed',inset:0,background:'rgba(13,27,46,0.5)',backdropFilter:'blur(4px)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:100}},
React.createElement('div',{style:{background:'var(--surface-container-lowest)',borderRadius:'var(--radius-xl)',padding:32,maxWidth:440,width:'90%',boxShadow:'var(--shadow-float)'}},
React.createElement('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}},
React.createElement('h3',{style:{fontFamily:'var(--font-display)',fontSize:'var(--text-card-h3-size)',color:'var(--ink)',margin:0}},title),
React.createElement('button',{onClick:onClose,style:{background:'none',border:'none',fontSize:22,cursor:'pointer',color:'var(--on-surface-variant)'}},'×')),
children));
}
