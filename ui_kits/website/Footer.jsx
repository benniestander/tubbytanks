function Footer(){
return React.createElement('footer',{style:{background:'var(--ink)',color:'#e8f2fd',padding:'56px 40px 32px',marginTop:96}},
React.createElement('div',{style:{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:32,maxWidth:'var(--container-max)',margin:'0 auto'}},
React.createElement('img',{src:'../../assets/logo-horizontal.png',style:{height:36,filter:'brightness(0) invert(1)'}}),
['Products','Rentals','Support','Contact'].map(c=>React.createElement('div',{key:c,style:{fontFamily:'var(--font-body)',fontSize:14}},
React.createElement('div',{style:{fontWeight:700,marginBottom:10}},c),
['Overview','FAQ','Pricing'].map(i=>React.createElement('div',{key:i,style:{opacity:0.7,marginBottom:6}},i))))),
React.createElement('div',{style:{textAlign:'center',fontFamily:'var(--font-body)',fontSize:12,opacity:0.5,marginTop:40}},'© 2026 Tubby Tanks. All rights reserved.'));
}

window.Footer=Footer;
