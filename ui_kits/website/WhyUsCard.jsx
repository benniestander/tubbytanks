function WhyUsCard({icon,title,text}){
return React.createElement('div',{style:{textAlign:'center',padding:24}},
React.createElement('div',{style:{width:42,height:42,borderRadius:'var(--radius-full)',background:'var(--tubby-blue)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px'}},
React.createElement('i',{className:`lucide lucide-${icon}`,style:{color:'#fff',width:22,height:22}})),
React.createElement('h3',{style:{fontFamily:'var(--font-display)',fontSize:'var(--text-card-h3-size)',color:'var(--ink)',margin:'0 0 8px'}},title),
React.createElement('p',{style:{fontFamily:'var(--font-body)',fontSize:'var(--text-body-md-size)',color:'var(--on-surface-variant)',lineHeight:'var(--lh-relaxed)',margin:0}},text));
}

window.WhyUsCard=WhyUsCard;
