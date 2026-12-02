(function(){var box=document.querySelector('.om-artbox');if(!box)return;

function opOnly(a){try{var k=a.effect.getKeyframes();return k.every(function(f){return Object.keys(f).every(function(p){return /^(offset|easing|composite|computedOffset|opacity|border\w*Color)$/.test(p)})})}catch(_){return false}}
function unflat(gp){if(gp._omu)return;var an=gp.getAnimations().filter(function(a){return a.effect&&a.effect.target===gp&&!a.effect.pseudoElement});if(!an.length){if(gp.offsetWidth||gp.getClientRects().length)gp._omu=1;return}gp._omu=1;if(!an.every(opOnly))return;
var cs=getComputedStyle(gp),bw=parseFloat(cs.borderTopWidth)||0,kids=[].slice.call(gp.children);
if(bw>0){var r=document.createElement('div');r.style.cssText='position:absolute;pointer-events:none;box-sizing:border-box;left:'+(-bw)+'px;top:'+(-bw)+'px;width:'+gp.offsetWidth+'px;height:'+gp.offsetHeight+'px;border:'+cs.borderTopWidth+' '+cs.borderTopStyle+' '+cs.borderTopColor+';border-radius:'+cs.borderTopLeftRadius;gp.insertBefore(r,gp.firstChild);kids.unshift(r);gp.style.borderColor='transparent'}
var ring=bw>0?kids[0]:null;var made=[];kids.forEach(function(k){if(k!==ring&&k.getAnimations().some(function(a){return a.effect&&a.effect.target===k&&opOnly(a)}))return;an.forEach(function(o){var t=o.effect.getTiming();var n=k.animate(o.effect.getKeyframes().map(function(f){var q={offset:f.offset,easing:f.easing};if(f.opacity!=null)q.opacity=f.opacity;if(k===ring){['borderTopColor','borderRightColor','borderBottomColor','borderLeftColor'].forEach(function(b){if(f[b]!=null)q[b]=f[b]})}return q}),{duration:t.duration,delay:t.delay,endDelay:t.endDelay,iterations:t.iterations,iterationStart:t.iterationStart,direction:t.direction,easing:t.easing,fill:t.fill});made.push([n,o])})});
made.forEach(function(p){var n=p[0],o=p[1];n.playbackRate=o.playbackRate;if(o.playState==='paused'){n.pause();n.currentTime=o.currentTime}else{n.startTime=o.startTime}});
gp.style.animation='none'}

function grow(p){if(p._omgr)return;p._omgr=1;var G=12,st=p.style;var l=parseFloat(st.left),t=parseFloat(st.top),w=parseFloat(st.width),h=parseFloat(st.height);if(!isFinite(l)||!isFinite(t)||!isFinite(w)||!isFinite(h))return;
[].slice.call(p.children).forEach(function(c){var cs=c.style;if(/^0(px)?$/.test((cs.inset||'').trim())){cs.inset=G+'px';return}var cl=parseFloat(cs.left),ct=parseFloat(cs.top);if(isFinite(cl))cs.left=(cl+G)+'px';if(isFinite(ct))cs.top=(ct+G)+'px'});
st.left=(l-G)+'px';st.top=(t-G)+'px';st.width=(w+2*G)+'px';st.height=(h+2*G)+'px'}
var VS=[],fc=0;function scan(){var set=new Set();[].slice.call(box.querySelectorAll('*')).forEach(function(e){var st=e.getAttribute('style')||'';if(!/radial-gradient/.test(st))return;var mw=st.match(/width:\s*([\d.]+)px/),mh=st.match(/height:\s*([\d.]+)px/);if(!mw||!mh)return;var w=+mw[1];if(w<4||w>34||Math.abs(w-(+mh[1]))>1)return;var p=e.parentElement;if(p&&p!==box&&p.parentElement&&p.parentElement!==box&&!(typeof p.className==='string'&&p.className))set.add(p)});VS=Array.from(set).filter(function(p){for(var a=p.parentElement,i=0;i<3&&a&&a!==box;i++,a=a.parentElement){if(set.has(a))return false}return true})}scan();
function local(x){var cs=getComputedStyle(x),L=new DOMMatrix().translate(x.offsetParent===x.parentElement||cs.position!=='static'?x.offsetLeft:0,x.offsetParent===x.parentElement||cs.position!=='static'?x.offsetTop:0);
var par=x.parentElement,pcs=par?getComputedStyle(par):null;
if(pcs&&pcs.perspective!=='none'){var d=parseFloat(pcs.perspective),po=pcs.perspectiveOrigin.split(' ').map(parseFloat),P=new DOMMatrix();P.m34=-1/d;L=new DOMMatrix().translate(po[0],po[1]).multiply(P).multiply(new DOMMatrix().translate(-po[0],-po[1])).multiply(L)}
var t=x._omb?null:cs.transform;if(t&&t!=='none'){var o=cs.transformOrigin.split(' ').map(parseFloat);L=L.translate(o[0],o[1],o[2]||0).multiply(new DOMMatrix(t)).translate(-o[0],-o[1],-(o[2]||0))}return L}
function full(x,cc){var m=cc.get(x);if(m)return m;var p=x.parentElement;m=(p&&p!==box)?full(p,cc).multiply(local(x)):local(x);cc.set(x,m);return m}
function proj(M,X){var p=M.transformPoint(new DOMPoint(X[0],X[1],X[2],1));return [p.x/p.w,p.y/p.w]}
window.__omBoardN=function(){return VS.length};
window.__omBoard=function(){if(++fc%90===0)scan();var cc=new Map(),W=[];
VS.forEach(function(p){if(!p.isConnected)return;var vis=true;try{if(p.checkVisibility)vis=p.checkVisibility({opacityProperty:true,visibilityProperty:true})}catch(_){}
if(!vis)return;grow(p);if(!p._omgd){var g=p.parentElement,ok=true;for(var i=0;i<4&&g&&g!==box;i++,g=g.parentElement){unflat(g);if(!g._omu)ok=false}if(ok)p._omgd=1}var MP=full(p.parentElement,cc);var cx=p.offsetLeft+p.offsetWidth/2,cy=p.offsetTop+p.offsetHeight/2;
var f0=proj(MP,[cx,cy,0]),fx=proj(MP,[cx+1,cy,0]),fy=proj(MP,[cx,cy+1,0]),fz=proj(MP,[cx,cy,1]);
var J=[[fx[0]-f0[0],fy[0]-f0[0],fz[0]-f0[0]],[fx[1]-f0[1],fy[1]-f0[1],fz[1]-f0[1]]];
var a=J[0][0]*J[0][0]+J[0][1]*J[0][1]+J[0][2]*J[0][2],b=J[0][0]*J[1][0]+J[0][1]*J[1][1]+J[0][2]*J[1][2],c=J[1][0]*J[1][0]+J[1][1]*J[1][1]+J[1][2]*J[1][2];
var det=a*c-b*b;if(!(det>1e-14))return;var tr=a+c,s=Math.sqrt(Math.sqrt(det));// geometric mean of the two singular values keeps the area
var ia=c/det,ib=-b/det,ic=a/det;// (J J^T)^-1
var u=[0,1,2].map(function(k){return (J[0][k]*ia+J[1][k]*ib)*s}),v=[0,1,2].map(function(k){return (J[0][k]*ib+J[1][k]*ic)*s});
var lu=Math.hypot(u[0],u[1],u[2]);var n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];var ln=Math.hypot(n[0],n[1],n[2])||1;n=n.map(function(q){return q/ln*lu});
var f=function(q){return (Math.abs(q)<1e-7?0:q).toFixed(6)};
var val='matrix3d('+[u[0],u[1],u[2],0,v[0],v[1],v[2],0,n[0],n[1],n[2],0,0,0,0,1].map(f).join(',')+')';W.push([p,val])});
W.forEach(function(w){if(w[0]._omv!==w[1]){w[0]._omv=w[1];w[0]._omb=1;w[0].style.transform=w[1]}})};
})();
