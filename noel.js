/* Nomly — thème de Noël (retirer ce fichier + noel.css pour revenir au site de base) */
(function(){
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HAT='<svg class="noel-bonnet" viewBox="0 0 40 36" aria-hidden="true"><path d="M5 27C9 14 17 4 29 5c-3 5-2 11 3 17Z" fill="#B8352B"/><rect x="2" y="24" width="32" height="9" rx="4.5" fill="#FFF6E6"/><circle cx="31" cy="6" r="5" fill="#FFF6E6"/></svg>';

  // 1. Bandeau festif (fermable, mémorisé pour la visite)
  var closed=false; try{closed=sessionStorage.getItem("nomlyNoelBandeau")==="1";}catch(e){}
  if(!closed){
    var b=document.createElement("div"); b.className="noel-bandeau"; b.setAttribute("role","note");
    b.innerHTML='Joyeuses fêtes ! Offre de lancement : <strong>3 mois de maintenance offerts</strong> aux 5 premiers clients · <a href="index.html#tarifs">Voir les tarifs</a><button type="button" class="noel-x" aria-label="Fermer le bandeau">×</button>';
    document.body.insertBefore(b,document.body.firstChild);
    b.querySelector(".noel-x").addEventListener("click",function(){b.remove();try{sessionStorage.setItem("nomlyNoelBandeau","1");}catch(e){}});
  }

  // 2. Bonnet sur le logo de l'en-tête et de l'intro
  var hdr=document.querySelector(".hdr")||document.querySelector("header");
  if(hdr){
    var logo=hdr.querySelector("svg"); if(logo){var w=document.createElement("span");w.className="noel-logo";logo.parentNode.insertBefore(w,logo);w.appendChild(logo);w.insertAdjacentHTML("beforeend",HAT);}
    // 3. Guirlande lumineuse
    if(getComputedStyle(hdr).position==="static") hdr.style.position="relative";
    var cols=["#EC6A33","#FFE6A3","#CFE2FF","#B8352B","#8FD3B6"],n=Math.max(14,Math.round(window.innerWidth/70)),svg='<svg viewBox="0 0 '+(n*70)+' 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4 '+Array.from({length:n},function(_,i){return "Q"+(i*70+35)+" 18 "+((i+1)*70)+" 4";}).join(" ")+'" fill="none" stroke="#2E1A14" stroke-width="1.5" opacity=".55"/>';
    for(var i=0;i<n;i++){var c=cols[i%cols.length];svg+='<g class="noel-ampoule" style="color:'+c+';animation-delay:'+(-(i%5)*0.5)+'s"><rect x="'+(i*70+31)+'" y="9" width="8" height="5" rx="1" fill="#2E1A14"/><ellipse cx="'+(i*70+35)+'" cy="18" rx="5" ry="7" fill="'+c+'"/></g>';}
    svg+='</svg>'; var g=document.createElement("div"); g.className="noel-guirlande"; g.innerHTML=svg; hdr.appendChild(g);
  }
  var il=document.querySelector(".intro-logo");
  if(il){var w2=document.createElement("span");w2.className="noel-logo";w2.style.width=getComputedStyle(il).width;il.parentNode.insertBefore(w2,il);w2.appendChild(il);w2.insertAdjacentHTML("beforeend",HAT.replace('class="noel-bonnet"','class="noel-bonnet" style="width:60%;height:auto;left:-22%;top:-30%"'));}

  // 4. Hero : boules suspendues + badge
  var h1=document.querySelector("main h1"); var hero=h1&&h1.closest("section")&&h1.closest("section").firstElementChild;
  if(hero&&document.querySelector(".nm-collage")){
    var bl=document.createElement("div"); bl.className="noel-boules"; bl.setAttribute("aria-hidden","true");
    [["#B8352B",70],["#E2B33C",120],["#CFE2FF",50]].forEach(function(o){bl.insertAdjacentHTML("beforeend",'<span class="noel-boule"><i style="height:'+o[1]+'px"></i><b style="background:'+o[0]+'"></b></span>');});
    hero.appendChild(bl);
    var tag=h1.previousElementSibling; if(tag){var bd=document.createElement("span");bd.className="noel-badge";bd.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z" fill="#FFE6A3"/></svg>Édition de Noël';tag.parentNode.insertBefore(bd,tag);}
  }

  // 5. Pied de page
  var foot=document.querySelector("footer > div"); 
  if(foot){var fp=document.createElement("div");fp.className="noel-pied";fp.innerHTML='<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#FFE6A3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13M12 8c-2-4-6-4-6-1s4 1 6 1c2 0 6 2 6-1s-4-3-6 1"/></svg>Joyeuses fêtes de la part de Nomly !';foot.insertBefore(fp,foot.firstChild);}

  // 6. Neige
  if(reduce) return;
  var cv=document.createElement("canvas"); cv.id="noel-neige"; cv.setAttribute("aria-hidden","true"); document.body.appendChild(cv);
  var ctx=cv.getContext("2d"),W,H,dpr=Math.min(window.devicePixelRatio||1,2),flakes=[];
  function size(){W=window.innerWidth;H=window.innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
  size(); window.addEventListener("resize",size);
  var N=Math.round(Math.min(90,W/16));
  for(var k=0;k<N;k++)flakes.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.6,s:.3+Math.random()*.8,d:Math.random()*Math.PI*2,o:.45+Math.random()*.45});
  var run=true; document.addEventListener("visibilitychange",function(){run=!document.hidden;if(run)requestAnimationFrame(tick);});
  function tick(){ if(!run) return; ctx.clearRect(0,0,W,H);
    for(var j=0;j<flakes.length;j++){var f=flakes[j]; f.y+=f.s; f.d+=.01; f.x+=Math.sin(f.d)*.4; if(f.y>H+5){f.y=-5;f.x=Math.random()*W;}
      ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,Math.PI*2); ctx.fillStyle="rgba(255,255,255,"+f.o+")"; ctx.shadowColor="rgba(46,26,20,.25)"; ctx.shadowBlur=2; ctx.fill(); }
    requestAnimationFrame(tick);}
  requestAnimationFrame(tick);
})();
