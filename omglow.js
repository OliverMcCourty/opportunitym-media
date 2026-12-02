(function(){var box=document.querySelector('.om-artbox');if(!box)return;
// Glows drawn as box-shadow get cut square by the browser's 3D layers. Give each glowing element
// a soft round glow layer of its own, sized to hold the whole glow, that moves and fades with it.
var P=[],fc=0;
function parseShadow(st){var m=st.match(/box-shadow:\s*0(?:px)?\s+0(?:px)?\s+([\d.]+)px(?:\s+([\d.]+)px)?\s+(rgba?\([^)]*\))/);return m?{b:+m[1],s:m[2]?+m[2]:0,c:m[3]}:null}
function rgbaParts(c){var v=c.match(/[\d.]+/g)||[];return [+v[0]||255,+v[1]||222,+v[2]||95,v[3]!=null?+v[3]:1]}
[].slice.call(box.querySelectorAll('*')).forEach(function(e){var st=e.getAttribute('style')||'';if(!/box-shadow/.test(st))return;var sh=parseShadow(st);if(!sh)return;var c=rgbaParts(sh.c);if(!(c[0]>200&&c[2]<180))return;
var mw=st.match(/width:\s*([\d.]+)px/);if(!mw)return;var w=+mw[1];if(w<3||w>40)return;if(!/border-radius:\s*50%/.test(st))return;if(/border:\s*[\d.]+px solid/.test(st)&&!/gradient/.test(st))return;P.push({e:e,sh:sh,c:c,w:w})});
function read(o){var e=o.e;o.p=e.parentElement;var cs=getComputedStyle(e);if(cs.display==='none'){o.p=null;return}o.cop=cs.opacity;
o.anim=['Name','Duration','TimingFunction','Delay','IterationCount','Direction','FillMode','PlayState'].map(function(k){return cs['animation'+k]});
var st=e.style;o.op=st.opacity||'';o.tf=st.transform||'';o.L=parseFloat(st.left);o.T=parseFloat(st.top);if(!(isFinite(o.L)&&isFinite(o.T))){o.L=e.offsetLeft;o.T=e.offsetTop}}
function write(o){var e=o.e,p=o.p;if(!p)return;var G=o.sh.b+o.sh.s+2,W=o.w+2*G,r0=(o.w/2)/(W/2)*100,c=o.c,a=c[3];
var col=function(k){return 'rgba('+c[0]+','+c[1]+','+c[2]+','+(a*k).toFixed(3)+')'};var g=document.createElement('div');
g.style.cssText='position:absolute;left:'+(o.L-G)+'px;top:'+(o.T-G)+'px;width:'+W+'px;height:'+W+'px;border-radius:50%;pointer-events:none;background:radial-gradient(closest-side,'+col(1)+' 0%,'+col(1)+' '+r0.toFixed(1)+'%,'+col(0.45)+' '+(r0+(100-r0)*0.35).toFixed(1)+'%,'+col(0.12)+' '+(r0+(100-r0)*0.7).toFixed(1)+'%,'+col(0)+' 100%);transform-origin:50% 50%';
if(o.op)g.style.opacity=o.op;else if(o.anim[0]==='none'&&o.cop!=='1')g.style.opacity=o.cop;if(o.tf)g.style.transform=o.tf;if(o.anim[0]&&o.anim[0]!=='none'){var K=['Name','Duration','TimingFunction','Delay','IterationCount','Direction','FillMode','PlayState'];K.forEach(function(k,i){g.style['animation'+k]=o.anim[i]})}
p.insertBefore(g,e);e.style.boxShadow='none';e._omg=g;
}
window.__omGlow=function(){if(!P.length)return;P.forEach(read);P.forEach(write);P=[]};
window.__omGlow();
})();
