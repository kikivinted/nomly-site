/* Nomly — thème de Noël (retirer noel.js + noel.css pour revenir au site de base) */
(function(){
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var INK="#2E1A14",regrowAll=function(){};
  var OFFRE=new Date()<new Date(2026,11,26);
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  var HAT='<svg class="noel-bonnet" viewBox="0 0 40 36" aria-hidden="true"><path d="M6 26C9 13 18 3 30 6c-3 5-2.5 11 2 17Z" fill="#D63A2F" stroke="#5E1210" stroke-width="1.6" stroke-linejoin="round"/><path d="M11 22c3-7 8-12 14-14" fill="none" stroke="#fff" stroke-width="1.4" opacity=".3" stroke-linecap="round"/><rect x="3" y="22" width="32" height="9" rx="4.5" fill="#FFF6E6" stroke="#5E1210" stroke-width="1.4"/><circle cx="31.5" cy="6.5" r="4.8" fill="#FFF6E6" stroke="#5E1210" stroke-width="1.4"/></svg>';
  var HATG='<g class="noel-bonnet-g"><g class="noel-bonnet-in"><path d="M7 10.5C7.5 0 13.5-6.8 21.5-6.8c7 0 12 4 14.3 10.2-3-1.5-4.8 0-4.3 3l1.6 4.2Z" fill="#C0392B" stroke="#5E1210" stroke-width="1.2" stroke-linejoin="round"/><path d="M11.5 7.5c1.2-6 5-10.5 10.5-11.3" fill="none" stroke="#fff" stroke-width="1.2" opacity=".28" stroke-linecap="round"/><path d="M24 -3c3 1.5 6 4 7.6 8" fill="none" stroke="#5E1210" stroke-width=".9" opacity=".45" stroke-linecap="round"/><circle cx="36.2" cy="5.4" r="3.4" fill="#FFF6E6" stroke="#5E1210" stroke-width="1.1"/><path d="M6.5 15.6Q20 21.6 33.5 15.6" fill="none" stroke="#5E1210" stroke-width="2" opacity=".22" stroke-linecap="round"/><path d="M4.6 10.6c0-1.6 1.4-2.6 3-2Q20 13 32.4 8.6c1.6-.6 3 .4 3 2v2.2c0 1.4-.8 2.3-2.2 2.9Q20 21.2 6.8 15.7c-1.4-.6-2.2-1.5-2.2-2.9Z" fill="#FFF6E6" stroke="#5E1210" stroke-width="1.15" stroke-linejoin="round"/><path d="M9 13.6Q20 18.2 31 13.6" fill="none" stroke="#E6D6BC" stroke-width="1" stroke-linecap="round" stroke-dasharray=".1 2.6"/></g></g>';
  function chapeau(svg){svg.style.overflow="visible";svg.insertAdjacentHTML("beforeend",HATG);}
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
    b.innerHTML=(OFFRE?'Joyeuses fêtes ! <strong>6 mois de maintenance offerts</strong> pour toute commande jusqu’au 25 décembre · <a href="index.html#tarifs">Voir les tarifs</a>':'Joyeuses fêtes ! Toute l’équipe Nomly vous souhaite de belles fêtes de fin d’année.')+'<button type="button" class="noel-x" aria-label="Fermer le bandeau">×</button>';
    document.body.insertBefore(b,document.body.firstChild);
    b.querySelector(".noel-x").addEventListener("click",function(){b.remove();try{sessionStorage.setItem("nomlyNoelBandeau","1");}catch(e){}});
  }

  // 2. En-tête : bonnet + guirlande de sapin
  var hdr=document.querySelector(".hdr")||document.querySelector("header");
  if(hdr){
    var logo=hdr.querySelector("svg"); if(logo){logo.classList.add("noel-logo-svg");chapeau(logo);}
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
  if(il){chapeau(il);}
  if(intro&&il){intro.classList.add("noel-intro");var it=document.createElement("span");it.className="noel-intro-txt";it.textContent="Joyeux Noël !";intro.appendChild(it);
    var dz=document.createElement("div");dz.className="noel-intro-deco";var IR=rng(7),sv2='<svg class="noel-intro-fil" viewBox="0 0 1200 140" preserveAspectRatio="xMidYMin slice"><path d="M-20 20Q150 110 300 30T600 30T900 30T1220 20" fill="none" stroke="#2E1A14" stroke-width="2.5" opacity=".8"/>',cols3=["#F2C14E","#E0574A","#7FC4DE","#6BBF7F","#F6DA94"];
    for(var bi=0;bi<26;bi++){var tt=bi/25,xx=-20+tt*1240,seg=Math.min(3,Math.floor(tt*4)),lt=tt*4-seg,ys=[[20,30],[30,30],[30,30],[30,20]][seg],yy2=(1-lt)*(1-lt)*ys[0]+2*lt*(1-lt)*110+lt*lt*ys[1];
      if(seg===0){yy2=(1-lt)*(1-lt)*20+2*lt*(1-lt)*110+lt*lt*30;}
      var cc=cols3[bi%5];sv2+='<g class="noel-ib" style="animation-delay:'+(.25+bi*.035).toFixed(2)+'s"><circle cx="'+xx.toFixed(0)+'" cy="'+(yy2+12).toFixed(0)+'" r="18" fill="'+cc+'" opacity=".28" filter="url(#ibl)"/><rect x="'+(xx-3).toFixed(0)+'" y="'+(yy2-1).toFixed(0)+'" width="6" height="5" rx="1" fill="#2E1A14"/><ellipse cx="'+xx.toFixed(0)+'" cy="'+(yy2+11).toFixed(0)+'" rx="5.5" ry="8" fill="'+cc+'"/><ellipse cx="'+(xx-1.6).toFixed(0)+'" cy="'+(yy2+8).toFixed(0)+'" rx="1.5" ry="2.6" fill="#fff" opacity=".6"/></g>';}
    sv2+='<defs><filter id="ibl" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="6"/></filter></defs></svg>';
    var bk="";for(var k2=0;k2<14;k2++){var s2=30+IR()*90;bk+='<i class="noel-bokeh" style="left:'+(IR()*100).toFixed(1)+'%;top:'+(20+IR()*75).toFixed(1)+'%;width:'+s2.toFixed(0)+'px;height:'+s2.toFixed(0)+'px;animation-delay:'+(.1+IR()*.8).toFixed(2)+'s;opacity:0"></i>';}
    var fk="";for(var k3=0;k3<40;k3++){var s3=2+IR()*4;fk+='<i class="noel-iflocon" style="left:'+(IR()*100).toFixed(1)+'%;width:'+s3.toFixed(1)+'px;height:'+s3.toFixed(1)+'px;animation-duration:'+(3+IR()*3).toFixed(2)+'s;animation-delay:'+(-IR()*4).toFixed(2)+'s"></i>';}
    dz.innerHTML=bk+fk+sv2;intro.insertBefore(dz,intro.firstChild);}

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

  // 4b. Offre de Noël dans les tarifs (jusqu'au 25 décembre inclus)
  if(OFFRE){var opt=document.getElementById("options");if(opt){var of=document.createElement("div");of.className="noel-offre";
    of.innerHTML='<span class="noel-offre-ico" aria-hidden="true">🎁</span><span><strong>Offre de Noël : 6 mois de maintenance offerts</strong><br>Pour toute création de site commandée jusqu’au 25 décembre. Sérénité ou Croissance, au choix.</span><a class="btn-i" href="#contact">J’en profite</a>';
    opt.parentNode.insertBefore(of,opt);}}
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
    var X=[],Y=[],T=[],flat=[],pts=[];
    for(var i=0;i<=steps;i++){var x=w*i/steps,y=surf(x),sl=(surf(x+1)-surf(x-1))/2,f=Math.pow(Math.max(0,1-Math.abs(sl)/1.05),1.5),t=base;
      waves.forEach(function(v){t+=v.a*Math.sin(v.f*x+v.p);});lumps.forEach(function(l){t+=l.a*Math.exp(-((x-l.c)*(x-l.c))/(2*l.s*l.s));});
      t=Math.max(0,t*f);X.push(x);Y.push(maxT+y);T.push(t);if(t>2.5)pts.push([x,maxT+y-t]);if(f>.97&&t>4)flat.push([x,maxT+y]);}
    // grain d'accumulation : chaque point se remplit à son rythme
    var G=X.map(function(){return .75+R()*.5;});
    function pathAt(k){var top=[],low=[];for(var i=0;i<X.length;i++){var kk=Math.min(1,k*G[i]*(k<1?1:0)+(k>=1?1:0)),t=T[i]*Math.pow(kk,.85);
        top.push(X[i].toFixed(1)+" "+(Y[i]-t).toFixed(1));low.push(X[i].toFixed(1)+" "+(Y[i]+(t>.4?1.5:0)).toFixed(1));}
      return "M"+top.join("L")+"L"+low.reverse().join("L")+"Z";}
    var drips="";for(var k=0,nd=Math.floor(R()*3);k<nd&&flat.length;k++){var p=flat[Math.floor(R()*flat.length)],dw=3+R()*4,dh=4+R()*7;
      drips+='<path class="noel-drip" d="M'+(p[0]-dw).toFixed(1)+' '+(p[1]-1)+'Q'+(p[0]-dw).toFixed(1)+' '+(p[1]+dh).toFixed(1)+' '+p[0].toFixed(1)+' '+(p[1]+dh).toFixed(1)+'Q'+(p[0]+dw).toFixed(1)+' '+(p[1]+dh).toFixed(1)+' '+(p[0]+dw).toFixed(1)+' '+(p[1]-1)+'Z" fill="#fff" stroke="rgba(46,26,20,.28)" stroke-width="1.2"/>';}
    var full=pathAt(1);
    return {pts:pts,X:X,Y:Y,T:T,surf:surf,pathAt:pathAt,drips:drips,full:full,svg:'<g class="noel-cap-g"><path d="'+full+'" fill="#fff" stroke="rgba(46,26,20,.28)" stroke-width="1.3" stroke-linejoin="round"/>'+drips+'</g>',h:maxT+ry+16,off:maxT};}
  // 5c. Décorations variées sur les blocs (neige, houx, nœud, glaçons, mini-guirlande) + réactions au survol
  var UID=0,DECOS=[],FALL=null,SVGNS="http://www.w3.org/2000/svg";
  function fallLayer(){if(!FALL){FALL=document.createElement("div");FALL.className="noel-tombe";FALL.style.height=document.documentElement.scrollHeight+"px";FALL.setAttribute("aria-hidden","true");document.body.appendChild(FALL);}return FALL;}
  function anim(g,cls){g.classList.remove(cls);void g.getBoundingClientRect();g.classList.add(cls);}
  function particles(d,pts,mode,n){ if(reduce||!pts.length) return; var r=d.svg.getBoundingClientRect(),sx=r.width/d.w,sy=r.height/d.h,L=fallLayer(),X=window.scrollX,Y=window.scrollY;
    for(var k=0;k<n;k++){var p=pts[Math.floor(Math.random()*pts.length)],e=document.createElement("i"),z=mode==="goutte"?3.5:2.5+Math.random()*3;
      if(mode==="goutte")e.className="goutte";
      e.style.cssText="left:"+(X+r.left+p[0]*sx)+"px;top:"+(Y+r.top+p[1]*sy)+"px;width:"+z+"px;height:"+(mode==="goutte"?6:z)+"px";L.appendChild(e);
      var sw=6+Math.random()*10,dir=Math.random()<.5?-1:1,dy=70+Math.random()*80,up=mode==="souffle"?-(14+Math.random()*16):0,side=mode==="glisse"?d.side*16:0,kf=[];
      for(var s=0;s<=6;s++){var t=s/6,y=up*Math.sin(Math.PI*Math.min(1,t*2.2))*(t<.45?1:0)+dy*Math.pow(t,1.6),x=side*Math.min(1,t*3)+dir*sw*Math.sin(t*Math.PI*2);
        kf.push({transform:"translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px)",opacity:t<.1?t*10:(t>.75?(1-t)*4:1)});}
      var an=e.animate(kf,{duration:mode==="goutte"?1400:1700+Math.random()*900,delay:Math.random()*(mode==="goutte"?300:220),easing:"linear",fill:"forwards"});
      an.onfinish=(function(el){return function(){el.remove();};})(e);}
  }
  var RESTE=.13;
  function poudre(Lr,x,y,n,spread,big){for(var i=0;i<n;i++){var e=document.createElement("i"),nuage=big&&Math.random()<.35,z=nuage?8+Math.random()*10:1.5+Math.random()*3;
      if(nuage)e.className="nuage";e.style.cssText+="left:"+(x+(Math.random()-.5)*spread)+"px;top:"+(y+(Math.random()-.5)*6)+"px;width:"+z+"px;height:"+z+"px";Lr.appendChild(e);
      var vx=(Math.random()-.5)*(nuage?30:46),up=-(4+Math.random()*(nuage?8:16)),dn=30+Math.random()*60,du=nuage?900+Math.random()*500:800+Math.random()*900;
      var an=e.animate([{transform:"translate(0,0) scale(.6)",opacity:0},{transform:"translate("+(vx*.4)+"px,"+up+"px) scale(1)",opacity:nuage?.55:.95,offset:.18},{transform:"translate("+vx+"px,"+(nuage?up*.3:dn)+"px) scale("+(nuage?1.6:.7)+")",opacity:0}],{duration:du,easing:"cubic-bezier(.2,.6,.4,1)",fill:"forwards"});
      an.onfinish=(function(e){return function(){e.remove();};})(e);}}
  function fallSnow(d,ev){ var c=d.c; if(!c) return; d.state="tombe";
    var R2=Math.random,w=d.w,X=c.X,Y=c.Y,T=c.T,N=X.length,box=d.svg.querySelector(".noel-morceaux"),pile=d.svg.querySelector(".noel-pile"),pp=d.svg.querySelector(".noel-pile-path"),defs=d.svg.querySelector("defs"),F=function(n){return n.toFixed(1);};
    if(!d.svg.querySelector("#ng"+d.uid)){d.uid=++UID;defs.innerHTML='<linearGradient id="ng'+d.uid+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".65" stop-color="#F6FAFC"/><stop offset="1" stop-color="#D9E7EE"/></linearGradient>';}
    // découpe en paquets irréguliers, plus fins là où la neige est mince
    var n=Math.max(3,Math.min(10,Math.round(w/48))),cuts=[0];for(var i=1;i<n;i++)cuts.push(Math.round((N-1)*(i/n+(R2()-.5)*.5/n)));cuts.push(N-1);
    var ex=w/2; if(ev&&ev.clientX!=null){var rb=d.svg.getBoundingClientRect();ex=(ev.clientX-rb.left)*(w/rb.width);}
    function bord(i,top,bot,amp){var s=[],m=4,dir=top<bot?1:-1;for(var q=1;q<m;q++){var t=q/m,bulge=Math.sin(t*Math.PI)*(1.2+R2()*1.6)*(top<bot?1:-1);s.push([X[i]+bulge+(R2()-.5)*amp,top+(bot-top)*t]);}return s;}
    var html="",pieces=[];
    for(var k=0;k<n;k++){var i0=cuts[k],i1=cuts[k+1];if(i1-i0<1)continue;
      var thick=0;for(var q=i0;q<=i1;q++)thick=Math.max(thick,T[q]);if(thick<1.2)continue;
      var m=(X[i1]-X[i0])>70&&thick>7?(R2()<.6?2:3):(X[i1]-X[i0])>40&&R2()<.5?2:1,sub=[i0];for(var s=1;s<m;s++)sub.push(Math.round(i0+(i1-i0)*(s/m+(R2()-.5)*.25/m)));sub.push(i1);
      var cx=(X[i0]+X[i1])/2,ci=Math.round((i0+i1)/2),cy=Y[ci]-T[ci]/2,grp=[];
      for(var s2=0;s2<m;s2++){var a0=sub[s2],a1=sub[s2+1],top=[],bot=[];
        for(var q2=a0;q2<=a1;q2++){top.push([X[q2],Y[q2]-T[q2]]);bot.push([X[q2],Y[q2]+1]);}
        var right=bord(a1,Y[a1]-T[a1],Y[a1]+1,1.6),left=bord(a0,Y[a0]+1,Y[a0]-T[a0],1.6);
        var dd="M"+top.map(function(p){return F(p[0])+" "+F(p[1]);}).join("L")+(right.length?"L"+right.map(function(p){return F(p[0])+" "+F(p[1]);}).join("L"):"")+"L"+bot.reverse().map(function(p){return F(p[0])+" "+F(p[1]);}).join("L")+(left.length?"L"+left.map(function(p){return F(p[0])+" "+F(p[1]);}).join("L"):"")+"Z";
        var st="M"+top.map(function(p){return F(p[0])+" "+F(p[1]);}).join("L");
        html+='<g class="noel-chunk" data-k="'+k+'"><path d="'+dd+'" fill="#fff"/><path d="'+st+'" fill="none" stroke="rgba(46,26,20,.28)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>';
        grp.push(s2);}
      pieces.push({k:k,cx:cx,cy:cy,ci:ci,m:m,thick:thick});}
    box.innerHTML=html; pp.setAttribute("d",c.pathAt(RESTE)); Array.prototype.forEach.call(d.svg.querySelectorAll(".noel-drip"),function(x){x.style.transition="opacity .5s ease .25s";x.style.opacity=0;});
    var els=box.querySelectorAll(".noel-chunk"),done=0,total=els.length,Lr=fallLayer(),rr=d.svg.getBoundingClientRect(),sc=rr.width/w,X0=window.scrollX+rr.left,Y0=window.scrollY+rr.top;
    if(!total){finir();return;}
    var fis="";for(var f=1;f<n;f++){var ic=cuts[f];if(T[ic]<2)continue;var yt=Y[ic]-T[ic],yb=Y[ic]+1,pts=[[X[ic]+(R2()-.5)*2,yt]];for(var q3=1;q3<4;q3++)pts.push([X[ic]+(R2()-.5)*3,yt+(yb-yt)*q3/4]);pts.push([X[ic],yb]);
      var dl=Math.abs(X[ic]-ex)/w*520;fis+='<path class="noel-fissure" style="animation-delay:'+F(Math.max(0,dl-60))+'ms" d="M'+pts.map(function(p){return F(p[0])+" "+F(p[1]);}).join("L")+'" fill="none" stroke="rgba(46,26,20,.32)" stroke-width=".9" stroke-linecap="round"/>';}
    box.insertAdjacentHTML("beforeend",fis);
    pieces.forEach(function(P){
      var sl=(c.surf(P.cx+3)-c.surf(P.cx-3))/6,dist=Math.abs(P.cx-ex)/w,delay=dist*520+R2()*90,
          sx1=Math.max(-16,Math.min(16,sl*14))+(R2()-.5)*1.5,sy1=Math.abs(sl)*9+2,side=P.cx<ex?-1:1,drift=side*(4+R2()*14)+sl*22,dy=170+R2()*120,rot=side*(6+R2()*16)+sl*22,
          du=1500+R2()*450,sub=Array.prototype.filter.call(els,function(e){return +e.getAttribute("data-k")===P.k;});
      // petit nuage de poudre au décrochage
      setTimeout(function(){poudre(Lr,X0+P.cx*sc,Y0+(P.cy-P.thick*.3)*sc,3+Math.round(P.thick/4),Math.min(60,P.thick*3),false);},delay+40);
      sub.forEach(function(el,j){el.style.transformBox="view-box";el.style.transformOrigin=F(P.cx)+"px "+F(P.cy)+"px";
        var sp=(j-(sub.length-1)/2)*(10+R2()*10),rj=rot+(j-(sub.length-1)/2)*(14+R2()*12)+(R2()-.5)*10;
        var an=el.animate([
          {transform:"translate(0,0) rotate(0deg)",opacity:1,easing:"ease-in-out"},
          {transform:"translate("+F(side*.35)+"px,.2px) rotate("+F(side*.25)+"deg)",opacity:1,offset:.12,easing:"ease-in-out"},
          {transform:"translate(0,.6px) rotate(0deg)",opacity:1,offset:.22,easing:"cubic-bezier(.6,0,.8,.4)"},
          {transform:"translate("+F(sx1*.35)+"px,"+F(sy1*.3+.6)+"px) rotate("+F(rot*.015)+"deg)",opacity:1,offset:.38,easing:"cubic-bezier(.3,0,.9,.6)"},
          {transform:"translate("+F(sx1)+"px,"+F(sy1)+"px) rotate("+F(rot*.06)+"deg)",opacity:1,offset:.6,easing:"cubic-bezier(.45,0,1,.7)"},
          {transform:"translate("+F(sx1+drift*.08+sp*.08)+"px,"+F(sy1+dy*.035)+"px) rotate("+F(rj*.08)+"deg)",opacity:.7,offset:.78,easing:"linear"},
          {transform:"translate("+F(sx1+drift*.14+sp*.12)+"px,"+F(sy1+dy*.07)+"px) rotate("+F(rj*.12)+"deg)",opacity:0}],
          {duration:du*.5,delay:delay,fill:"forwards"});
        an.onfinish=function(){el.remove(); if(++done===total) finir();};});
      // le paquet éclate en boules de neige qui continuent leur chute
      setTimeout(function(){
        var i0=cuts[P.k],i1=cuts[P.k+1],len=X[i1]-X[i0],nb=Math.max(2,Math.min(14,Math.round(len*Math.max(P.thick,3)/90))),tx=sx1+drift*.04,ty=sy1+dy*.01;
        for(var b=0;b<nb;b++){var ii=Math.round(i0+(i1-i0)*(b+.2+R2()*.6)/nb),th=Math.max(2.5,T[ii]),z=Math.max(4,Math.min(18,th*(1+R2()*.9)))*sc,
            px=X0+(X[ii]+tx)*sc,py=Y0+(Y[ii]-th/2+ty)*sc,e=document.createElement("b");e.className="motte";
          e.style.cssText="left:"+F(px-z/2)+"px;top:"+F(py-z/2)+"px;width:"+F(z)+"px;height:"+F(z*(.78+R2()*.3))+"px;border-radius:"+[45+R2()*15,40+R2()*20,45+R2()*15,40+R2()*20].map(function(v){return v.toFixed(0)+"%";}).join(" ")+" / "+[40+R2()*20,45+R2()*15,40+R2()*20,45+R2()*15].map(function(v){return v.toFixed(0)+"%";}).join(" ");
          Lr.appendChild(e);
          var vx2=(drift*.7+(R2()-.5)*26)*(.7+R2()*.6),fall=dy*(.75+R2()*.45),rr2=(R2()-.5)*260,d2=du*.62*(.85+R2()*.35);
          var a2=e.animate([{transform:"translate(0,0) rotate(0deg) scale(.55)",opacity:0},{transform:"translate("+F(vx2*.06)+"px,"+F(fall*.02)+"px) rotate("+F(rr2*.05)+"deg) scale(1)",opacity:1,offset:.1},
            {transform:"translate("+F(vx2*.35)+"px,"+F(fall*.18)+"px) rotate("+F(rr2*.3)+"deg) scale(1)",opacity:1,offset:.3},
            {transform:"translate("+F(vx2*.75)+"px,"+F(fall*.65)+"px) rotate("+F(rr2*.75)+"deg) scale(.9)",opacity:.95,offset:.72},
            {transform:"translate("+F(vx2)+"px,"+F(fall)+"px) rotate("+F(rr2)+"deg) scale(.55)",opacity:0}],{duration:d2,easing:"cubic-bezier(.35,0,.85,.55)",fill:"forwards"});
          a2.onfinish=(function(e){return function(){e.remove();};})(e);
          if(z>9*sc&&R2()<.5)(function(vx2,fall,px,py,d2){setTimeout(function(){poudre(Lr,px+vx2*.75,py+fall*.65,4,10,false);},d2*.72);})(vx2,fall,px,py,d2);}
        poudre(Lr,X0+(P.cx+tx)*sc,Y0+(P.cy+ty)*sc,4+Math.round(P.thick/2),Math.min(80,len*.6),true);
      },delay+du*.5*.6);
    });
    function finir(){ box.innerHTML=""; d.state="vide"; if(typeof on!=="undefined"&&on) setTimeout(function(){regrow(d);},1500);}
  }
  function regrow(d){ if(d.state!=="vide"||!d.svg.isConnected) return; d.state="repousse";
    var c=d.c,p=d.svg.querySelector(".noel-pile-path"),drips=d.svg.querySelectorAll(".noel-drip"),dur=9000+Math.random()*3000,t0=performance.now(),lastFlake=0,Lr=fallLayer();
    (function step(now){ if(!p.isConnected) return; var t=Math.min(1,(now-t0)/dur),k=RESTE+(1-RESTE)*(1-Math.pow(1-t,1.6));
      p.setAttribute("d",c.pathAt(k));
      Array.prototype.forEach.call(drips,function(x){x.style.opacity=Math.max(0,(k-.85)/.15);});
      if(now-lastFlake>260&&t<.92&&c.pts.length){lastFlake=now;var r=d.svg.getBoundingClientRect(),sx=r.width/d.w,sy=r.height/d.h,pt=c.pts[Math.floor(Math.random()*c.pts.length)],e=document.createElement("i"),z=2+Math.random()*2.5;
        e.style.cssText="left:"+(window.scrollX+r.left+pt[0]*sx)+"px;top:"+(window.scrollY+r.top+pt[1]*sy-60)+"px;width:"+z+"px;height:"+z+"px";Lr.appendChild(e);
        var a3=e.animate([{transform:"translate(0,0)",opacity:0},{transform:"translate("+((Math.random()-.5)*10)+"px,30px)",opacity:1,offset:.5},{transform:"translate(0,60px)",opacity:0}],{duration:1400,easing:"linear",fill:"forwards"});a3.onfinish=function(){e.remove();};}
      if(t<1) requestAnimationFrame(step); else { p.setAttribute("d",c.full); d.state="plein"; }
    })(t0);
  }
  regrowAll=function(){DECOS.forEach(function(d){if(d.kind==="neige"&&d.state==="vide")regrow(d);});};
  function dropIcicles(d){ var left=Array.prototype.filter.call(d.svg.querySelectorAll(".noel-glacon"),function(e){return !e._tombe;}); if(!left.length) return;
    var k=Math.min(left.length,1+Math.floor(Math.random()*2));
    for(var i=0;i<k;i++){ var e=left.splice(Math.floor(Math.random()*left.length),1)[0]; e._tombe=true; e.style.transformBox="fill-box"; e.style.transformOrigin="50% 0";
      e.animate([{transform:"translate(0,0) rotate(0deg)"},{transform:"translate(0,0) rotate(-6deg)",offset:.12},{transform:"translate(0,0) rotate(5deg)",offset:.24},{transform:"translate(0,0) rotate(0deg)",offset:.32},{transform:"translate("+((Math.random()-.5)*10).toFixed(1)+"px,150px) rotate("+((Math.random()-.5)*30).toFixed(1)+"deg)",opacity:0}],
        {duration:1500+Math.random()*400,delay:i*260,easing:"cubic-bezier(.6,0,.9,.5)",fill:"forwards"}); }
  }
  function react(d,ev){ if(reduce||!d.svg.isConnected) return;
    if(d.kind==="neige"){ if(d.state==="plein") fallSnow(d,ev); }
    else if(d.kind==="glacons"){ var now=Date.now(); if(now-(d.last||0)<700) return; d.last=now; dropIcicles(d); }
    else { var now2=Date.now(); if(now2-(d.last||0)<1100) return; d.last=now2;
      var els=d.svg.querySelectorAll(".noel-anim"),K={
        pain:[{transform:"translateY(0) rotate(0)"},{transform:"translateY(-9px) rotate(-6deg)",offset:.3},{transform:"translateY(0) rotate(4deg)",offset:.55},{transform:"translateY(-3px) rotate(-2deg)",offset:.75},{transform:"translateY(0) rotate(0)"}],
        chocolat:[{transform:"rotate(0)"},{transform:"rotate(-5deg)",offset:.25},{transform:"rotate(4deg)",offset:.5},{transform:"rotate(-2deg)",offset:.75},{transform:"rotate(0)"}],
        bougies:[{transform:"scale(1)"},{transform:"scale(1.04,.96)",offset:.2},{transform:"scale(.98,1.03)",offset:.5},{transform:"scale(1)"}],
        couronne:[{transform:"rotate(0)"},{transform:"rotate(9deg)",offset:.2},{transform:"rotate(-7deg)",offset:.45},{transform:"rotate(4deg)",offset:.7},{transform:"rotate(-1.5deg)",offset:.88},{transform:"rotate(0)"}],
        village:[{transform:"translateY(0)"},{transform:"translateY(-3px)",offset:.3},{transform:"translateY(0)",offset:.6},{transform:"translateY(-1px)",offset:.8},{transform:"translateY(0)"}],
        cadeaux:[{transform:"translateY(0)"},{transform:"translateY(-7px) rotate(-3deg)",offset:.3},{transform:"translateY(0)",offset:.55},{transform:"translateY(-2px)",offset:.75},{transform:"translateY(0)"}],
        sapin:[{transform:"rotate(0)"},{transform:"rotate(14deg)",offset:.2},{transform:"rotate(-10deg)",offset:.45},{transform:"rotate(5deg)",offset:.7},{transform:"rotate(-2deg)",offset:.88},{transform:"rotate(0)"}],
        chaussettes:[{transform:"rotate(0)"},{transform:"rotate(16deg)",offset:.2},{transform:"rotate(-11deg)",offset:.45},{transform:"rotate(6deg)",offset:.7},{transform:"rotate(-2deg)",offset:.88},{transform:"rotate(0)"}]}[d.kind];
      if(!K) return;
      Array.prototype.forEach.call(els,function(el,i){el.style.transformBox="fill-box";el.animate(K,{duration:d.kind==="pain"?900:1300,delay:i*110,easing:"ease-in-out"});});
      if(d.kind==="chocolat"||d.kind==="bougies"||d.kind==="village"||d.kind==="sapin"){d.svg.classList.add("noel-vif");clearTimeout(d.vt);d.vt=setTimeout(function(){d.svg.classList.remove("noel-vif");},2200);}
    }
  }
  function sync(d){var t=getComputedStyle(d.shape).transform;d.svg.style.transform=(t&&t!=="none")?t:"";}
  function follow(d){d.until=Date.now()+800;if(d.loop)return;d.loop=true;(function f(){sync(d);if(Date.now()<d.until)requestAnimationFrame(f);else{d.loop=false;sync(d);}})();}
  function surfFn(w,rx,ry){return function(x){var u;if(rx>0&&x<rx){u=(rx-x)/rx;return ry-ry*Math.sqrt(Math.max(0,1-u*u));}if(rx>0&&x>w-rx){u=(x-(w-rx))/rx;return ry-ry*Math.sqrt(Math.max(0,1-u*u));}return 0;};}
  function mk(shape,host,kind,R,opts){opts=opts||{};var w=shape.offsetWidth,hgt=shape.offsetHeight; if(!w) return;
    if(getComputedStyle(host).position==="static") host.style.position="relative";
    var r=radius(shape),inner="",H=0,off=0,pts=[],left=0,extra={};
    if(kind==="neige"){var c=cap(w,r.rx,r.ry,opts.petit?function(){return R()*.45;}:R);H=c.h;off=c.off;pts=c.pts;extra.c=c;
      inner='<defs></defs><g class="noel-cap-g"><g class="noel-pile"><path class="noel-pile-path" d="'+c.full+'" fill="#fff" stroke="rgba(46,26,20,.28)" stroke-width="1.3" stroke-linejoin="round"/>'+c.drips+'</g><g class="noel-morceaux"></g></g>';}
    else if(kind==="houx"){var sH=surfFn(w,r.rx,r.ry),arch=r.ry>40,hx,ang;
      if(arch){hx=w*.2;ang=Math.atan2(sH(hx+1)-sH(hx-1),2)*180/Math.PI;}else{hx=w-Math.max(r.rx*.45,14)-4;ang=18;}
      var hy=sH(hx)+20;
      inner='<g class="noel-cap-g noel-houx" transform="translate('+hx.toFixed(1)+' '+hy.toFixed(1)+') rotate('+ang.toFixed(1)+')"><g transform="translate(-26 -24)"><path d="M26 22C17 11 6 14 1 8c7 1 11-4 17 0 1-6 7-7 10-3-4 3-4 10-2 17Z" fill="#2E6B3F" stroke="#173F2E" stroke-width="1.5"/><path d="M26 22c9-11 20-8 25-14-7 1-11-4-17 0-1-6-7-7-10-3 4 3 4 10 2 17Z" fill="#1F5233" stroke="#173F2E" stroke-width="1.5"/><path d="M8 11l10 4M44 11 34 15" stroke="#173F2E" stroke-width="1" opacity=".6"/><circle cx="21" cy="25" r="5" fill="#C0392B" stroke="#8E1B1B"/><circle cx="31" cy="25" r="5" fill="#A62B23" stroke="#8E1B1B"/><circle cx="26" cy="31" r="5" fill="#C0392B" stroke="#8E1B1B"/><circle cx="19.6" cy="23.6" r="1.3" fill="#fff" opacity=".75"/></g></g>';H=r.ry+60;off=20;}
    else if(kind==="noeud"){var sN=surfFn(w,r.rx,r.ry),mx=w/2,ny=sN(mx)+14;
      inner='<g class="noel-cap-g" transform="translate('+(mx-26)+' '+(ny-14)+')"><path d="M26 11 7 2C1 5 1 17 7 20Z" fill="#C0392B" stroke="#8E1B1B" stroke-width="1.8"/><path d="M26 11 45 2c6 3 6 15 0 18Z" fill="#C0392B" stroke="#8E1B1B" stroke-width="1.8"/><path d="M23 13 16 32l6-2 3 5 3-22Z" fill="#A62B23" stroke="#8E1B1B" stroke-width="1.3"/><path d="M29 13l7 19-6-2-3 5-3-22Z" fill="#A62B23" stroke="#8E1B1B" stroke-width="1.3"/><rect x="21" y="5" width="10" height="11" rx="3.5" fill="#E0574A" stroke="#8E1B1B" stroke-width="1.8"/><path d="M10 6c2 3 2 7 0 10M42 6c-2 3-2 7 0 10" stroke="#fff" stroke-width="1.2" opacity=".35" fill="none"/></g>';H=60;off=14;}
    else if(kind==="glacons"){var sG=surfFn(w,r.rx,r.ry),xa=6,xb=w-6,band="",g="",step=0;
      for(var q=0;q<=60;q++){var xq=xa+(xb-xa)*q/60,sl=Math.abs(sG(xq+1)-sG(xq-1))/2;band+=(q?"L":"M")+xq.toFixed(1)+" "+(sG(xq)+1.5).toFixed(1);}
      for(var x=xa+8;x<xb-8;x+=step){step=6+R()*8;var sl2=Math.abs(sG(x+1)-sG(x-1))/2;if(sl2>.6)continue;var edge=Math.min(1,Math.min(x-xa,xb-x)/40),Lg=(3+R()*11)*(.4+.6*edge),wd=2+R()*2.2,y0=sG(x)+1.5;
        g+='<path class="noel-glacon" d="M'+(x-wd).toFixed(1)+' '+y0.toFixed(1)+'Q'+(x-wd*.3).toFixed(1)+' '+(y0+Lg*.6).toFixed(1)+' '+x.toFixed(1)+' '+(y0+Lg).toFixed(1)+'Q'+(x+wd*.3).toFixed(1)+' '+(y0+Lg*.6).toFixed(1)+' '+(x+wd).toFixed(1)+' '+y0.toFixed(1)+'Z" fill="#EAF4F7" stroke="#9DBFCB" stroke-width=".9"/>';pts.push([x,y0+Lg]);}
      inner='<g class="noel-cap-g"><path d="'+band+'" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="'+band+'" fill="none" stroke="#BFDCE5" stroke-width="1" opacity=".9" transform="translate(0 1.6)"/>'+g+'</g>';H=r.ry+26;off=0;}
    else if(kind==="lumieres"){var sL=surfFn(w,r.rx,r.ry),xa=Math.max(Math.min(r.rx,w/2)*.55,16),xb=w-xa,seg=Math.max(3,Math.round((xb-xa)/46)),cols=["#E2B33C","#C0392B","#5FA8C7","#3E8E5A","#E0574A"],dd="",bulbs="",hooks="",ci=Math.floor(R()*5);
      function yy(x){return sL(x)+5;}
      for(var sgi=0;sgi<seg;sgi++){var x1=xa+(xb-xa)*sgi/seg,x2=xa+(xb-xa)*(sgi+1)/seg,xm=(x1+x2)/2,sag=4+R()*3;
        dd+=(sgi?"":"M"+x1.toFixed(1)+" "+yy(x1).toFixed(1))+"Q"+xm.toFixed(1)+" "+(yy(xm)+sag*2).toFixed(1)+" "+x2.toFixed(1)+" "+yy(x2).toFixed(1);
        hooks+='<circle cx="'+x1.toFixed(1)+'" cy="'+yy(x1).toFixed(1)+'" r="1.8" fill="#2E1A14"/>';
        var by=yy(xm)+sag;bulbs+='<g class="noel-bulbe" style="animation-delay:'+(-sgi*.4)+'s"><rect x="'+(xm-2).toFixed(1)+'" y="'+(by-.5).toFixed(1)+'" width="4" height="3.5" rx="1" fill="#2E1A14"/><ellipse cx="'+xm.toFixed(1)+'" cy="'+(by+6.5).toFixed(1)+'" rx="3.4" ry="5" fill="'+cols[(ci+sgi)%5]+'" stroke="rgba(46,26,20,.35)" stroke-width=".8"/><ellipse cx="'+(xm-1).toFixed(1)+'" cy="'+(by+5).toFixed(1)+'" rx=".9" ry="1.6" fill="#fff" opacity=".55"/></g>';}
      hooks+='<circle cx="'+xb.toFixed(1)+'" cy="'+yy(xb).toFixed(1)+'" r="1.8" fill="#2E1A14"/>';
      inner='<g class="noel-cap-g"><path d="'+dd+'" fill="none" stroke="#2E1A14" stroke-width="1.2" opacity=".7"/>'+hooks+bulbs+'</g>';H=r.ry+30;off=0;}
    else if(kind==="pain"){var sP=surfFn(w,r.rx,r.ry),px=r.ry>40?w*.5:Math.min(w*.5,Math.max(r.rx,20)+40+R()*30);off=38;var py=sP(px)+off;
      inner='<g class="noel-cap-g"><g transform="translate('+px.toFixed(1)+' '+py.toFixed(1)+') scale(1.25)"><g class="noel-anim" style="transform-origin:50% 100%">'
        +'<circle cx="0" cy="-13" r="12.5" fill="#B86B34" stroke="#6E3812" stroke-width="1.4"/>'
        +'<path d="M-9 -20q2.2-3.4 4.5 0t4.5 0 4.5 0 4.5 0" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>'
        +'<circle cx="-4.3" cy="-14" r="1.7" fill="#2E1A14"/><circle cx="4.3" cy="-14" r="1.7" fill="#2E1A14"/>'
        +'<circle cx="-7.5" cy="-9.5" r="2" fill="#E0574A" opacity=".55"/><circle cx="7.5" cy="-9.5" r="2" fill="#E0574A" opacity=".55"/>'
        +'<path d="M-4 -9q4 3.5 8 0" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>'
        +'<ellipse cx="-16" cy="0" rx="6.5" ry="4.8" fill="#B86B34" stroke="#6E3812" stroke-width="1.3"/><ellipse cx="16" cy="0" rx="6.5" ry="4.8" fill="#B86B34" stroke="#6E3812" stroke-width="1.3"/>'
        +'<path d="M-19 -1.5q3 2 6 0M13 -1.5q3 2 6 0" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>'
        +'</g></g></g>';H=py+10;}
    else if(kind==="chocolat"){var sM=surfFn(w,r.rx,r.ry),mx2=r.ry>40?w*.5:w-Math.max(r.rx,16)-38;off=78;var my=sM(mx2)+off;
      inner='<g class="noel-cap-g"><g transform="translate('+mx2.toFixed(1)+' '+my.toFixed(1)+') scale(1.25)"><g class="noel-anim" style="transform-origin:50% 100%">'
        +'<path class="noel-vapeur" d="M-6 -32c-4-5 4-8 0-14s3-9 0-13" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'
        +'<path class="noel-vapeur" style="animation-delay:-1.1s" d="M1 -32c-4-5 4-8 0-14s3-9 0-13" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'
        +'<path class="noel-vapeur" style="animation-delay:-2.2s" d="M8 -32c-4-5 4-8 0-14s3-9 0-13" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'
        +'<path d="M14 -20c9-1 10 11 0 11" fill="none" stroke="#2E1A14" stroke-width="5" stroke-linecap="round"/><path d="M14 -20c9-1 10 11 0 11" fill="none" stroke="#FBF2E3" stroke-width="2.6" stroke-linecap="round"/>'
        +'<path d="M-14 -26h28v18q0 8-8 8h-12q-8 0-8-8Z" fill="#FBF2E3" stroke="#2E1A14" stroke-width="1.5"/>'
        +'<path d="M-14 -16h28v5h-28Z" fill="#C0392B"/><path d="M-9 -16l-3 5M-3 -16l-3 5M3 -16l-3 5M9 -16l-3 5" stroke="#fff" stroke-width="1.4"/>'
        +'<ellipse cx="0" cy="-26" rx="14" ry="3.4" fill="#6B3A1E" stroke="#2E1A14" stroke-width="1.3"/>'
        +'<rect x="-9" y="-31" width="7" height="6" rx="2" fill="#fff" stroke="#D9C9B4" transform="rotate(-12 -5 -28)"/><rect x="-1" y="-32" width="7" height="6" rx="2" fill="#FFE9EC" stroke="#D9C9B4" transform="rotate(10 3 -29)"/><rect x="5" y="-30" width="6" height="5" rx="2" fill="#fff" stroke="#D9C9B4"/>'
        +'</g></g></g>';H=my+6;}
    else if(kind==="bougies"){var sB=surfFn(w,r.rx,r.ry),bx=r.ry>40?w*.5:Math.max(r.rx,20)+40;off=58;var by0=sB(bx)+off,cs=[[-13,16,"#F3E6CF"],[0,26,"#C0392B"],[13,19,"#F3E6CF"]],cg="";
      cs.forEach(function(c2,ii){var x0=c2[0],hh=c2[1],top=-hh;
        cg+='<circle class="noel-halo" cx="'+x0+'" cy="'+(top-9)+'" r="11" fill="url(#halo'+UID+')" style="animation-delay:'+(-ii*.5)+'s"/>'
          +'<rect x="'+(x0-4.5)+'" y="'+top+'" width="9" height="'+hh+'" rx="2" fill="'+c2[2]+'" stroke="#2E1A14" stroke-width="1.3"/>'
          +'<path d="M'+(x0-4.5)+' '+(top+2)+'q2 4 4 0" fill="'+c2[2]+'" stroke="none"/>'
          +'<path d="M'+x0+' '+top+'v-3" stroke="#2E1A14" stroke-width="1.2"/>'
          +'<path class="noel-flamme" style="animation-delay:'+(-ii*.37)+'s" d="M'+x0+' '+(top-14)+'c3 4 4.5 6 4.5 8a4.5 4.5 0 0 1-9 0c0-2 1.5-4 4.5-8Z" fill="#F2B33A" stroke="#C9771B" stroke-width=".8"/>'
          +'<path d="M'+x0+' '+(top-8)+'c1.2 2 2 3 2 4a2 2 0 0 1-4 0c0-1 .8-2 2-4Z" fill="#FFF3C4"/>';});
      inner='<defs><radialGradient id="halo'+UID+'"><stop offset="0" stop-color="#FFD98A" stop-opacity=".8"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient></defs><g class="noel-cap-g"><g transform="translate('+bx.toFixed(1)+' '+by0.toFixed(1)+') scale(1.25)"><g class="noel-anim" style="transform-origin:50% 100%"><rect x="-21" y="-2" width="42" height="4" rx="2" fill="#B88A3E" stroke="#2E1A14" stroke-width="1.2"/>'+cg+'</g></g></g>';UID++;H=by0+6;}
    else if(kind==="couronne"){var sC=surfFn(w,r.rx,r.ry),cx0=w*.5;off=26;var cy0=sC(cx0)+off+19,lv="",ber="";
      for(var li=0;li<16;li++){var an=li/16*Math.PI*2,lx=Math.cos(an)*13,ly=Math.sin(an)*13,deg=an*180/Math.PI+90;
        lv+='<ellipse cx="'+lx.toFixed(1)+'" cy="'+ly.toFixed(1)+'" rx="7" ry="3.6" transform="rotate('+deg.toFixed(0)+' '+lx.toFixed(1)+' '+ly.toFixed(1)+')" fill="'+(li%2?"#2E6B3F":"#1F5233")+'" stroke="#173F2E" stroke-width=".9"/>';}
      [0.5,1.4,2.3,3.4,4.3,5.6].forEach(function(an){ber+='<circle cx="'+(Math.cos(an)*13).toFixed(1)+'" cy="'+(Math.sin(an)*13).toFixed(1)+'" r="2.3" fill="#C0392B" stroke="#8E1B1B" stroke-width=".7"/>';});
      inner='<g class="noel-cap-g"><g transform="translate('+cx0.toFixed(1)+' '+cy0.toFixed(1)+')"><g class="noel-anim" style="transform-origin:50% 0">'
        +'<path d="M0 -19V-12" stroke="#A62B23" stroke-width="3"/><circle cx="0" cy="-19" r="2.2" fill="#E2B33C" stroke="#2E1A14" stroke-width=".8"/>'+lv+ber
        +'<path d="M0 13-8 26l4-1 2 4 2-16Z" fill="#A62B23" stroke="#6E1410" stroke-width=".9"/><path d="M0 13l8 13-4-1-2 4-2-16Z" fill="#A62B23" stroke="#6E1410" stroke-width=".9"/>'
        +'<path d="M0 12-10 6c-3 2-3 8 0 10Z" fill="#C0392B" stroke="#6E1410" stroke-width="1"/><path d="M0 12l10-6c3 2 3 8 0 10Z" fill="#C0392B" stroke="#6E1410" stroke-width="1"/><circle cx="0" cy="12" r="3" fill="#E0574A" stroke="#6E1410" stroke-width="1"/>'
        +'</g></g></g>';H=cy0+34;}
    else if(kind==="village"){var sV=surfFn(w,r.rx,r.ry),vx=r.ry>40?w*.5:w*.55;off=62;var gy=function(dx){return sV(vx+dx)+off;},vg="",F=function(n){return n.toFixed(1);};
      function arbre(dx,s){var x=vx+dx,y=gy(dx)+1;return '<path d="M'+F(x)+' '+F(y-26*s)+'l'+F(7*s)+' '+F(9*s)+'h'+F(-2.5*s)+'l'+F(6*s)+' '+F(8*s)+'h'+F(-2.5*s)+'l'+F(6*s)+' '+F(8*s)+'h'+F(-33*s)+'l'+F(6*s)+' '+F(-8*s)+'h'+F(-2.5*s)+'l'+F(6*s)+' '+F(-8*s)+'h'+F(-2.5*s)+'Z" fill="#2E6B3F" stroke="#173F2E" stroke-width="1" stroke-linejoin="round"/><path d="M'+F(x-4*s)+' '+F(y-16*s)+'l4 2 4-2M'+F(x-7*s)+' '+F(y-8*s)+'l7 2.5 7-2.5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/><rect x="'+F(x-1.5)+'" y="'+F(y-1)+'" width="3" height="3" fill="#6E3812"/>';}
      function maison(dx,bw,bh,col,clocher,fumee,ii){var x=vx+dx,y=gy(dx),ro=bw*.5+3,s="";
        if(fumee) s+='<rect x="'+F(x+bw*.18)+'" y="'+F(y-bh-ro*.75)+'" width="4" height="'+F(ro*.55)+'" fill="#8E1B1B" stroke="#2E1A14" stroke-width="1"/><path class="noel-vapeur" d="M'+F(x+bw*.18+2)+' '+F(y-bh-ro*.8)+'c-3-4 3-6 0-10s2-6 0-9" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>';
        if(clocher) s+='<rect x="'+F(x-4.5)+'" y="'+F(y-bh-ro-12)+'" width="9" height="14" fill="'+col+'" stroke="#2E1A14" stroke-width="1.2"/><path d="M'+F(x-6)+' '+F(y-bh-ro-11.5)+'L'+F(x)+' '+F(y-bh-ro-24)+'L'+F(x+6)+' '+F(y-bh-ro-11.5)+'Z" fill="#7A3F17" stroke="#2E1A14" stroke-width="1.2" stroke-linejoin="round"/><path d="M'+F(x-6.5)+' '+F(y-bh-ro-11)+'L'+F(x)+' '+F(y-bh-ro-24.5)+'l3 6c-2 1-3 0-4 1.5Z" fill="#fff" opacity=".95"/><circle class="noel-fenetre" cx="'+F(x)+'" cy="'+F(y-bh-ro-5)+'" r="2.4" fill="#FFD36B" stroke="#2E1A14" stroke-width=".8"/><path d="M'+F(x)+' '+F(y-bh-ro-28)+'v5M'+F(x-2)+' '+F(y-bh-ro-26.5)+'h4" stroke="#E2B33C" stroke-width="1.2"/>';
        s+='<rect x="'+F(x-bw/2)+'" y="'+F(y-bh)+'" width="'+bw+'" height="'+F(bh+1)+'" fill="'+col+'" stroke="#2E1A14" stroke-width="1.3"/>'
          +'<path d="M'+F(x-bw/2-3)+' '+F(y-bh)+'L'+F(x)+' '+F(y-bh-ro)+'L'+F(x+bw/2+3)+' '+F(y-bh)+'Z" fill="#7A3F17" stroke="#2E1A14" stroke-width="1.3" stroke-linejoin="round"/>'
          +'<path d="M'+F(x-bw/2-4)+' '+F(y-bh+.5)+'L'+F(x)+' '+F(y-bh-ro-1)+'L'+F(x+bw/2+4)+' '+F(y-bh+.5)+'q-2.5 3-5 0t-5 1-5-1-5 1-5-1Z" fill="#fff" stroke="rgba(46,26,20,.3)" stroke-width=".9"/>';
        var wn=bw>=22?2:1;for(var q=0;q<wn;q++){var wx=wn===1?x-3.5:x-bw/2+4+q*(bw-15);s+='<rect class="noel-fenetre" style="animation-delay:'+(-(ii+q)*.8)+'s" x="'+F(wx)+'" y="'+F(y-bh+4)+'" width="7" height="6.5" rx="1" fill="#FFD36B" stroke="#2E1A14" stroke-width="1"/><path d="M'+F(wx+3.5)+' '+F(y-bh+4)+'v6.5M'+F(wx)+' '+F(y-bh+7.2)+'h7" stroke="#2E1A14" stroke-width=".6"/>';}
        if(bh>=20) s+='<path d="M'+F(x-3)+' '+F(y+1)+'v-7a3 3 0 0 1 6 0v7Z" fill="#5E1210" stroke="#2E1A14" stroke-width="1"/><circle cx="'+F(x+1.5)+'" cy="'+F(y-3)+'" r=".7" fill="#E2B33C"/>';
        else if(wn===1) s+='';
        return s;}
      vg+=arbre(-74,.7)+arbre(-60,.95)+maison(-36,20,17,"#F3E6CF",false,true,0)+maison(-8,26,23,"#C0392B",false,false,1)+maison(22,20,22,"#E8D2B0",true,false,2)+maison(46,18,15,"#DCEBF0",false,false,3)+arbre(64,.85)+arbre(77,.6);
      var sn="",sb="";for(var q2=0;q2<=40;q2++){var dx2=-86+172*q2/40,yy3=gy(dx2);sn+=(q2?"L":"M")+F(vx+dx2)+" "+F(yy3-2.5-1.5*Math.sin(q2*1.7)-(q2%7===3?1.5:0));sb=" L"+F(vx+dx2)+" "+F(yy3+1.5)+sb;}
      inner='<g class="noel-cap-g"><g class="noel-anim" style="transform-origin:50% 100%">'+vg+'<path d="'+sn+sb+'Z" fill="#fff" stroke="rgba(46,26,20,.28)" stroke-width="1.1" stroke-linejoin="round"/></g></g>';H=gy(0)+8;}
    else if(kind==="cadeaux"){var sK=surfFn(w,r.rx,r.ry),kx=w*.5;off=84;var ky=sK(kx)+off,F2=function(n){return n.toFixed(1);};
      function boite(dx,bw,bh,col,rub,ii,dy){var x=kx+dx,y=ky-(dy||0);return '<g transform="translate('+F2(x)+' '+F2(y)+')"><g class="noel-anim" style="transform-origin:50% 100%">'
        +'<rect x="'+F2(-bw/2)+'" y="'+F2(-bh)+'" width="'+bw+'" height="'+bh+'" rx="1.5" fill="'+col+'" stroke="#2E1A14" stroke-width="1.3"/>'
        +'<rect x="'+F2(-bw/2-1.5)+'" y="'+F2(-bh-1)+'" width="'+(bw+3)+'" height="5" rx="1.2" fill="'+col+'" stroke="#2E1A14" stroke-width="1.2"/>'
        +'<path d="M-2.2 '+F2(-bh-1)+'h4.4v'+F2(bh+1)+'h-4.4Z" fill="'+rub+'" stroke="#2E1A14" stroke-width=".8"/>'
        +'<path d="M0 '+F2(-bh-1)+'c-3-6-10-6-9-2 1 3 6 3 9 2Zm0 0c3-6 10-6 9-2-1 3-6 3-9 2Z" fill="'+rub+'" stroke="#2E1A14" stroke-width="1"/>'
        +'<path d="M'+F2(-bw/2+3)+' '+F2(-bh+6)+'v'+F2(bh-9)+'" stroke="#fff" stroke-width="1.2" opacity=".3" stroke-linecap="round"/>'
        +'</g></g>';}
      var snK='',sbK='';for(var q4=0;q4<=30;q4++){var dx4=-52+104*q4/30,yk=sK(kx+dx4)+off;snK+=(q4?'L':'M')+F2(kx+dx4)+' '+F2(yk-3-1.4*Math.sin(q4*1.9));sbK=' L'+F2(kx+dx4)+' '+F2(yk+1.5)+sbK;}
      inner='<g class="noel-cap-g"><g transform="translate('+F2(kx)+' '+F2(ky)+') scale(1.55) translate('+F2(-kx)+' '+F2(-ky)+')">'+boite(-17,22,18,"#C0392B","#E2B33C",0)+boite(15,18,22,"#2E6B3F","#E0574A",1)+boite(-2,15,12,"#F3E6CF","#C0392B",2,0)+'</g><path d="'+snK+sbK+'Z" fill="#fff" stroke="rgba(46,26,20,.28)" stroke-width="1.1" stroke-linejoin="round"/></g>';H=ky+6;}
    else if(kind==="sapin"){var sZ=surfFn(w,r.rx,r.ry),F3=function(n){return n.toFixed(1);},xa3=0,xb3=w;off=46;
      for(var t3=0;t3<w/2;t3++){if(Math.abs(sZ(t3+1)-sZ(t3-1))/2<1.35){xa3=t3+2;break;}}xb3=w-xa3;
      var gz=function(x){return sZ(x)+off;},nd="",lights="",orn="",cones="",bers="",greens=["#173F2E","#1F5233","#2E6B3F","#3E8E5A"];
      var spine='';for(var xs=xa3;xs<=xb3;xs+=4)spine+=(xs===xa3?'M':'L')+F3(xs)+' '+F3(gz(xs)+.5);nd+='<path d="'+spine+'" fill="none" stroke="#173F2E" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
      for(var x3=xa3;x3<=xb3;x3+=2.2){var y3=gz(x3)+.5,taper=Math.min(1,Math.min(x3-xa3,xb3-x3)/30)*.5+.5;
        for(var n3=0;n3<7;n3++){var an3=-Math.PI/2+(R()-.5)*Math.PI*1.8,ln=(6+R()*8)*taper,c4=greens[Math.floor(R()*4)];nd+='<path d="M'+F3(x3)+' '+F3(y3)+'l'+F3(Math.cos(an3)*ln)+' '+F3(Math.sin(an3)*ln*.75+2)+'" stroke="'+c4+'" stroke-width="1.7" stroke-linecap="round"/>';}}
      for(var l3=xa3+8;l3<xb3-6;l3+=9+R()*8){var yl=gz(l3)+(R()-.5)*8;lights+='<circle class="noel-scintille" style="animation-delay:'+F3(-R()*2.4)+'s" cx="'+F3(l3)+'" cy="'+F3(yl)+'" r="1.6" fill="#FFE7A0"/>';}
      var cnt=Math.max(5,Math.round((xb3-xa3)/46)),pal=[["#E2B33C","#A57A1C"],["#C0392B","#6E1410"],["#F3E6CF","#B8A27E"],["#A62B23","#5E1210"],["#E2B33C","#A57A1C"]];
      for(var o3=0;o3<cnt;o3++){var ox=xa3+18+(xb3-xa3-36)*o3/(cnt-1),oy=gz(ox)+3,lg=7+(o3%2)*7+R()*3,rr=4.6+(o3%3)*1.1,pc=pal[o3%5];
        if(Math.abs(ox-w/2)<26) continue;
        orn+='<g transform="translate('+F3(ox)+' '+F3(oy)+')"><g class="noel-anim noel-pendule" style="transform-origin:50% 0;animation-delay:'+F3(-o3*.7)+'s"><path d="M0 0v'+F3(lg)+'" stroke="#A57A1C" stroke-width=".9"/><rect x="-1.8" y="'+F3(lg-.5)+'" width="3.6" height="2.6" rx=".6" fill="#C9A24A" stroke="#6E4A10" stroke-width=".6"/><circle cx="0" cy="'+F3(lg+2+rr)+'" r="'+F3(rr)+'" fill="'+pc[0]+'" stroke="'+pc[1]+'" stroke-width="1"/><path d="M'+F3(-rr*.75)+' '+F3(lg+2+rr)+'q'+F3(rr*.75)+' '+F3(rr*.5)+' '+F3(rr*1.5)+' 0" fill="none" stroke="#fff" stroke-width=".8" opacity=".5"/><ellipse cx="'+F3(-rr*.35)+'" cy="'+F3(lg+2+rr*.6)+'" rx="'+F3(rr*.22)+'" ry="'+F3(rr*.35)+'" fill="#fff" opacity=".7"/></g></g>';}
      [.17,.39,.61,.83].forEach(function(f,ii){var cx5=xa3+(xb3-xa3)*f,cy5=gz(cx5)-2,sc="";for(var rw=0;rw<4;rw++)sc+='<path d="M'+F3(cx5-3.2+rw*.4)+' '+F3(cy5-4+rw*2.6)+'q'+F3(3.2-rw*.4)+' 2 '+F3(6.4-rw*.8)+' 0" fill="none" stroke="#3B1E0B" stroke-width=".8"/>';
        cones+='<ellipse cx="'+F3(cx5)+'" cy="'+F3(cy5)+'" rx="4.2" ry="6" transform="rotate('+(ii%2?28:-28)+' '+F3(cx5)+' '+F3(cy5)+')" fill="#8A4F22" stroke="#3B1E0B" stroke-width="1"/>'+sc;});
      [.28,.5,.72].forEach(function(f){var bx5=xa3+(xb3-xa3)*f,by5=gz(bx5)-3;bers+='<path d="M'+F3(bx5-9)+' '+F3(by5+1)+'c4-6 8-3 9-1-2-6 4-8 7-6-1 3 1 6-2 8-3 2-10 3-14-1Z" fill="#2E6B3F" stroke="#173F2E" stroke-width=".9"/><circle cx="'+F3(bx5-1)+'" cy="'+F3(by5)+'" r="2.3" fill="#C0392B" stroke="#6E1410" stroke-width=".6"/><circle cx="'+F3(bx5+2.6)+'" cy="'+F3(by5+1)+'" r="2.3" fill="#C0392B" stroke="#6E1410" stroke-width=".6"/><circle cx="'+F3(bx5+.6)+'" cy="'+F3(by5-2.6)+'" r="2.3" fill="#A62B23" stroke="#6E1410" stroke-width=".6"/>';});
      var sx6=w/2,sy6=gz(sx6)-14;
      var star='<g class="noel-etoile-g" transform="translate('+F3(sx6)+' '+F3(sy6)+')"><circle r="22" fill="url(#gl'+UID+')" class="noel-halo"/><g class="noel-etoile"><path d="M0-14 4.1-5.6 13.3-4.3 6.6 2.2 8.2 11.4 0 7.1-8.2 11.4-6.6 2.2-13.3-4.3-4.1-5.6Z" fill="#F2C14E" stroke="#8A5A0B" stroke-width="1.3" stroke-linejoin="round"/><path d="M0-14 4.1-5.6 13.3-4.3 6.6 2.2 0 0Z" fill="#FFE29A" opacity=".75"/><circle cx="-3" cy="-4" r="1.3" fill="#fff" opacity=".85"/></g></g>';
      inner='<defs><radialGradient id="gl'+UID+'"><stop offset="0" stop-color="#FFE29A" stop-opacity=".85"/><stop offset="1" stop-color="#FFE29A" stop-opacity="0"/></radialGradient></defs><g class="noel-cap-g">'+orn+'<g>'+nd+'</g>'+cones+bers+lights+star+'</g>';UID++;H=gz(w/2)+60;}
    else if(kind==="chaussettes"){var sS=surfFn(w,r.rx,r.ry),xb2=w-Math.max(r.rx*.8,12)-8,xa2=xb2-78;off=6;var yS=function(x){return sS(x)+off+3;},gl="",cols2=[["#C0392B","#fff"],["#2E6B3F","#fff"],["#F3E6CF","#C0392B"]];
      gl='<path d="M'+xa2.toFixed(1)+' '+yS(xa2).toFixed(1)+'Q'+((xa2+xb2)/2).toFixed(1)+' '+(yS((xa2+xb2)/2)+4).toFixed(1)+' '+xb2.toFixed(1)+' '+yS(xb2).toFixed(1)+'" fill="none" stroke="#1F5233" stroke-width="5" stroke-linecap="round"/><path d="M'+xa2.toFixed(1)+' '+yS(xa2).toFixed(1)+'Q'+((xa2+xb2)/2).toFixed(1)+' '+(yS((xa2+xb2)/2)+4).toFixed(1)+' '+xb2.toFixed(1)+' '+yS(xb2).toFixed(1)+'" fill="none" stroke="#3E8E5A" stroke-width="2" stroke-dasharray="2 4" stroke-linecap="round"/>';
      [0.18,0.5,0.82].forEach(function(f,ii){var sx2=xa2+(xb2-xa2)*f,sy2=yS(sx2)+4*(1-Math.pow(2*f-1,2))+1,len=3+ii%2*5,c3=cols2[ii];
        gl+='<g transform="translate('+sx2.toFixed(1)+' '+sy2.toFixed(1)+')"><g class="noel-anim noel-chaussette" style="transform-origin:50% 0;animation-delay:'+(-ii*1.3)+'s">'
          +'<path d="M0 0v'+len+'" stroke="#2E1A14" stroke-width="1"/>'
          +'<path d="M-5.5 '+(len+5)+'v13q0 7 6 7h7q5 0 5-5t-5-5h-2v-10Z" fill="'+c3[0]+'" stroke="#2E1A14" stroke-width="1.3" stroke-linejoin="round"/>'
          +(c3[1]==="#C0392B"?'<path d="M-5.5 '+(len+12)+'h11M-5.5 '+(len+17)+'h11" stroke="#C0392B" stroke-width="2"/>':'<circle cx="2" cy="'+(len+16)+'" r="1.6" fill="'+c3[1]+'" opacity=".8"/>')
          +'<rect x="-7" y="'+len+'" width="14" height="6" rx="2.5" fill="#fff" stroke="#2E1A14" stroke-width="1.2"/></g></g>';});
      inner='<g class="noel-cap-g">'+gl+'</g>';H=yS(xa2)+46;}
    var sv=document.createElementNS(SVGNS,"svg");sv.setAttribute("class","noel-cap noel-deco");sv.setAttribute("aria-hidden","true");
    var prev=shape.style.transform;shape.style.transition="none";shape.style.transform="none";
    var sr=shape.getBoundingClientRect(),hr=host.getBoundingClientRect();shape.style.transform=prev;void shape.offsetWidth;shape.style.transition="";
    sv.setAttribute("width",w);sv.setAttribute("height",H);sv.setAttribute("viewBox","0 0 "+w+" "+H);
    sv.style.left=(sr.left-hr.left)+"px";sv.style.top=(sr.top-hr.top-off)+"px";sv.innerHTML=inner;host.appendChild(sv);
    var o=getComputedStyle(shape).transformOrigin.split(" ");sv.style.transformOrigin=parseFloat(o[0])+"px "+(parseFloat(o[1])+off)+"px";
    var d={c:extra.c,state:"plein",svg:sv,g:sv.querySelector(".noel-cap-g"),pts:pts,w:w,h:H,shape:shape,host:host,child:shape!==host,kind:kind,style:["tasse","glisse","souffle"][Math.floor(R()*3)],side:R()<.5?-1:1};
    DECOS.push(d);
    if(!host._noel){host._noel=true;
      var on=function(ev){DECOS.filter(function(x){return x.host===host;}).forEach(function(x){react(x,ev);});};
      host.addEventListener("mouseenter",on);host.addEventListener("focusin",on);host.addEventListener("touchstart",on,{passive:true});
}
  }
  function capsPlace(){
    Array.prototype.forEach.call(document.querySelectorAll(".noel-deco"),function(e){e.remove();}); DECOS=[];
    var seed=0;function each(sel,kinds,hostFn){Array.prototype.forEach.call(document.querySelectorAll(sel),function(e,i){var k=kinds[i%kinds.length];(Array.isArray(k)?k:[k]).forEach(function(kk){seed++;mk(e,hostFn?hostFn(e):e,kk,rng(1000+seed*7919));});});}
    each(".plan-i",[["bougies"],["noeud"],["sapin"]]);
    each(".card-i:not(.banner-i)",[["pain"],["chaussettes"],["lumieres"],["chocolat"]]);
    each(".banner-i",[["neige"]]);
    each(".arch-i",[["couronne"],["neige"],["village"],["cadeaux"]]);
    each(".demo-i > div",[["neige"],["bougies"],["lumieres","houx"]],function(e){return e.parentNode;});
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
  function setOn(v){on=v;bt.setAttribute("aria-pressed",v?"true":"false");bt.querySelector(".noel-toggle-txt").textContent=v?"Arrêter la neige":"Faire neiger";bt.classList.toggle("off",!v);cv.style.display=v?"":"none";if(v)regrowAll();try{localStorage.setItem("nomlyNeige",v?"on":"off");}catch(e){} if(v)requestAnimationFrame(tick);}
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
