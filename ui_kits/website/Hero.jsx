function Hero({mode}){
return React.createElement('section',{style:{position:'relative',padding:'80px 40px 120px',textAlign:'center',background:'linear-gradient(180deg,var(--surface) 0%,var(--surface-container-low) 100%)',overflow:'hidden'}},
React.createElement('span',{style:{fontFamily:'var(--font-body)',fontWeight:700,fontSize:'var(--text-label-caps-size)',letterSpacing:'var(--tracking-caps)',textTransform:'uppercase',color:'var(--tubby-blue)'}},mode==='sales'?'Sales':'Rental · Flexible Terms'),
React.createElement('h1',{style:{fontFamily:'var(--font-display)',fontSize:'var(--text-hero-h1-size)',fontWeight:700,lineHeight:'var(--lh-tight)',letterSpacing:'var(--tracking-tight)',color:'var(--ink)',margin:'12px 0 16px'}},mode==='sales'?'Water tanks that just work.':'Rent a tank, skip the hassle.'),
React.createElement('p',{style:{fontFamily:'var(--font-body)',fontSize:'var(--text-body-lg-size)',color:'var(--on-surface-variant)',maxWidth:560,margin:'0 auto 28px',lineHeight:'var(--lh-loose)'}},'Reliable, friendly, industrial-grade water storage — sized for homes, farms and job sites.'),
React.createElement('div',{style:{display:'flex',gap:16,justifyContent:'center'}},
React.createElement('button',{style:{background:'var(--sun-yellow)',color:'var(--ink)',fontWeight:700,border:'none',borderRadius:'var(--radius-full)',padding:'16px 32px',boxShadow:'var(--shadow-sun-glow)',cursor:'pointer',fontSize:15}},'Get a Quote'),
React.createElement('button',{style:{background:'transparent',color:'var(--tubby-blue)',fontWeight:700,border:'2px solid var(--tubby-blue)',borderRadius:'var(--radius-full)',padding:'14px 30px',cursor:'pointer',fontSize:15}},'View Tank Sizes')),
React.createElement('img',{src:'../../assets/logo-badge.png',style:{width:180,marginTop:48,filter:'drop-shadow(0 20px 40px rgba(11,79,158,0.25))'}}),
React.createElement('svg',{viewBox:'0 0 1440 120',style:{position:'absolute',bottom:-2,left:0,width:'100%',height:80},preserveAspectRatio:'none'},
React.createElement('path',{d:'M0,64 C360,120 1080,0 1440,64 L1440,120 L0,120 Z',fill:'var(--surface-container-low)'})));
}

window.Hero=Hero;
