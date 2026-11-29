/* Nomly — thème de Noël (retirer noel.js + noel.css pour revenir au site de base) */
(function(){
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var INK="#2E1A14";
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  var HAT='<svg class="noel-bonnet" viewBox="0 0 40 36" aria-hidden="true"><path d="M5 27C9 14 17 4 29 5c-3 5-2 11 3 17Z" fill="#C0392B"/><rect x="2" y="24" width="32" height="9" rx="4.5" fill="#FFF6E6"/><circle cx="31" cy="6" r="5" fill="#FFF6E6"/></svg>';
  function bonhomme(cls,w,style){var h=Math.round(w*170/120);return '<svg class="noel-bonhomme '+cls+'" width="'+w+'" height="'+h+'" viewBox="0 0 120 170" aria-hidden="true" style="'+(style||'')+'">'+
    '<ellipse cx="60" cy="163" rx="44" ry="6" fill="rgba(0,0,0,.15)"/>'+
    '<path d="M34 72 10 56M18 61l-6-9M18 61l-9 2" stroke="#6B3B22" stroke-width="3.5" stroke-linecap="round" fill="none"/>'+
    '<g class="bras"><path d="M86 70 112 48M104 55l2-10M104 55l9 1" stroke="#6B3B22" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>'+
    '<circle cx="60" cy="124" r="38" fill="#fff" stroke="'+INK+'" stroke-width="3"/>'+
    '<circle cx="60" cy="74" r="28" fill="#fff" stroke="'+INK+'" stroke-width="3"/>'+
    '<circle cx="60" cy="36" r="20" fill="#fff" stroke="'+INK+'" stroke-width="3"/>'+
    '<rect x="44" y="2" width="32" height="20" rx="3" fill="'+INK+'"/><rect x="36" y="20" width="48" height="7" rx="3.5" fill="'+INK+'"/><rect x="44" y="14" width="32" height="5" fill="#C0392B"/>'+
    '<circle cx="53" cy="33" r="2.6" fill="'+INK+'"/><circle cx="67" cy="33" r="2.6" fill="'+INK+'"/>'+
    '<path d="M60 38 80 42 60 45Z" fill="#EC6A33"/>'+
    '<circle cx="52" cy="47" r="1.5" fill="'+INK+'"/><circle cx="56" cy="49.5" r="1.5" fill="'+INK+'"/><circle cx="60" cy="50.5" r="1.5" fill="'+INK+'"/><circle cx="64" cy="49.5" r="1.5" fill="'+INK+'"/><circle cx="68" cy="47" r="1.5" fill="'+INK+'"/>'+
    '<rect x="38" y="53" width="44" height="10" rx="5" fill="#C0392B"/><rect x="66" y="56" width="10" height="26" rx="4" fill="#A62B23" transform="rotate(12 71 69)"/>'+
    '<circle cx="60" cy="72" r="3" fill="'+INK+'"/><circle cx="60" cy="86" r="3" fill="'+INK+'"/><circle cx="60" cy="112" r="3.5" fill="'+INK+'"/><circle cx="60" cy="128" r="3.5" fill="'+INK+'"/></svg>';}
  var SAPIN='<svg class="noel-sapin" width="130" height="187" viewBox="0 0 160 230" aria-hidden="true" style="left:3%;top:28px"><rect x="70" y="196" width="20" height="28" rx="3" fill="#6B3B22"/><path d="M80 34 26 112h108Z" fill="#2E6B3F"/><path d="M80 72 16 160h128Z" fill="#2A6038"/><path d="M80 112 6 206h148Z" fill="#245432"/><path d="M40 150q40 18 80-8M30 192q50 18 100-10M50 104q30 12 60-6" stroke="#E2B33C" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="60" cy="128" r="6" fill="#C0392B"/><circle cx="104" cy="140" r="6" fill="#DCEBF0"/><circle cx="48" cy="178" r="6" fill="#E2B33C"/><circle cx="112" cy="186" r="6" fill="#C0392B"/><circle cx="82" cy="164" r="6" fill="#DCEBF0"/><circle cx="92" cy="96" r="5" fill="#E2B33C"/><path d="M80 4l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Z" fill="#F6DA94" stroke="#E2B33C" stroke-width="2"/></svg>';
  var CADEAUX='<svg class="noel-cadeaux" width="170" height="120" viewBox="0 0 170 120" aria-hidden="true" style="right:3%;top:90px"><rect x="2" y="40" width="88" height="78" rx="6" fill="#A62B23" stroke="'+INK+'" stroke-width="3"/><rect x="39" y="40" width="14" height="78" fill="#F6DA94"/><rect x="2" y="72" width="88" height="13" fill="#F6DA94"/><path d="M46 40c-18-22-30-6-18 0ZM46 40c18-22 30-6 18 0Z" fill="#F6DA94" stroke="'+INK+'" stroke-width="2.5"/><rect x="98" y="64" width="68" height="54" rx="6" fill="#F6DA94" stroke="'+INK+'" stroke-width="3"/><rect x="126" y="64" width="11" height="54" fill="#C0392B"/><rect x="98" y="85" width="68" height="10" fill="#C0392B"/><path d="M131 64c-14-16-24-4-14 0ZM131 64c14-16 24-4 14 0Z" fill="#C0392B" stroke="'+INK+'" stroke-width="2.5"/></svg>';
  function sucre(style){return '<svg class="noel-sucres" width="44" height="104" viewBox="0 0 60 140" aria-hidden="true" style="'+style+'"><path d="M22 134V52a18 18 0 0 1 36 0" stroke="#FFF6E6" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M22 134V52a18 18 0 0 1 36 0" stroke="#C0392B" stroke-width="13" stroke-dasharray="9 9" fill="none"/><path d="M22 134V52a18 18 0 0 1 36 0" stroke="'+INK+'" stroke-width="15" stroke-linecap="round" fill="none" opacity=".18" transform="translate(2 2)"/></svg>';}

  // 1. Bandeau
  var closed=false; try{closed=sessionStorage.getItem("nomlyNoelBandeau")==="1";}catch(e){}
  if(!closed){
    var b=document.createElement("div"); b.className="noel-bandeau"; b.setAttribute("role","note");
    b.innerHTML='Joyeuses fêtes ! Offre de lancement : <strong>3 mois de maintenance offerts</strong> aux 5 premiers clients · <a href="index.html#tarifs">Voir les tarifs</a><button type="button" class="noel-x" aria-label="Fermer le bandeau">×</button>';
    document.body.insertBefore(b,document.body.firstChild);
    b.querySelector(".noel-x").addEventListener("click",function(){b.remove();try{sessionStorage.setItem("nomlyNoelBandeau","1");}catch(e){}});
  }

  // 2. En-tête : bonnet + guirlande de sapin
  var hdr=document.querySelector(".hdr")||document.querySelector("header");
  if(hdr){
    var logo=hdr.querySelector("svg"); if(logo){var w=document.createElement("span");w.className="noel-logo";logo.parentNode.insertBefore(w,logo);w.appendChild(logo);w.insertAdjacentHTML("beforeend",HAT);}
    if(getComputedStyle(hdr).position==="static") hdr.style.position="relative";
    if(!hdr.classList.contains("hdr")) hdr.style.marginBottom="46px";
    var n=Math.max(10,Math.ceil(window.innerWidth/120)+1),bc=["#C0392B","#E2B33C","#DCEBF0","#F6DA94"],lc=["#F6DA94","#C0392B","#DCEBF0","#8FD3B6"],s='<svg viewBox="0 0 '+(n*120)+' 72" preserveAspectRatio="xMinYMin slice" aria-hidden="true">';
    var GR=rng(42);for(var i=0;i<n;i++){var x=i*120,dep=32+GR()*14,yb=6+dep/2,br=6+GR()*4,d="M"+x+" 6Q"+(x+60)+" "+(6+dep).toFixed(1)+" "+(x+120)+" 6";
      s+='<path d="'+d+'" stroke="#2E6B3F" stroke-width="14" stroke-linecap="round" fill="none"/><path d="'+d+'" stroke="#1F5233" stroke-width="14" stroke-dasharray="1.5 5" fill="none"/>';
      var hang=4+GR()*7;s+='<path d="M'+(x+60)+' '+yb.toFixed(1)+'v'+hang.toFixed(1)+'" stroke="#E8E1CF" stroke-width="1.5"/><rect x="'+(x+56)+'" y="'+(yb+hang-1).toFixed(1)+'" width="8" height="5" rx="1" fill="#E2B33C"/><circle cx="'+(x+60)+'" cy="'+(yb+hang+4+br).toFixed(1)+'" r="'+br.toFixed(1)+'" fill="'+bc[Math.floor(GR()*4)]+'"/><circle cx="'+(x+57)+'" cy="'+(yb+hang+1+br).toFixed(1)+'" r="2.2" fill="#fff" opacity=".6"/>';
      [[30,6+dep*.375],[90,6+dep*.375]].forEach(function(pt,k){s+='<g class="noel-ampoule" style="animation-delay:'+(-((i+k)%4)*0.6)+'s"><ellipse cx="'+(x+pt[0])+'" cy="'+(pt[1]+5)+'" rx="4" ry="6" fill="'+lc[(i+k)%4]+'"/></g>';});
      s+='<path d="M'+x+' 6l-10-7v14ZM'+x+' 6l10-7v14Z" fill="#C0392B"/><circle cx="'+x+'" cy="6" r="3" fill="#8E1B1B"/>';}
    s+='</svg>'; var g=document.createElement("div"); g.className="noel-guirlande"; g.innerHTML=s; hdr.appendChild(g);
  }
  // Intro
  var intro=document.querySelector(".intro"),il=document.querySelector(".intro-logo");
  if(il){var w2=document.createElement("span");w2.className="noel-logo";w2.style.width=getComputedStyle(il).width;il.parentNode.insertBefore(w2,il);w2.appendChild(il);w2.insertAdjacentHTML("beforeend",HAT.replace('class="noel-bonnet"','class="noel-bonnet" style="width:60%;height:auto;left:-22%;top:-30%"'));}
  if(intro&&il){intro.classList.add("noel-intro");var it=document.createElement("span");it.className="noel-intro-txt";it.textContent="Joyeux Noël !";intro.appendChild(it);}

  // 3. Hero : sol enneigé, boules, bonhomme, badge
  var h1=document.querySelector("main h1"),sec=h1&&h1.closest("section"),hero=sec&&sec.firstElementChild;
  if(hero&&document.querySelector(".nm-collage")){
    hero.classList.add("noel-hero");
    var sol=document.createElement("div");sol.className="noel-sol";sol.setAttribute("aria-hidden","true");
    sol.innerHTML='<svg viewBox="0 0 1440 64" preserveAspectRatio="none"><path d="M0 34Q120 10 240 30T480 28T720 32T960 24T1200 32T1440 26V64H0Z" fill="#fff"/><path d="M0 44Q160 26 320 42T640 40T960 44T1280 38T1440 42V64H0Z" fill="#EAF2F4"/></svg>';
    hero.appendChild(sol);
    var bl=document.createElement("div"); bl.className="noel-boules"; bl.setAttribute("aria-hidden","true");
    [["#C0392B",70],["#E2B33C",120],["#DCEBF0",50],["#C0392B",96]].forEach(function(o){bl.insertAdjacentHTML("beforeend",'<span class="noel-boule"><i style="height:'+o[1]+'px"></i><b style="background:'+o[0]+'"></b></span>');});
    hero.appendChild(bl);
    hero.insertAdjacentHTML("beforeend",bonhomme("hero",120,"left:44%;bottom:14px"));
    var tag=h1.previousElementSibling; if(tag){var bd=document.createElement("span");bd.className="noel-badge";bd.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z" fill="#F6DA94"/></svg>Édition de Noël';tag.parentNode.insertBefore(bd,tag);}
  }

  // 4. Étapes : sucres d'orge ; Tarifs : sapin + cadeaux
  Array.prototype.forEach.call(document.querySelectorAll("main h2"),function(h){
    if(/Comment ça se passe/.test(h.textContent)){var blk=h.parentNode;blk.insertAdjacentHTML("beforeend",sucre("right:150px;top:26px;transform:rotate(-14deg)")+sucre("right:110px;top:34px;transform:rotate(12deg) scaleX(-1)"));}
  });
  var tar=document.querySelector("#tarifs > div"); if(tar){tar.insertAdjacentHTML("beforeend",SAPIN+CADEAUX);}

  // 5. Pied de page
  var foot=document.querySelector("footer > div");
  if(foot){var fp=document.createElement("div");fp.className="noel-pied";fp.innerHTML=bonhomme("pied",62,"position:static")+'Joyeuses fêtes de la part de Nomly !';foot.insertBefore(fp,foot.firstChild);}


  // 5b. Neige posée sur les blocs : suit la forme (arche, coins arrondis), jamais deux fois la même
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  function radius(shape){var cs=getComputedStyle(shape),w=shape.offsetWidth,h=shape.offsetHeight;
    function px(v,ref){return /%$/.test(v)?parseFloat(v)/100*ref:parseFloat(v)||0;}
    var L=cs.borderTopLeftRadius.split(" "),R=cs.borderTopRightRadius.split(" "),Lb=cs.borderBottomLeftRadius.split(" ");
    var rxL=px(L[0],w),ryL=px(L[1]||L[0],h),rxR=px(R[0],w),ryB=px(Lb[1]||Lb[0],h);
    var f=Math.min(1,w/((rxL+rxR)||1),h/((ryL+ryB)||1)); return {rx:rxL*f,ry:ryL*f};}
  function cap(w,rx,ry,R){
    var base=6+R()*7,steps=Math.max(48,Math.round(w/3)),maxT=base+16;
    var waves=[0,1,2].map(function(){return {a:1+R()*3.2,f:(1+R()*5)*Math.PI*2/w,p:R()*6.28};});
    var lumps=[];for(var q=0,nq=2+Math.floor(R()*4);q<nq;q++)lumps.push({c:R()*w,s:8+R()*w*.12,a:2+R()*6});
    function surf(x){var u;if(rx>0&&x<rx){u=(rx-x)/rx;return ry-ry*Math.sqrt(Math.max(0,1-u*u));}if(rx>0&&x>w-rx){u=(x-(w-rx))/rx;return ry-ry*Math.sqrt(Math.max(0,1-u*u));}return 0;}
    var top=[],low=[],flat=[],pts=[];
    for(var i=0;i<=steps;i++){var x=w*i/steps,y=surf(x),sl=(surf(x+1)-surf(x-1))/2,f=Math.pow(Math.max(0,1-Math.abs(sl)/1.05),1.5),t=base;
      waves.forEach(function(v){t+=v.a*Math.sin(v.f*x+v.p);});lumps.forEach(function(l){t+=l.a*Math.exp(-((x-l.c)*(x-l.c))/(2*l.s*l.s));});
      t=Math.max(0,t*f); top.push([x,maxT+y-t]); if(t>2.5)pts.push([x,maxT+y-t]); low.push([x,maxT+y+(t>.4?1.5:0)]); if(f>.97&&t>4)flat.push([x,maxT+y]);}
    var d="M"+top.map(function(p){return p[0].toFixed(1)+" "+p[1].toFixed(1);}).join("L")+"L"+low.reverse().map(function(p){return p[0].toFixed(1)+" "+p[1].toFixed(1);}).join("L")+"Z";
    var drips="";for(var k=0,nd=Math.floor(R()*3);k<nd&&flat.length;k++){var p=flat[Math.floor(R()*flat.length)],dw=3+R()*4,dh=4+R()*7;
      drips+='<path d="M'+(p[0]-dw).toFixed(1)+' '+(p[1]-1)+'Q'+(p[0]-dw).toFixed(1)+' '+(p[1]+dh).toFixed(1)+' '+p[0].toFixed(1)+' '+(p[1]+dh).toFixed(1)+'Q'+(p[0]+dw).toFixed(1)+' '+(p[1]+dh).toFixed(1)+' '+(p[0]+dw).toFixed(1)+' '+(p[1]-1)+'Z" fill="#fff"/>';}
    var shine='<path d="'+d+'" fill="none" stroke="#DCEBF0" stroke-width="1.2" opacity=".7" transform="translate(0 2.5)" clip-path="none"/>';
    return {pts:pts,svg:'<g class="noel-cap-g"><path d="'+d+'" fill="#fff" stroke="rgba(46,26,20,.28)" stroke-width="1.3" stroke-linejoin="round"/>'+drips.replace(/fill="#fff"/g,'fill="#fff" stroke="rgba(46,26,20,.28)" stroke-width="1.2"')+'</g>',h:maxT+ry+16,off:maxT};}
  // 5c. Décorations variées sur les blocs (neige, houx, nœud, glaçons, mini-guirlande) + réactions au survol
  var DECOS=[],FALL=null,SVGNS="http://www.w3.org/2000/svg";
  function fallLayer(){if(!FALL){FALL=document.createElement("div");FALL.className="noel-tombe";FALL.setAttribute("aria-hidden","true");document.body.appendChild(FALL);}return FALL;}
  function anim(g,cls){g.classList.remove(cls);void g.getBoundingClientRect();g.classList.add(cls);}
  function particles(d,pts,mode,n){ if(reduce||!pts.length) return; var r=d.svg.getBoundingClientRect(),sx=r.width/d.w,sy=r.height/d.h,L=fallLayer();
    for(var k=0;k<n;k++){var p=pts[Math.floor(Math.random()*pts.length)],e=document.createElement("i"),z=mode==="goutte"?4:3+Math.random()*4;
      if(mode==="goutte")e.className="goutte";
      e.style.cssText="left:"+(r.left+p[0]*sx)+"px;top:"+(r.top+p[1]*sy)+"px;width:"+z+"px;height:"+(mode==="goutte"?7:z)+"px";L.appendChild(e);
      var dx=(Math.random()-.5)*(mode==="glisse"?20:46),dy=60+Math.random()*100,kf;
      if(mode==="souffle"){var up=-(18+Math.random()*26);kf=[{transform:"translate(0,0)",opacity:1},{transform:"translate("+(dx*.6)+"px,"+up+"px)",opacity:1,offset:.3},{transform:"translate("+dx+"px,"+(dy*.8)+"px)",opacity:0}];}
      else if(mode==="glisse"){kf=[{transform:"translate(0,0)",opacity:1},{transform:"translate("+(d.side*14)+"px,"+(dy*.25)+"px)",opacity:1,offset:.3},{transform:"translate("+(d.side*22+dx)+"px,"+dy+"px)",opacity:0}];}
      else kf=[{transform:"translate(0,0)",opacity:1},{transform:"translate("+dx+"px,"+dy+"px)",opacity:0}];
      var an=e.animate(kf,{duration:900+Math.random()*700,delay:Math.random()*(mode==="goutte"?400:160),easing:"cubic-bezier(.45,0,.85,.55)",fill:"forwards"});
      an.onfinish=(function(el){return function(){el.remove();};})(e);}
  }
  function react(d){ if(reduce||!d.svg.isConnected) return; var now=Date.now(); if(now-(d.last||0)<1100) return; d.last=now;
    if(d.kind==="neige"){
      if(d.style==="tasse"){anim(d.g,"noel-secoue");particles(d,d.pts,"tombe",4+Math.floor(Math.random()*4));}
      else if(d.style==="glisse"){anim(d.g,d.side>0?"noel-glisse-d":"noel-glisse-g");var end=d.pts.filter(function(p){return d.side>0?p[0]>d.w*.7:p[0]<d.w*.3;});particles(d,end.length?end:d.pts,"glisse",5);}
      else {anim(d.g,"noel-souffle");particles(d,d.pts,"souffle",6+Math.floor(Math.random()*4));}
    } else if(d.kind==="houx") anim(d.g,"noel-frise");
    else if(d.kind==="noeud") anim(d.g,"noel-rebond");
    else if(d.kind==="glacons"){anim(d.g,"noel-tremble");particles(d,d.pts,"goutte",1+Math.floor(Math.random()*2));}
    else if(d.kind==="lumieres") anim(d.g,"noel-chenille");
  }
  function sync(d){var t=getComputedStyle(d.shape).transform;d.svg.style.transform=(t&&t!=="none")?t:"";}
  function follow(d){d.until=Date.now()+800;if(d.loop)return;d.loop=true;(function f(){sync(d);if(Date.now()<d.until)requestAnimationFrame(f);else{d.loop=false;sync(d);}})();}
  function surfFn(w,rx,ry){return function(x){var u;if(rx>0&&x<rx){u=(rx-x)/rx;return ry-ry*Math.sqrt(Math.max(0,1-u*u));}if(rx>0&&x>w-rx){u=(x-(w-rx))/rx;return ry-ry*Math.sqrt(Math.max(0,1-u*u));}return 0;};}
  function mk(shape,host,kind,R,opts){opts=opts||{};var w=shape.offsetWidth,hgt=shape.offsetHeight; if(!w) return;
    if(getComputedStyle(host).position==="static") host.style.position="relative";
    var r=radius(shape),inner="",H=0,off=0,pts=[],left=0,extra={};
    if(kind==="neige"){var c=cap(w,r.rx,r.ry,opts.petit?function(){return R()*.45;}:R);inner=c.svg;H=c.h;off=c.off;pts=c.pts;}
    else if(kind==="houx"){var cx=r.rx>40?r.rx*.42:16,s=surfFn(w,r.rx,r.ry);inner='<g class="noel-cap-g" transform="translate('+(cx-26)+' '+(s(cx)-6)+') rotate(-18 26 20)"><path d="M26 22C17 11 6 14 1 8c7 1 11-4 17 0 1-6 7-7 10-3-4 3-4 10-2 17Z" fill="#2E6B3F" stroke="#173F2E" stroke-width="1.5"/><path d="M26 22c9-11 20-8 25-14-7 1-11-4-17 0-1-6-7-7-10-3 4 3 4 10 2 17Z" fill="#1F5233" stroke="#173F2E" stroke-width="1.5"/><circle cx="21" cy="26" r="5.5" fill="#C0392B" stroke="#8E1B1B"/><circle cx="31" cy="26" r="5.5" fill="#A62B23" stroke="#8E1B1B"/><circle cx="26" cy="33" r="5.5" fill="#C0392B" stroke="#8E1B1B"/><circle cx="19.5" cy="24.5" r="1.4" fill="#fff" opacity=".7"/></g>';H=60;off=20;}
    else if(kind==="noeud"){var sN=surfFn(w,r.rx,r.ry),mx=w/2;inner='<g class="noel-cap-g" transform="translate('+(mx-34)+' '+(sN(mx)-4)+')"><path d="M34 14 8 2c-8 4-8 20 0 24Z" fill="#C0392B" stroke="#8E1B1B" stroke-width="2"/><path d="M34 14 60 2c8 4 8 20 0 24Z" fill="#C0392B" stroke="#8E1B1B" stroke-width="2"/><path d="M30 16 20 44l8-3 4 7 4-30Z" fill="#A62B23" stroke="#8E1B1B" stroke-width="1.5"/><path d="M38 16l10 28-8-3-4 7-4-30Z" fill="#A62B23" stroke="#8E1B1B" stroke-width="1.5"/><rect x="27" y="7" width="14" height="14" rx="4" fill="#E0574A" stroke="#8E1B1B" stroke-width="2"/></g>';H=70;off=18;}
    else if(kind==="glacons"){var rb=parseFloat(getComputedStyle(shape).borderBottomLeftRadius)||0,x0=Math.min(rb,w/3)+6,x1=w-x0,g='';
      for(var x=x0;x<x1;x+=7+R()*9){var L=6+R()*20,wd=3+R()*3;g+='<path d="M'+(x-wd).toFixed(1)+' 0L'+x.toFixed(1)+' '+L.toFixed(1)+'L'+(x+wd).toFixed(1)+' 0Z" fill="#EAF4F7" stroke="#9DBFCB" stroke-width="1"/>';pts.push([x,L]);}
      inner='<g class="noel-cap-g"><rect x="'+(x0-6)+'" y="-2" width="'+(x1-x0+12)+'" height="4" rx="2" fill="#fff" stroke="#9DBFCB" stroke-width="1"/>'+g+'</g>';H=34;off=-(hgt-2);}
    else if(kind==="lumieres"){var sL=surfFn(w,r.rx,r.ry),xa=Math.max(r.rx*.6,18),xb=w-xa,n=5+Math.floor(R()*3),cols=["#F6DA94","#C0392B","#DCEBF0","#8FD3B6","#E2B33C"],sag=10+R()*8,dd="",bulbs="";
      var P=function(t){var x=xa+(xb-xa)*t;return [x,26+sL(x)-16+Math.sin(Math.PI*t)*sag];};
      for(var q=0;q<=40;q++){var pp=P(q/40);dd+=(q?"L":"M")+pp[0].toFixed(1)+" "+pp[1].toFixed(1);}
      for(var b=0;b<n;b++){var pb=P((b+.5)/n);bulbs+='<g class="noel-bulbe" style="animation-delay:'+(-b*.45)+'s"><rect x="'+(pb[0]-2.5)+'" y="'+(pb[1]-1)+'" width="5" height="4" rx="1" fill="#2E1A14"/><ellipse cx="'+pb[0]+'" cy="'+(pb[1]+7)+'" rx="4" ry="6" fill="'+cols[(b+Math.floor(R()*5))%5]+'" stroke="rgba(46,26,20,.35)"/></g>';}
      inner='<g class="noel-cap-g"><path d="'+dd+'" fill="none" stroke="#2E1A14" stroke-width="1.4" opacity=".6"/>'+bulbs+'</g>';H=26+r.ry+sag+30;off=26;}
    var sv=document.createElementNS(SVGNS,"svg");sv.setAttribute("class","noel-cap noel-deco");sv.setAttribute("aria-hidden","true");
    var prev=shape.style.transform;shape.style.transition="none";shape.style.transform="none";
    var sr=shape.getBoundingClientRect(),hr=host.getBoundingClientRect();shape.style.transform=prev;void shape.offsetWidth;shape.style.transition="";
    sv.setAttribute("width",w);sv.setAttribute("height",H);sv.setAttribute("viewBox","0 0 "+w+" "+H);
    sv.style.left=(sr.left-hr.left)+"px";sv.style.top=(sr.top-hr.top-off)+"px";sv.innerHTML=inner;host.appendChild(sv);
    var o=getComputedStyle(shape).transformOrigin.split(" ");sv.style.transformOrigin=parseFloat(o[0])+"px "+(parseFloat(o[1])+off)+"px";
    var d={svg:sv,g:sv.querySelector(".noel-cap-g"),pts:pts,w:w,h:H,shape:shape,host:host,child:shape!==host,kind:kind,style:["tasse","glisse","souffle"][Math.floor(R()*3)],side:R()<.5?-1:1};
    DECOS.push(d);
    if(!host._noel){host._noel=true;
      var on=function(){DECOS.filter(function(x){return x.host===host;}).forEach(function(x){if(x.child)follow(x);react(x);});};
      var off2=function(){DECOS.filter(function(x){return x.host===host&&x.child;}).forEach(follow);};
      host.addEventListener("mouseenter",on);host.addEventListener("focusin",on);host.addEventListener("touchstart",on,{passive:true});
      host.addEventListener("mouseleave",off2);host.addEventListener("focusout",off2);}
  }
  function capsPlace(){
    Array.prototype.forEach.call(document.querySelectorAll(".noel-deco"),function(e){e.remove();}); DECOS=[];
    var seed=0;function each(sel,kinds,hostFn){Array.prototype.forEach.call(document.querySelectorAll(sel),function(e,i){var k=kinds[i%kinds.length];(Array.isArray(k)?k:[k]).forEach(function(kk){seed++;mk(e,hostFn?hostFn(e):e,kk,rng(1000+seed*7919));});});}
    each(".plan-i",["neige","noeud",["neige","glacons"]]);
    each(".card-i:not(.banner-i)",["neige","houx","lumieres","glacons"]);
    each(".banner-i",["neige"]);
    each(".arch-i",["houx","neige","lumieres","neige"]);
    each(".demo-i > div",["neige","glacons","houx"],function(e){return e.parentNode;});
    var hb=document.querySelector("main .btn-i"); if(hb){var bg=getComputedStyle(hb).backgroundColor; if(bg&&bg!=="rgba(0, 0, 0, 0)"){seed++;mk(hb,hb,"neige",rng(1000+seed*7919),{petit:true});}}
    var ft=document.querySelector("footer > div"); if(ft){seed++;mk(ft,ft.parentNode,"neige",rng(1000+seed*7919));}
  }
  capsPlace(); var capT; window.addEventListener("resize",function(){clearTimeout(capT);capT=setTimeout(capsPlace,200);});
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(capsPlace);

  // 6. Neige (flocons ronds + étoiles)
  if(reduce) return;
  var cv=document.createElement("canvas"); cv.id="noel-neige"; cv.setAttribute("aria-hidden","true"); document.body.appendChild(cv);
  var ctx=cv.getContext("2d"),W,H,dpr=Math.min(window.devicePixelRatio||1,2),fl=[];
  function size(){W=window.innerWidth;H=window.innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
  size(); window.addEventListener("resize",size);
  var N=Math.round(Math.min(140,W/10));
  for(var k=0;k<N;k++){var star=Math.random()<.16;fl.push({x:Math.random()*W,y:Math.random()*H,r:star?4+Math.random()*4:1+Math.random()*2.6,s:.35+Math.random()*.9,d:Math.random()*6.28,o:.55+Math.random()*.4,star:star,a:Math.random()*6.28});}
  var on=true; try{on=localStorage.getItem("nomlyNeige")!=="off";}catch(e){}
  var run=true; document.addEventListener("visibilitychange",function(){run=!document.hidden;if(run&&on)requestAnimationFrame(tick);});
  var bt=document.createElement("button");bt.type="button";bt.className="noel-toggle";
  bt.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M12 2l-2.5 2.5M12 2l2.5 2.5M12 22l-2.5-2.5M12 22l2.5-2.5"/></svg><span class="noel-toggle-txt"></span>';
  function setOn(v){on=v;bt.setAttribute("aria-pressed",v?"true":"false");bt.querySelector(".noel-toggle-txt").textContent=v?"Arrêter la neige":"Faire neiger";bt.classList.toggle("off",!v);cv.style.display=v?"":"none";try{localStorage.setItem("nomlyNeige",v?"on":"off");}catch(e){} if(v)requestAnimationFrame(tick);}
  bt.addEventListener("click",function(){setOn(!on);});document.body.appendChild(bt);
  function tick(){ if(!run||!on) return; ctx.clearRect(0,0,W,H);
    for(var j=0;j<fl.length;j++){var f=fl[j]; f.y+=f.s; f.d+=.012; f.x+=Math.sin(f.d)*.45; f.a+=.01; if(f.y>H+10){f.y=-10;f.x=Math.random()*W;}
      ctx.globalAlpha=f.o; ctx.shadowColor="rgba(46,26,20,.3)"; ctx.shadowBlur=2;
      if(f.star){ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.strokeStyle="#fff";ctx.lineWidth=1.6;ctx.lineCap="round";ctx.beginPath();
        for(var q=0;q<3;q++){ctx.rotate(Math.PI/3);ctx.moveTo(-f.r,0);ctx.lineTo(f.r,0);} ctx.stroke();ctx.restore();}
      else{ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.283);ctx.fillStyle="#fff";ctx.fill();}}
    ctx.globalAlpha=1; requestAnimationFrame(tick);}
  setOn(on);
})();
