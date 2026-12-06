/* OctoMaths : la mascotte (pieuvre cartoon animée), dessinée en SVG et injectée dans le logo, les en-têtes et le pied de page */
(function(){
/* tentacules : [chemin, sens de l'ondulation] */
const T=[
 ['M32 66C22 80 12 86 9 97C7 104 14 109 19 103',-1],
 ['M42 72C37 86 30 97 32 107C33 114 41 114 40 107',-1],
 ['M53 75C52 89 47 100 51 110C54 116 61 112 58 107',-1],
 ['M67 75C68 89 73 100 69 110C66 116 59 112 62 107',1],
 ['M78 72C83 86 90 97 88 107C87 114 79 114 80 107',1],
 ['M88 66C98 80 108 86 111 97C113 104 106 109 101 103',1]];
/* la pieuvre, dans une boîte 120 × 120 ; mood : 'happy' (sourire) ou 'wow' (bouche ronde) */
const body=(mood='happy',flat=false)=>{
 const C=flat?'#ff9fc6':'var(--octo)',K=flat?'#1d1d35':'var(--line)',W=flat?'#fff':'#fff';
 const tent=T.map(([d,s],i)=>`<g class="tt" style="--r:${s*7}deg;animation-delay:${-i*.37}s"><path d="${d}" stroke="${K}" stroke-width="13"/><path d="${d}" stroke="${C}" stroke-width="7.5"/></g>`).join('');
 const mouth=mood==='wow'?`<ellipse cx="60" cy="63" rx="4" ry="5" fill="${K}"/>`:`<path d="M52 61q8 8 16 0" stroke="${K}" stroke-width="3" fill="none"/>`;
 return `<g class="octo-in"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${tent}</g>
<path d="M22 58C20 29 38 8 60 8S100 29 98 58C97 71 84 78 60 78S23 71 22 58Z" fill="${C}" stroke="${K}" stroke-width="3.5"/>
<path d="M34 34q6-15 20-19" stroke="${W}" stroke-opacity=".55" stroke-width="4" fill="none" stroke-linecap="round"/>
<circle cx="79" cy="24" r="3.2" fill="${W}" fill-opacity=".45"/><circle cx="87" cy="33" r="2" fill="${W}" fill-opacity=".45"/><circle cx="30" cy="48" r="2.2" fill="${W}" fill-opacity=".4"/>
<g class="eye"><ellipse cx="47" cy="45" rx="8.5" ry="10.5" fill="${W}" stroke="${K}" stroke-width="3"/><circle class="pup" cx="49" cy="47" r="4.6" fill="${K}"/><circle cx="51" cy="44.5" r="1.7" fill="${W}"/></g>
<g class="eye"><ellipse cx="73" cy="45" rx="8.5" ry="10.5" fill="${W}" stroke="${K}" stroke-width="3"/><circle class="pup" cx="75" cy="47" r="4.6" fill="${K}"/><circle cx="77" cy="44.5" r="1.7" fill="${W}"/></g>
<ellipse cx="35" cy="59" rx="5.5" ry="3.2" fill="#ff6f9f" fill-opacity=".55"/><ellipse cx="85" cy="59" rx="5.5" ry="3.2" fill="#ff6f9f" fill-opacity=".55"/>${mouth}</g>`};
const octo=(x,y,s,mood)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="octo">${body(mood)}</g></g>`;
const bub=(x,y,r,d)=>`<circle class="bub" cx="${x}" cy="${y}" r="${r}" fill="var(--card)" stroke="var(--line)" stroke-width="2.5" style="animation-delay:${d}s"/>`;
const G=s=>`<g fill="none" stroke="var(--line)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
/* une scène par rubrique : la pieuvre et ses accessoires */
const SC={
 accueil:`${G(`<use href="#d-star" x="14" y="10"/><use href="#d-star" x="196" y="128" transform="scale(.8) translate(46 30)"/><g class="bob"><use href="#d-pi" x="4" y="92" transform="scale(.8) translate(0 20)"/></g>`)}${octo(62,4,1.22)}${G(`<g class="prop"><use href="#d-pencil" x="150" y="70" transform="scale(.62) translate(150 70)"/></g>`)}${bub(40,62,5,0)}${bub(52,40,3.5,-1.4)}${bub(212,40,4,-2.3)}`,
 cours:`${G(`<use href="#d-star" x="8" y="6"/>`)}${octo(80,0,1.13)}${G(`<g class="prop"><use href="#d-book" x="0" y="0" transform="translate(6 62) scale(.72)"/></g>`)}${bub(206,26,4,-.8)}${bub(64,20,3,-2)}`,
 exercices:`${G(`<use href="#d-star" x="196" y="110"/>`)}${octo(78,0,1.13)}${G(`<g class="prop"><use href="#d-paper" x="0" y="0" transform="translate(14 48) scale(.82)"/></g>`)}${bub(214,30,4,-.5)}${bub(70,16,3,-1.7)}`,
 forum:`${G(`<g class="bob"><use href="#d-bub1" x="0" y="0" transform="translate(2 14) scale(.86)"/></g><use href="#d-star" x="198" y="118"/>`)}${octo(92,4,1.1,'wow')}${bub(210,28,4,-1)}`,
 fiches:`${G(`<use href="#d-star" x="8" y="6"/>`)}${octo(84,2,1.12)}${G(`<g class="prop"><use href="#d-cards" x="0" y="0" transform="translate(4 52) scale(.78)"/></g>`)}${bub(212,30,4,-.4)}`,
};
document.querySelectorAll('svg.doodle[data-octo]').forEach(el=>{const k=el.dataset.octo;if(SC[k]){el.setAttribute('viewBox','0 0 230 160');el.innerHTML=SC[k]}});
document.querySelectorAll('[data-octo-icon]').forEach(el=>{el.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true"><g class="octo">${body(el.dataset.octoIcon||'happy')}</g></svg>`});
/* favicon (couleurs fixes, sans animation) */
const fav=document.createElement('link');fav.rel='icon';fav.href='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${body('happy',true)}</svg>`);document.head.appendChild(fav);
/* les yeux suivent le pointeur (souris), sauf si l'utilisateur limite les animations */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(pointer:fine)').matches){let raf=0;addEventListener('pointermove',e=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;document.querySelectorAll('.octo').forEach(o=>{const r=o.getBoundingClientRect();if(!r.width)return;const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height*.4),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/300)*2.4;o.style.setProperty('--px',(dx/d*k).toFixed(2)+'px');o.style.setProperty('--py',(dy/d*k).toFixed(2)+'px')})})},{passive:true})}
window.PC_OCTO={body};
})();
