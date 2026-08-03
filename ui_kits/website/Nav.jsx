function Nav(){
return React.createElement('nav',{style:{position:'sticky',top:0,zIndex:50,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 40px',background:'rgba(255,255,255,0.9)',backdropFilter:'blur(10px)',borderBottom:'1px solid var(--card-border)'}},
React.createElement('img',{src:'../../assets/logo-horizontal.png',style:{height:40}}),
React.createElement('div',{style:{display:'flex',gap:32,fontFamily:'var(--font-body)',fontWeight:600,fontSize:15,color:'var(--ink)'}},
['Products','Rentals','Why Us','Contact'].map(l=>React.createElement('a',{key:l,href:'#',style:{color:'inherit',textDecoration:'none'}},l))),
React.createElement('button',{style:{background:'var(--sun-yellow)',color:'var(--ink)',fontWeight:700,border:'none',borderRadius:'var(--radius-full)',padding:'10px 22px',boxShadow:'var(--shadow-sun-glow)',cursor:'pointer'}},'Get a Quote'));
}

window.Nav=Nav;
