function TrustStrip(){
const items=[['10 Year Warranty','shield-check'],['5,000+ Installs','trophy'],['Same-Week Delivery','truck'],['24/7 Support','headset']];
return React.createElement('div',{style:{display:'flex',justifyContent:'center',gap:16,margin:'-56px 40px 0',position:'relative',zIndex:5,flexWrap:'wrap'}},
items.map(([label,icon])=>React.createElement('div',{key:label,style:{background:'#fff',borderRadius:'var(--radius-lg)',padding:'18px 24px',display:'flex',alignItems:'center',gap:12,boxShadow:'var(--shadow-float)',fontFamily:'var(--font-body)',fontWeight:700,fontSize:13,color:'var(--ink)'}},
React.createElement('i',{className:`lucide lucide-${icon}`,style:{color:'var(--tubby-blue)',width:20,height:20}}),label)));
}

window.TrustStrip=TrustStrip;
