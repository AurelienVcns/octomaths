/* OctoMaths : problèmes longs type bac, un par chapitre (au moins) */
(function(){
const EX=window.PC_EX,CO=window.PC_COURS;if(!EX||!CO)return;
const L=String.raw;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const NZ=(a,b)=>{let v=0;while(!v)v=R(a,b);return v};
const pk=a=>a[Math.floor(Math.random()*a.length)];
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const P=n=>(''+n).startsWith('-')?'('+n+')':''+n;
const cf=a=>{a=''+a;return a==='1'?'':a==='-1'?'-':a};
const st=(n,m='')=>n===0?'':(n<0?' - ':' + ')+(Math.abs(n)===1&&m?'':Math.abs(n))+m;
const fr=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;if(d===1)return ''+n;return (n<0?'-':'')+'\\frac{'+Math.abs(n)+'}{'+d+'}'};
const poly=(cs,v='x')=>{let s='';const deg=cs.length-1;cs.forEach((c,i)=>{const[n,d]=Array.isArray(c)?c:[c,1];if(!n)return;const p=deg-i,neg=(n<0)!==(d<0);let a=fr(Math.abs(n),Math.abs(d));if(p>0&&a==='1')a='';const t=a+(p===0?'':p===1?v:v+'^{'+p+'}');s+=s?(neg?' - ':' + ')+t:(neg?'-':'')+t});return s||'0'};
const sq=n=>{let k=1;for(let i=Math.floor(Math.sqrt(n));i>1;i--)if(n%(i*i)===0){k=i;break}const r=n/(k*k);return r===1?''+k:(k===1?'':k)+'\\sqrt{'+r+'}'};
const fpi=(N,D)=>{if(!N)return '0';const g=gcd(N,D);N/=g;D/=g;const s=N<0?'-':'',a=Math.abs(N),num=a===1?'\\pi':a+'\\pi';return D===1?s+num:s+'\\frac{'+num+'}{'+D+'}'};
const binom=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const dm=x=>String(+(+x).toFixed(4)).replace('.','{,}');
const r2=x=>Math.round(x*100)/100,r3=x=>Math.round(x*1000)/1000;
const stab=(xs,rows)=>'<div class="scroll"><table class="tv"><tr><th>$x$</th>'+xs.map((x,i)=>(i?'<td></td>':'')+'<td>$'+x+'$</td>').join('')+'</tr>'+rows.map(([lab,cells])=>'<tr><th>$'+lab+'$</th>'+cells.map(c=>'<td>'+(c===''?'':'$'+c+'$')+'</td>').join('')+'</tr>').join('')+'</table></div>';
const tbl=(head,rows)=>'<div class="scroll"><table class="tv"><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map((c,i)=>i?'<td>'+c+'</td>':'<th>'+c+'</th>').join('')+'</tr>').join('')+'</table></div>';
const fac=n=>{const f=[];let m=n;for(let p=2;p*p<=m;p++){let e=0;while(m%p===0){m/=p;e++}if(e)f.push(e>1?p+'^{'+e+'}':''+p)}if(m>1)f.push(''+m);return f.join(' \\times ')};
const itv=(a,b,lo,hi)=>'\\left'+(lo?'[':']')+a+'\\,;'+b+'\\right'+(hi?']':'[');
const lin=(cs,vs)=>{let s='';cs.forEach((c,i)=>{if(!c)return;const v=vs[i]||'';if(!s)s=(v?cf(c):''+c)+v;else s+=st(c,v)});return s||'0'};
const par=(x0,k)=>x0===0?(k===0?'0':cf(k)+'s'):x0+st(k,'s');
const sqv=(v,c)=>c===0?v+'^2':'('+poly([1,-c],v)+')^2';
const ee=x=>x===0?'1':x===1?'e':'e^{'+x+'}';
const fx=n=>n?(n<0?' - ':' + ')+'\\frac{'+Math.abs(n)+'}{x}':'';
const pct=x=>dm(Math.round(x*1000)/10)+'\\,\\%';

const B=[
/* ================= SECONDE ================= */
{id:'b_s_arith',ch:'s-nombres',n:'Problème : bouquets et PGCD',f(){const g=pk([6,8,10,12,14,15,18,20,24]);let x,y;do{x=R(2,9);y=R(2,9)}while(x===y||gcd(x,y)!==1);const a=g*x,b=g*y;
 return{q:`Un fleuriste dispose de ${a} roses et de ${b} tulipes. Il veut composer le plus grand nombre possible de bouquets identiques en utilisant toutes ses fleurs.`,h:'Le nombre de bouquets doit diviser à la fois le nombre de roses et le nombre de tulipes.',parts:[
 {q:L`Décomposer $${a}$ et $${b}$ en produits de facteurs premiers.`,s:[L`On divise successivement par les nombres premiers $2$, $3$, $5$, $7$… tant que c'est possible.`],a:L`$${a}=${fac(a)}$ et $${b}=${fac(b)}$`},
 {q:'Combien de bouquets peut-il composer au maximum ?',s:[L`Le nombre de bouquets est un diviseur commun de $${a}$ et $${b}$ : on cherche le plus grand.`,L`On garde les facteurs premiers communs, avec le plus petit exposant : $\mathrm{PGCD}(${a}\,;${b})=${g}$.`],a:`${g} bouquets`},
 {q:'Quelle est la composition de chaque bouquet ?',s:[L`$${a}\div ${g}=${x}$ et $${b}\div ${g}=${y}$.`],a:`${x} roses et ${y} tulipes par bouquet`},
 {q:L`Écrire la fraction $\frac{${a}}{${b}}$ sous forme irréductible.`,s:[L`On divise le numérateur et le dénominateur par leur PGCD, $${g}$.`],a:L`$\frac{${a}}{${b}}=\frac{${x}}{${y}}$`}]}}},

{id:'b_s_abs',ch:'s-reels',n:'Problème : distance, intervalles et valeur absolue',f(){const c=R(-5,5),r=R(1,6),k=R(1,2*r-1),m=R(1,5),lo=c-r,hi=c+r,j1=hi-k,j2=hi+m,ax=c===0?'|x|':L`|x${st(-c)}|`;
 return{q:L`On note $I$ l'ensemble des réels $x$ tels que $${ax}\leq ${r}$, et $J=${itv(j1,j2,0,0)}$.`,h:L`$|x-a|$ est la distance entre les réels $x$ et $a$ sur la droite graduée.`,parts:[
 {q:L`Résoudre l'équation $${ax}=${r}$.`,s:[L`$${ax}$ est la distance entre $x$ et $${c}$. Elle vaut $${r}$ pour $x=${c}-${r}$ ou $x=${c}+${r}$.`],a:L`$S=\{${lo}\,;${hi}\}$`},
 {q:L`Écrire $I$ sous forme d'intervalle.`,s:[L`Les réels à distance au plus $${r}$ de $${c}$ sont compris entre $${lo}$ et $${hi}$, bornes comprises.`],a:L`$I=${itv(lo,hi,1,1)}$`},
 {q:L`Déterminer $I\cap J$ et $I\cup J$.`,s:[L`On place les deux intervalles sur une droite graduée : $${lo}\lt ${j1}\lt ${hi}\lt ${j2}$.`,L`L'intersection contient les réels communs, la réunion ceux qui sont dans l'un ou l'autre.`],a:L`$I\cap J=${itv(j1,hi,0,1)}$ et $I\cup J=${itv(lo,j2,1,0)}$`},
 {q:L`Résoudre l'inéquation $${ax}\gt ${r}$.`,s:[L`On cherche les réels à distance strictement plus grande que $${r}$ de $${c}$ : ils sont en dehors de $I$.`],a:L`$S=\left]-\infty\,;${lo}\right[\cup\left]${hi}\,;+\infty\right[$`}]}}},

{id:'b_s_calc',ch:'s-calcul',n:'Problème : choisir la bonne forme',f(){let a,c,b,d;do{a=R(1,4);c=R(1,4);b=NZ(-6,6);d=NZ(-6,6)}while(a===c||a*b===c*d);
 const A2=a*a-c*c,A1=2*(a*b-c*d),A0=b*b-d*d,F1=poly([a-c,b-d]),F2=poly([a+c,b+d]);
 return{q:L`Soit $A(x)=(${poly([a,b])})^2-(${poly([c,d])})^2$ pour tout réel $x$.`,h:L`Identités remarquables : $(u+v)^2=u^2+2uv+v^2$ et $u^2-v^2=(u-v)(u+v)$.`,parts:[
 {q:L`Développer et réduire $A(x)$.`,s:[L`$(${poly([a,b])})^2=${poly([a*a,2*a*b,b*b])}$ et $(${poly([c,d])})^2=${poly([c*c,2*c*d,d*d])}$.`,L`On soustrait terme à terme.`],a:L`$A(x)=${poly([A2,A1,A0])}$`},
 {q:L`Factoriser $A(x)$.`,s:[L`On reconnaît $u^2-v^2$ avec $u=${poly([a,b])}$ et $v=${poly([c,d])}$.`,L`$A(x)=\left[(${poly([a,b])})-(${poly([c,d])})\right]\left[(${poly([a,b])})+(${poly([c,d])})\right]$.`],a:L`$A(x)=(${F1})(${F2})$`},
 {q:L`Résoudre $A(x)=0$ en choisissant la forme la plus adaptée.`,s:['La forme factorisée donne une équation produit nul : un produit est nul si et seulement si l’un de ses facteurs est nul.',L`$${F1}=0 \iff x=${fr(d-b,a-c)}$ et $${F2}=0\iff x=${fr(-(b+d),a+c)}$.`],a:L`$S=\left\{${fr(d-b,a-c)}\,;${fr(-(b+d),a+c)}\right\}$`},
 {q:L`Résoudre $A(x)=${A0}$.`,s:[L`Avec la forme développée : $${poly([A2,A1,0])}=0$, soit $x(${poly([A2,A1])})=0$.`,L`Donc $x=0$ ou $x=${fr(-A1,A2)}$.`],a:L`$S=\left\{0\,;${fr(-A1,A2)}\right\}$`}]}}},

{id:'b_s_signe',ch:'s-equations',n:'Problème : tableau de signes et quotient',f(){let a,b,c,d;do{a=R(1,3);b=NZ(-9,9);c=pk([-3,-2,-1,1,2,3]);d=NZ(-9,9)}while(b*c===d*a);
 const v1=-b/a,v2=-d/c,S1=fr(-b,a),S2=fr(-d,c),firstIs1=v1<v2,M1=firstIs1?S1:S2,M2=firstIs1?S2:S1,out=c>0?'+':'-',inn=c>0?'-':'+';
 const row=(lead,isFirst)=>{const bf=lead>0?'-':'+',af=lead>0?'+':'-';return isFirst?['',bf,'0',af,'',af,'']:['',bf,'',bf,'0',af,'']};
 const tab=stab(['-\\infty',M1,M2,'+\\infty'],[[poly([a,b]),row(1,firstIs1)],[poly([c,d]),row(c,!firstIs1)],['P(x)',['',out,'0',inn,'0',out,'']]]);
 const neg=out==='-'?L`\left]-\infty\,;${M1}\right[\cup\left]${M2}\,;+\infty\right[`:itv(M1,M2,0,0);
 const qsol=out==='+'?L`\left]-\infty\,;${M1}\right${firstIs1?']':'['}\cup\left${firstIs1?']':'['}${M2}\,;+\infty\right[`:itv(M1,M2,firstIs1,!firstIs1);
 return{q:L`On pose $P(x)=(${poly([a,b])})(${poly([c,d])})$ et $Q(x)=\dfrac{${poly([a,b])}}{${poly([c,d])}}$.`,h:'Une expression affine mx + p change de signe en sa racine : elle a le signe de m à droite de la racine.',parts:[
 {q:L`Résoudre l'équation $P(x)=0$.`,s:['Équation produit nul : l’un des facteurs est nul.',L`$${poly([a,b])}=0\iff x=${S1}$ ; $${poly([c,d])}=0\iff x=${S2}$.`],a:L`$S=\left\{${M1}\,;${M2}\right\}$`},
 {q:L`Dresser le tableau de signes de $P(x)$.`,s:['On étudie le signe de chaque facteur, puis on applique la règle des signes.'+tab],a:L`$P(x)$ est du signe ${out==='+'?'+':'−'} à l'extérieur des racines`},
 {q:L`Résoudre l'inéquation $P(x)\lt 0$.`,s:['On lit dans la dernière ligne du tableau les intervalles où le signe est −.'],a:L`$S=${neg}$`},
 {q:L`Résoudre l'inéquation $Q(x)\geq 0$.`,s:[L`$Q(x)$ a le même signe que $P(x)$, mais $${S2}$ est une valeur interdite (le dénominateur s'y annule) : elle est exclue.`,L`En $${S1}$, $Q$ s'annule : cette valeur est incluse.`],a:L`$S=${out==='+'?qsol:itv(M1,M2,firstIs1,!firstIs1)}$`}]}}},

{id:'b_s_vec',ch:'s-vecteurs',n:'Problème : parallélogramme et colinéarité',f(){let xa,ya,xb,yb,xc,yc;do{xa=R(-5,5);ya=R(-5,5);xb=R(-5,5);yb=R(-5,5);xc=R(-5,5);yc=R(-5,5)}while((xb-xa)*(yc-ya)-(yb-ya)*(xc-xa)===0);
 const ok=Math.random()<.5,xd=xa+xc-xb+(ok?0:pk([1,-1])),yd=ya+yc-yb,ux=xb-xa,uy=yb-ya,dx=xc-xd,dy=yc-yd,k=pk([2,3,-1,-2]),al=Math.random()<.5,xf=xa+k*ux,yf=ya+k*uy+(al?0:1),fx=xf-xa,fy=yf-ya,det=ux*fy-uy*fx;
 return{q:L`Dans un repère, on donne $A(${xa}\,;${ya})$, $B(${xb}\,;${yb})$, $C(${xc}\,;${yc})$, $D(${xd}\,;${yd})$ et $F(${xf}\,;${yf})$.`,h:L`$ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB}=\overrightarrow{DC}$.`,parts:[
 {q:L`Calculer les coordonnées de $\overrightarrow{AB}$ et de $\overrightarrow{DC}$.`,s:[L`$\overrightarrow{AB}(x_B-x_A\,;y_B-y_A)$ et $\overrightarrow{DC}(x_C-x_D\,;y_C-y_D)$.`],a:L`$\overrightarrow{AB}(${ux}\,;${uy})$ et $\overrightarrow{DC}(${dx}\,;${dy})$`},
 {q:L`Le quadrilatère $ABCD$ est-il un parallélogramme ?`,s:[ok?L`Les vecteurs ont les mêmes coordonnées, donc $\overrightarrow{AB}=\overrightarrow{DC}$.`:L`Les coordonnées diffèrent, donc $\overrightarrow{AB}\neq\overrightarrow{DC}$.`],a:ok?'Oui, ABCD est un parallélogramme.':'Non, ABCD n’est pas un parallélogramme.'},
 {q:L`Déterminer les coordonnées du point $E$ tel que $ABCE$ soit un parallélogramme, puis celles de son centre $K$.`,s:[L`$\overrightarrow{AB}=\overrightarrow{EC}$ donne $x_E=x_C-${P(ux)}$ et $y_E=y_C-${P(uy)}$.`,L`Le centre est le milieu des diagonales, par exemple de $[AC]$ : $K\left(\frac{x_A+x_C}{2}\,;\frac{y_A+y_C}{2}\right)$.`],a:L`$E(${xa+xc-xb}\,;${ya+yc-yb})$ et $K\left(${fr(xa+xc,2)}\,;${fr(ya+yc,2)}\right)$`},
 {q:L`Les points $A$, $B$ et $F$ sont-ils alignés ?`,s:[L`$\overrightarrow{AF}(${fx}\,;${fy})$. On calcule le déterminant : $\det(\overrightarrow{AB},\overrightarrow{AF})=${ux}\times ${P(fy)}-${P(uy)}\times ${P(fx)}=${det}$.`,det===0?'Il est nul : les vecteurs sont colinéaires.':'Il est non nul : les vecteurs ne sont pas colinéaires.'],a:det===0?'Oui, A, B et F sont alignés.':'Non, A, B et F ne sont pas alignés.'}]}}},

{id:'b_s_droites',ch:'s-droites',n:'Problème : droites parallèles et sécantes',f(){const xa=R(-4,4),m=NZ(-3,3),ya=R(-5,5),p=ya-m*xa,t=R(1,3),xb=xa+t,yb=ya+m*t;let xc,yc;do{xc=R(-4,4);yc=R(-6,6)}while(yc===m*xc+p);
 let m2;do{m2=NZ(-3,3)}while(m2===m);const x0=R(-4,4),p2=m*x0+p-m2*x0,pd=yc-m*xc;
 return{q:L`Dans un repère, on donne $A(${xa}\,;${ya})$, $B(${xb}\,;${yb})$, $C(${xc}\,;${yc})$ et la droite $\Delta : y=${poly([m2,p2])}$.`,h:'Deux droites sont parallèles si et seulement si elles ont le même coefficient directeur.',parts:[
 {q:L`Déterminer l'équation réduite de la droite $(AB)$.`,s:[L`$m=\frac{y_B-y_A}{x_B-x_A}=\frac{${yb-ya}}{${t}}=${m}$.`,L`$p=y_A-m\,x_A=${ya}-${P(m)}\times ${P(xa)}=${p}$.`],a:L`$(AB) : y=${poly([m,p])}$`},
 {q:L`Déterminer l'équation réduite de la droite $d$ parallèle à $(AB)$ passant par $C$.`,s:[L`$d$ a le même coefficient directeur $${m}$.`,L`$p'=y_C-${P(m)}\times ${P(xc)}=${pd}$.`],a:L`$d : y=${poly([m,pd])}$`},
 {q:L`Justifier que $(AB)$ et $\Delta$ sont sécantes et calculer les coordonnées de leur point d'intersection.`,s:[L`Les coefficients directeurs $${m}$ et $${m2}$ sont différents : les droites sont sécantes.`,L`On résout $${poly([m,p])}=${poly([m2,p2])}$, soit $${poly([m-m2,0])}=${p2-p}$, donc $x=${x0}$.`,L`$y=${m}\times ${P(x0)}${st(p)}=${m*x0+p}$.`],a:L`Le point d'intersection est $(${x0}\,;${m*x0+p})$`}]}}},

{id:'b_s_fonc',ch:'s-fonctions',n:'Problème : parabole et droite',f(){let r1,r2;do{r1=R(-4,4);r2=R(-4,5)}while(r2<=r1);const a=r1+r2,b=-r1*r2,k=R(2,6),t=R(-3,3),g=poly([a,b]);
 return{q:L`On considère les fonctions $f : x\mapsto x^2$ et $g : x\mapsto ${g}$ définies sur $\mathbb{R}$.`,h:'Pour comparer f et g, étudie le signe de f(x) − g(x).',parts:[
 {q:L`Calculer $f(${t})$ et $g(${t})$.`,s:[L`$f(${t})=${P(t)}^2=${t*t}$ et $g(${t})=${a}\times ${P(t)}${st(b)}=${a*t+b}$.`],a:L`$f(${t})=${t*t}$, $g(${t})=${a*t+b}$`},
 {q:L`Déterminer les antécédents de $${k*k}$ par $f$.`,s:[L`$x^2=${k*k}\iff x=${k}$ ou $x=-${k}$.`],a:L`$-${k}$ et $${k}$`},
 {q:L`Vérifier que $f(x)-g(x)=(${poly([1,-r1])})(${poly([1,-r2])})$, puis résoudre $f(x)=g(x)$.`,s:[L`$(${poly([1,-r1])})(${poly([1,-r2])})=${poly([1,-a,-b])}=x^2-(${g})$.`,'Produit nul : un des facteurs est nul.'],a:L`$S=\{${r1}\,;${r2}\}$`},
 {q:L`Résoudre $f(x)\leq g(x)$ et interpréter graphiquement.`,s:[L`$f(x)\leq g(x)\iff (${poly([1,-r1])})(${poly([1,-r2])})\leq 0$.`,L`Le produit est négatif entre les racines (tableau de signes).`],a:L`$S=[${r1}\,;${r2}]$ : la parabole est sous la droite sur cet intervalle`}]}}},

{id:'b_s_var',ch:'s-variations',n:'Problème : bénéfice maximal',f(){const a=pk([-1,-2]),al=R(3,9),be=R(30,90),k=R(1,al-1),B0=a*al*al+be;
 return{q:L`Une entreprise fabrique entre $0$ et $${2*al}$ centaines d'objets par jour. Son bénéfice, en centaines d'euros, est $B(x)=${poly([a,-2*a*al,a*al*al+be])}$ pour $x\in[0\,;${2*al}]$.`,h:L`Avec la forme canonique $a(x-\alpha)^2+\beta$ et $a\lt 0$, le maximum vaut $\beta$, atteint en $\alpha$.`,parts:[
 {q:L`Vérifier que $B(x)=${cf(a)}(${poly([1,-al])})^2+${be}$.`,s:[L`$${cf(a)}(${poly([1,-al])})^2+${be}=${cf(a)}(${poly([1,-2*al,al*al])})+${be}=${poly([a,-2*a*al,a*al*al+be])}$.`],a:'Les deux expressions sont égales.'},
 {q:'Dresser le tableau de variations de B sur son intervalle.',s:[L`$a=${a}\lt 0$ : $B$ croît sur $[0\,;${al}]$ puis décroît sur $[${al}\,;${2*al}]$.`+stab(['0',''+al,''+2*al],[['B',[''+B0,'\\nearrow',''+be,'\\searrow',''+B0]]])],a:L`Croissante sur $[0\,;${al}]$, décroissante sur $[${al}\,;${2*al}]$`},
 {q:'Quelle production maximise le bénéfice ? Quel est ce bénéfice ?',s:[L`Le maximum de $B$ est atteint en $x=${al}$ et vaut $B(${al})=${be}$.`],a:`${al} centaines d’objets, pour un bénéfice de ${be} centaines d’euros`},
 {q:L`Pour quelles productions le bénéfice est-il au moins égal à $${be+a*k*k}$ centaines d'euros ?`,s:[L`$B(x)\geq ${be+a*k*k}\iff ${a}(${poly([1,-al])})^2\geq ${a*k*k}\iff (${poly([1,-al])})^2\leq ${k*k}$ (on divise par $${a}\lt 0$ : le sens change).`,L`$\iff -${k}\leq ${poly([1,-al])}\leq ${k}\iff ${al-k}\leq x\leq ${al+k}$.`],a:L`$x\in[${al-k}\,;${al+k}]$`}]}}},

{id:'b_s_info',ch:'s-info',n:'Problème : hausses et baisses successives',f(){let t1,t2;do{t1=pk([10,20,25,30,40,50]);t2=pk([10,20,25,30])}while((100+t1)*(100-t2)===10000);const P0=R(2,20)*50,c1=1+t1/100,c2=1-t2/100,P1=P0*c1,P2=P1*c2,CM=c1*c2,tg=r2((CM-1)*100),tr=r2((1/CM-1)*100);
 return{q:`Un article coûte ${P0} €. Son prix augmente de ${t1} %, puis baisse de ${t2} %.`,h:'Augmenter de t % revient à multiplier par 1 + t/100 ; les coefficients multiplicateurs successifs se multiplient.',parts:[
 {q:'Calculer le prix après la hausse.',s:[L`Coefficient multiplicateur : $1+\frac{${t1}}{100}=${dm(c1)}$.`,L`$${P0}\times ${dm(c1)}=${dm(P1)}$.`],a:L`$${dm(P1)}$ €`},
 {q:'Calculer le prix final.',s:[L`Coefficient : $1-\frac{${t2}}{100}=${dm(c2)}$, et $${dm(P1)}\times ${dm(c2)}=${dm(P2)}$.`],a:L`$${dm(P2)}$ €`},
 {q:'Quel est le taux d’évolution global ?',s:[L`Coefficient global : $${dm(c1)}\times ${dm(c2)}=${dm(CM)}$.`,L`Taux : $${dm(CM)}-1=${dm(CM-1)}$, soit $${dm(tg)}\,\%$.`],a:tg>0?`Hausse globale de ${dm(tg).replace('{,}',',')} %`:`Baisse globale de ${dm(-tg).replace('{,}',',')} %`},
 {q:'Quel taux d’évolution faudrait-il appliquer au prix final pour retrouver le prix initial ? (arrondi à 0,01 %)',s:[L`Le coefficient réciproque est $\frac{1}{${dm(CM)}}\approx ${dm(r3(1/CM))}$ (à $10^{-3}$ près).`,L`Taux réciproque : $\frac{1}{${dm(CM)}}-1\approx ${dm(tr)}\,\%$.`],a:L`$${tr>0?'+':''}${dm(tr)}\,\%$ environ`}]}}},

{id:'b_s_stats',ch:'s-stats',n:'Problème : étude complète d’une série',f(){const v=Array.from({length:8},()=>R(4,20)),s=[...v].sort((a,b)=>a-b),sum=v.reduce((a,b)=>a+b),m=sum/8,med=(s[3]+s[4])/2,sd=Math.sqrt(v.reduce((a,x)=>a+(x-m)**2,0)/8);
 return{q:`Voici les notes sur 20 d’un groupe de 8 élèves : ${v.join(' ; ')}.`,h:'Commence par ranger les valeurs dans l’ordre croissant.',parts:[
 {q:'Calculer la moyenne de la série.',s:[L`Somme des notes : $${sum}$. Moyenne : $\bar x=\frac{${sum}}{8}=${dm(m)}$.`],a:L`$\bar x=${dm(m)}$`},
 {q:'Déterminer la médiane et les quartiles.',s:[L`Série rangée : $${s.join('\,;\,')}$.`,L`Effectif pair : la médiane est la moyenne des 4ᵉ et 5ᵉ valeurs, $\frac{${s[3]}+${s[4]}}{2}=${dm(med)}$.`,L`$\frac{8}{4}=2$ : $Q_1$ est la 2ᵉ valeur ; $\frac{3\times 8}{4}=6$ : $Q_3$ est la 6ᵉ valeur.`],a:L`$Me=${dm(med)}$, $Q_1=${s[1]}$, $Q_3=${s[5]}$`},
 {q:'Calculer l’étendue et l’écart interquartile.',s:[L`Étendue : $${s[7]}-${s[0]}=${s[7]-s[0]}$. Écart interquartile : $${s[5]}-${s[1]}=${s[5]-s[1]}$.`],a:L`Étendue $${s[7]-s[0]}$, écart interquartile $${s[5]-s[1]}$`},
 {q:'Calculer l’écart type (arrondi au centième). Que mesure-t-il ?',s:[L`$\sigma=\sqrt{\frac{1}{8}\sum (x_i-\bar x)^2}\approx ${dm(r2(sd))}$.`,'Il mesure la dispersion des notes autour de la moyenne.'],a:L`$\sigma\approx ${dm(r2(sd))}$`}]}}},

{id:'b_s_croise',ch:'s-croise',n:'Problème : tableau croisé d’effectifs',f(){const a=R(8,40),b=R(8,40),c=R(8,40),d=R(8,40),N=a+b+c+d;
 return{q:'Dans un lycée, on a interrogé des élèves sur la pratique d’un sport en club.'+tbl(['','Sport','Pas de sport','Total'],[['Filles',a,b,'…'],['Garçons',c,d,'…'],['Total','…','…','…']]),h:'Une fréquence conditionnelle se calcule en divisant par l’effectif de la sous-population, pas par l’effectif total.',parts:[
 {q:'Compléter les totaux du tableau.',s:['On additionne par ligne et par colonne.'],a:L`Filles $${a+b}$, garçons $${c+d}$, sport $${a+c}$, pas de sport $${b+d}$, total $${N}$`},
 {q:'Quelle est la fréquence des élèves pratiquant un sport parmi tous les élèves ? (fréquence marginale)',s:[L`$\frac{${a+c}}{${N}}\approx ${pct((a+c)/N)}$.`],a:L`$\approx ${pct((a+c)/N)}$`},
 {q:'Comparer la fréquence des sportifs parmi les filles et parmi les garçons.',s:[L`Parmi les filles : $\frac{${a}}{${a+b}}\approx ${pct(a/(a+b))}$.`,L`Parmi les garçons : $\frac{${c}}{${c+d}}\approx ${pct(c/(c+d))}$.`],a:a/(a+b)>c/(c+d)?'Les filles pratiquent proportionnellement plus.':a/(a+b)<c/(c+d)?'Les garçons pratiquent proportionnellement plus.':'Les proportions sont égales.'},
 {q:'Parmi les sportifs, quelle est la proportion de filles ?',s:[L`On divise par l'effectif des sportifs : $\frac{${a}}{${a+c}}\approx ${pct(a/(a+c))}$.`],a:L`$\approx ${pct(a/(a+c))}$`}]}}},

{id:'b_s_probas',ch:'s-probas',n:'Problème : arbre pondéré',f(){const p=R(2,8),q=R(1,9),r=R(1,9),pAB=p*q/100,pB=(p*q+(10-p)*r)/100,pBA=p*q/(p*q+(10-p)*r);
 return{q:L`On choisit un élève au hasard. On note $A$ : « il fait du sport en club » et $B$ : « il joue d'un instrument ». On sait que $P(A)=${dm(p/10)}$, $P_A(B)=${dm(q/10)}$ et $P_{\overline{A}}(B)=${dm(r/10)}$.`,h:'Sur un arbre pondéré, on multiplie le long d’une branche et on additionne les chemins qui mènent au même événement.',parts:[
 {q:'Construire l’arbre pondéré et compléter toutes ses probabilités.',s:[L`$P(\overline{A})=1-${dm(p/10)}=${dm(1-p/10)}$.`,L`$P_A(\overline{B})=${dm(1-q/10)}$ et $P_{\overline{A}}(\overline{B})=${dm(1-r/10)}$.`],a:L`$P(\overline A)=${dm(1-p/10)}$, $P_A(\overline B)=${dm(1-q/10)}$, $P_{\overline A}(\overline B)=${dm(1-r/10)}$`},
 {q:L`Calculer $P(A\cap B)$.`,s:[L`$P(A\cap B)=P(A)\times P_A(B)=${dm(p/10)}\times ${dm(q/10)}$.`],a:L`$P(A\cap B)=${dm(pAB)}$`},
 {q:L`Calculer $P(B)$.`,s:[L`Formule des probabilités totales : $P(B)=P(A\cap B)+P(\overline{A}\cap B)$.`,L`$=${dm(pAB)}+${dm(1-p/10)}\times ${dm(r/10)}=${dm(pB)}$.`],a:L`$P(B)=${dm(pB)}$`},
 {q:L`Un élève joue d'un instrument. Quelle est la probabilité qu'il fasse du sport en club ? (au millième)`,s:[L`$P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{${dm(pAB)}}{${dm(pB)}}$.`],a:L`$P_B(A)\approx ${dm(r3(pBA))}$`}]}}},

{id:'b_s_logique',ch:'s-logique',n:'Problème : algorithme et raisonnement',f(){const u0=R(1,10),r=R(2,7),S=R(30,80),n=Math.ceil((S-u0)/r),k=R(2,9);
 const code=`<pre><code>def seuil():\n    u = ${u0}\n    n = 0\n    while u &lt; ${S}:\n        u = u + ${r}\n        n = n + 1\n    return n</code></pre>`;
 return{q:'On considère la fonction Python suivante.'+code,h:'Fais tourner l’algorithme à la main en notant les valeurs de u et de n à chaque passage dans la boucle.',parts:[
 {q:L`Quelle suite les valeurs successives de $u$ forment-elles ?`,s:[L`On part de $${u0}$ et on ajoute $${r}$ à chaque étape.`],a:L`La suite arithmétique de premier terme $u_0=${u0}$ et de raison $${r}$ : $u_n=${u0}+${r}n$`},
 {q:'Quelle valeur la fonction renvoie-t-elle ? Que représente-t-elle ?',s:[L`La boucle s'arrête dès que $u\geq ${S}$, c'est-à-dire dès que $${u0}+${r}n\geq ${S}$.`,L`$n\geq \frac{${S-u0}}{${r}}\approx ${dm(r2((S-u0)/r))}$, donc le plus petit entier est $${n}$. Vérification : $u_{${n}}=${u0+r*n}$${n>0?L` et $u_{${n-1}}=${u0+r*(n-1)}$`:''}.`],a:L`Elle renvoie $${n}$ : le premier rang où la suite atteint ou dépasse $${S}$`},
 {q:L`La proposition « si $x^2=${k*k}$, alors $x=${k}$ » est-elle vraie ? Énoncer sa réciproque.`,s:[L`Contre-exemple : $x=-${k}$ vérifie $x^2=${k*k}$ mais $x\neq ${k}$.`,L`Réciproque : « si $x=${k}$, alors $x^2=${k*k}$ », qui est vraie.`],a:'La proposition est fausse ; sa réciproque est vraie.'},
 {q:'Démontrer que la somme de deux entiers impairs consécutifs est un multiple de 4.',s:[L`Deux impairs consécutifs s'écrivent $2m+1$ et $2m+3$ avec $m$ entier.`,L`Leur somme vaut $4m+4=4(m+1)$, et $m+1$ est entier.`],a:'La somme est bien un multiple de 4.'}]}}},

/* ================= PREMIÈRE ================= */
{id:'b_p_second',ch:'p-second',n:'Problème : étude complète d’un trinôme',f(){const a=pk([-2,-1,1,2]),r1=R(-6,3),r2=r1+2*R(1,4),b=-a*(r1+r2),c=a*r1*r2,D=b*b-4*a*c,al=(r1+r2)/2,be=-a*((r2-r1)/2)**2,o=a>0?'+':'-',i=a>0?'-':'+';
 return{q:L`Soit $f(x)=${poly([a,b,c])}$ pour tout réel $x$.`,h:'Un trinôme est du signe de a à l’extérieur de ses racines et du signe contraire entre elles.',parts:[
 {q:L`Calculer le discriminant et les racines de $f$.`,s:[L`$\Delta=b^2-4ac=${P(b)}^2-4\times ${P(a)}\times ${P(c)}=${D}\gt 0$, $\sqrt\Delta=${Math.sqrt(D)}$.`,L`$x_1=\frac{-b-\sqrt\Delta}{2a}$ et $x_2=\frac{-b+\sqrt\Delta}{2a}$.`],a:L`Racines $${r1}$ et $${r2}$`},
 {q:L`En déduire la forme factorisée de $f(x)$.`,s:[L`$f(x)=a(x-x_1)(x-x_2)$.`],a:L`$f(x)=${cf(a)}(${poly([1,-r1])})(${poly([1,-r2])})$`},
 {q:L`Dresser le tableau de signes de $f$ et résoudre $f(x)\gt 0$.`,s:[L`$a=${a}$ : signe ${o==='+'?'+':'−'} à l'extérieur des racines.`+stab(['-\\infty',''+r1,''+r2,'+\\infty'],[['f(x)',['',o,'0',i,'0',o,'']]])],a:L`$S=${a>0?L`\left]-\infty\,;${r1}\right[\cup\left]${r2}\,;+\infty\right[`:itv(r1,r2,0,0)}$`},
 {q:L`Donner la forme canonique de $f$ et en déduire son extremum.`,s:[L`$\alpha=-\frac{b}{2a}=${al}$ et $\beta=f(\alpha)=${be}$.`,a>0?L`$a\gt 0$ : la parabole est tournée vers le haut, $\beta$ est un minimum.`:L`$a\lt 0$ : la parabole est tournée vers le bas, $\beta$ est un maximum.`],a:L`$f(x)=${cf(a)}${sqv('x',al)}${st(be)}$ ; ${a>0?'minimum':'maximum'} $${be}$ atteint en $x=${al}$`}]}}},

{id:'b_p_suites',ch:'p-suites',n:'Problème : deux offres de salaire',f(){const u0=R(18,22)*100,r=R(3,8)*10,v0=u0-R(1,3)*100,q=pk([3,4,5]),Q=1+q/100;let n=0;while(v0*Q**n<=u0+r*n)n++;const S10=10*(2*u0+9*r)/2;
 return{q:`Une entreprise propose deux contrats. Contrat A : salaire mensuel de ${u0} € la première année, augmenté de ${r} € chaque année. Contrat B : ${v0} € la première année, augmenté de ${q} % chaque année. On note u_n et v_n les salaires mensuels de l’année n (n = 0 pour la première année).`.replace(/u_n et v_n/,'$u_n$ et $v_n$').replace('n = 0','$n=0$'),h:'Augmentation fixe : suite arithmétique ; augmentation en pourcentage : suite géométrique.',parts:[
 {q:L`Calculer $u_1$, $u_2$, $v_1$ et $v_2$.`,s:[L`$u_1=${u0}+${r}=${u0+r}$ et $u_2=${u0+2*r}$.`,L`$v_1=${v0}\times ${dm(Q)}=${dm(r2(v0*Q))}$ et $v_2=v_1\times ${dm(Q)}\approx ${dm(r2(v0*Q*Q))}$.`],a:L`$u_1=${u0+r}$, $u_2=${u0+2*r}$, $v_1=${dm(r2(v0*Q))}$, $v_2\approx ${dm(r2(v0*Q*Q))}$`},
 {q:L`Donner la nature de chaque suite et exprimer $u_n$ et $v_n$ en fonction de $n$.`,s:[L`$u_{n+1}=u_n+${r}$ : arithmétique de raison $${r}$.`,L`$v_{n+1}=${dm(Q)}\,v_n$ : géométrique de raison $${dm(Q)}$.`],a:L`$u_n=${u0}+${r}n$ et $v_n=${v0}\times ${dm(Q)}^n$`},
 {q:L`Calculer $u_0+u_1+\dots+u_9$. Que représente ce nombre ?`,s:[L`Somme de termes consécutifs d'une suite arithmétique : $\text{nombre de termes}\times\frac{\text{premier}+\text{dernier}}{2}$.`,L`$u_9=${u0+9*r}$, donc $S=10\times\frac{${u0}+${u0+9*r}}{2}=${S10}$.`],a:L`$S=${S10}$ : la somme des salaires mensuels des 10 premières années (contrat A)`},
 {q:L`À partir de quelle année le contrat B devient-il plus avantageux ?`,s:['On calcule les termes à la calculatrice (mode tableau) jusqu’à ce que v_n dépasse u_n.'.replace('v_n','$v_n$').replace('u_n','$u_n$'),L`$v_{${n-1}}\approx ${dm(r2(v0*Q**(n-1)))}\leq u_{${n-1}}=${u0+r*(n-1)}$ et $v_{${n}}\approx ${dm(r2(v0*Q**n))}\gt u_{${n}}=${u0+r*n}$.`],a:L`À partir de $n=${n}$, soit la ${n+1}ᵉ année`}]}}},

{id:'b_p_deriv',ch:'p-derivation',n:'Problème : fonction homographique et tangente',f(){let a,b,c;do{a=NZ(-3,3);b=R(-6,6);c=R(-5,5)}while(a*c-b===0);const D=a*c-b,x0=1-c,y0=a*x0+b,num=poly([a,b]),den=poly([1,c]);
 return{q:L`Soit $f(x)=\dfrac{${num}}{${den}}$.`,h:L`Dérivée d'un quotient : $\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}$.`,parts:[
 {q:L`Déterminer l'ensemble de définition de $f$.`,s:[L`Il faut $${den}\neq 0$, soit $x\neq ${-c}$.`],a:L`$D_f=\mathbb{R}\setminus\{${-c}\}$`},
 {q:L`Montrer que $f'(x)=\dfrac{${D}}{(${den})^2}$.`,s:[L`$u=${num}$, $u'=${a}$ ; $v=${den}$, $v'=1$.`,L`$f'(x)=\frac{${a}(${den})-(${num})}{(${den})^2}=\frac{${D}}{(${den})^2}$.`],a:L`$f'(x)=\dfrac{${D}}{(${den})^2}$`},
 {q:L`Étudier les variations de $f$.`,s:[L`Le carré est strictement positif, donc $f'(x)$ a le signe de $${D}$.`],a:L`$f$ est strictement ${D>0?'croissante':'décroissante'} sur $\left]-\infty\,;${-c}\right[$ et sur $\left]${-c}\,;+\infty\right[$`},
 {q:L`Déterminer l'équation de la tangente à la courbe au point d'abscisse $${x0}$.`,s:[L`$f(${x0})=\frac{${y0}}{1}=${y0}$ et $f'(${x0})=\frac{${D}}{1}=${D}$.`,L`$y=f'(${x0})(x-${P(x0)})+f(${x0})$.`],a:L`$y=${poly([D,y0-D*x0])}$`}]}}},

{id:'b_p_opt',ch:'p-variations',n:'Problème : boîte de volume maximal',f(){const k=R(2,6),Lc=6*k;
 return{q:L`Dans une plaque carrée de $${Lc}$ cm de côté, on découpe aux quatre coins un carré de côté $x$ cm, puis on replie pour former une boîte sans couvercle. On note $V(x)$ son volume en cm³.`,h:'La base de la boîte est un carré de côté (côté de la plaque − 2x), la hauteur est x.',parts:[
 {q:L`Justifier que $x\in\left]0\,;${3*k}\right[$ et que $V(x)=x(${poly([-2,Lc])})^2$.`,s:[L`La base a pour côté $${Lc}-2x$, qui doit être positif : $x\lt ${3*k}$.`,'Volume = aire de la base × hauteur.'],a:L`$V(x)=x(${poly([-2,Lc])})^2$`},
 {q:L`Développer $V(x)$ puis calculer $V'(x)$.`,s:[L`$V(x)=x(${poly([4,-4*Lc,Lc*Lc])})=${poly([4,-4*Lc,Lc*Lc,0])}$.`],a:L`$V'(x)=${poly([12,-8*Lc,Lc*Lc])}$`},
 {q:L`Étudier le signe de $V'(x)$ sur $\left]0\,;${3*k}\right[$.`,s:[L`$\Delta=${64*Lc*Lc}-${48*Lc*Lc}=${16*Lc*Lc}$, racines $\frac{${8*Lc}\pm ${4*Lc}}{24}$, soit $${k}$ et $${3*k}$.`,'Trinôme de coefficient 12 > 0 : positif à l’extérieur des racines.'],a:L`$V'(x)\gt 0$ sur $]0\,;${k}[$ et $V'(x)\lt 0$ sur $]${k}\,;${3*k}[$`},
 {q:'En déduire la valeur de x qui rend le volume maximal, et ce volume.',s:['V est croissante puis décroissante.'+stab(['0',''+k,''+3*k],[["V'(x)",['','+','0','-','']],['V',['','\\nearrow',''+16*k**3,'\\searrow','']]]),L`$V(${k})=${k}\times ${4*k}^2=${16*k**3}$.`],a:L`$x=${k}$ cm, volume maximal $${16*k**3}$ cm³`}]}}},

{id:'b_p_exp',ch:'p-exp',n:'Problème : étude d’une fonction avec exponentielle',f(){const a=pk([1,-1]),b=NZ(-4,4),x0=a===1?-1-b:b-1,fx=a===1?'-'+ee(x0):ee(x0),f=`(${poly([a,b])})e^{x}`,s1=a===1?['','-','0','+','']:['','+','0','-',''],s2=a===1?['','\\searrow',fx,'\\nearrow','']:['','\\nearrow',fx,'\\searrow',''];
 return{q:L`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=${f}$.`,h:L`$(uv)'=u'v+uv'$ et $(e^x)'=e^x$ ; une exponentielle est toujours strictement positive.`,parts:[
 {q:L`Résoudre $f(x)=0$.`,s:[L`$e^x\gt 0$, donc $f(x)=0\iff ${poly([a,b])}=0$.`],a:L`$S=\{${a===1?-b:b}\}$`},
 {q:L`Montrer que $f'(x)=(${poly([a,a+b])})e^{x}$.`,s:[L`$u=${poly([a,b])}$, $u'=${a}$, $v=v'=e^x$.`,L`$f'(x)=${cf(a)}e^x+(${poly([a,b])})e^x=(${poly([a,a+b])})e^x$.`],a:L`$f'(x)=(${poly([a,a+b])})e^{x}$`},
 {q:L`Dresser le tableau de variations de $f$.`,s:[L`$f'(x)$ a le signe de $${poly([a,a+b])}$, qui s'annule en $${x0}$.`,L`$f(${x0})=(${a*x0+b})e^{${x0}}=${fx}$.`+stab(['-\\infty',''+x0,'+\\infty'],[["f'(x)",s1],['f',s2]])],a:L`${a===1?'minimum':'maximum'} $${fx}$ en $x=${x0}$`},
 {q:L`Déterminer l'équation de la tangente à la courbe au point d'abscisse $0$.`,s:[L`$f(0)=${b}$ et $f'(0)=${a+b}$.`],a:L`$y=${poly([a+b,b])}$`}]}}},

{id:'b_p_ref',ch:'p-references',n:'Problème : parité, cube et racine',f(){let a,b,c,d;do{a=NZ(-3,3);b=NZ(-5,5);c=NZ(-3,3);d=NZ(-5,5)}while(a+b===0||c+d===0);const k=NZ(-4,4),s=R(2,9),h1=a+b+c+d,hm=-a-b+c+d;
 return{q:L`On pose $f(x)=${poly([a,0,b,0])}$, $g(x)=${poly([c,0,d])}$ et $h=f+g$, définies sur $\mathbb{R}$.`,h:L`Paire : $f(-x)=f(x)$ ; impaire : $f(-x)=-f(x)$, pour tout $x$ d'un ensemble symétrique.`,parts:[
 {q:L`Montrer que $f$ est impaire.`,s:[L`$\mathbb{R}$ est symétrique par rapport à $0$.`,L`$f(-x)=${a}(-x)^3${st(b)}(-x)=${poly([-a,0,-b,0])}=-f(x)$.`],a:L`$f$ est impaire : sa courbe est symétrique par rapport à l'origine`},
 {q:L`Montrer que $g$ est paire.`,s:[L`$g(-x)=${c}(-x)^2${st(d)}=${poly([c,0,d])}=g(x)$.`],a:L`$g$ est paire : sa courbe est symétrique par rapport à l'axe des ordonnées`},
 {q:L`Calculer $h(1)$ et $h(-1)$. La fonction $h$ est-elle paire ? impaire ?`,s:[L`$h(1)=${h1}$ et $h(-1)=${hm}$.`,L`$h(-1)\neq h(1)$ : pas paire. $h(-1)\neq -h(1)=${-h1}$ : pas impaire.`],a:L`$h$ n'est ni paire ni impaire`},
 {q:L`Résoudre $x^3=${k**3}$, puis $\sqrt{x}=${s}$.`,s:[L`La fonction cube est strictement croissante sur $\mathbb{R}$ : l'unique solution est $\sqrt[3]{${k**3}}=${k}$.`,L`$\sqrt x=${s}\iff x=${s}^2$ (avec $x\geq 0$).`],a:L`$x=${k}$ ; $x=${s*s}$`}]}}},

{id:'b_p_trigo',ch:'p-trigo',n:'Problème : cercle trigonométrique',f(){const T=pk([[1,6,'\\frac{\\sqrt3}{2}','\\frac12'],[1,4,'\\frac{\\sqrt2}{2}','\\frac{\\sqrt2}{2}'],[1,3,'\\frac12','\\frac{\\sqrt3}{2}'],[2,3,'-\\frac12','\\frac{\\sqrt3}{2}'],[3,4,'-\\frac{\\sqrt2}{2}','\\frac{\\sqrt2}{2}'],[5,6,'-\\frac{\\sqrt3}{2}','\\frac12']]),[n,d,co,si]=T,t=fpi(n,d),ng=s=>s.startsWith('-')?s.slice(1):'-'+s,k=R(1,4)*pk([1,-1]),N=n+2*k*d;
 return{q:L`On considère le réel $t=${t}$ et son point associé $M$ sur le cercle trigonométrique.`,h:L`$\cos(-x)=\cos x$, $\sin(-x)=-\sin x$, $\sin(\pi-x)=\sin x$.`,parts:[
 {q:L`Donner $\cos t$ et $\sin t$.`,s:['On lit les valeurs remarquables (cercle ou tableau du cours).'],a:L`$\cos t=${co}$ et $\sin t=${si}$`},
 {q:L`En déduire $\cos(-t)$, $\sin(-t)$ et $\sin(\pi-t)$.`,s:[L`Le point associé à $-t$ est le symétrique de $M$ par rapport à l'axe des abscisses.`],a:L`$\cos(-t)=${co}$, $\sin(-t)=${ng(si)}$, $\sin(\pi-t)=${si}$`},
 {q:L`Résoudre dans $]-\pi\,;\pi]$ l'équation $\cos x=${co}$.`,s:[L`Deux points du cercle ont pour abscisse $${co}$ : ceux associés à $t$ et $-t$.`],a:L`$S=\left\{-${t}\,;${t}\right\}$`},
 {q:L`Montrer que $${fpi(N,d)}$ a le même point associé que $t$.`,s:[L`$${fpi(N,d)}=${t}${k>0?'+':'-'}${fpi(2*Math.abs(k)*d,d)}=t${k>0?'+':'-'}${Math.abs(k)}\times 2\pi$.`,'Ajouter un multiple de 2π revient à faire des tours complets.'],a:L`Même point que $${t}$`}]}}},

{id:'b_p_ps',ch:'p-ps',n:'Problème : produit scalaire dans un triangle',f(){let xa,ya,xb,yb,xc,yc,ux,uy,vx,vy;const right=Math.random()<.4;do{xa=R(-4,4);ya=R(-4,4);xb=R(-5,5);yb=R(-5,5);ux=xb-xa;uy=yb-ya;if(right){const k=pk([1,-1,2]);xc=xa-k*uy;yc=ya+k*ux}else{xc=R(-5,5);yc=R(-5,5)}vx=xc-xa;vy=yc-ya}while(ux*vy-uy*vx===0||Math.abs(xc)>9||Math.abs(yc)>9);
 const ps=ux*vx+uy*vy,n1=ux*ux+uy*uy,n2=vx*vx+vy*vy,ang=Math.acos(ps/Math.sqrt(n1*n2))*180/Math.PI;
 return{q:L`Dans un repère orthonormé, on donne $A(${xa}\,;${ya})$, $B(${xb}\,;${yb})$ et $C(${xc}\,;${yc})$.`,h:L`$\vec u\cdot\vec v=xx'+yy'=\|\vec u\|\times\|\vec v\|\times\cos(\vec u,\vec v)$.`,parts:[
 {q:L`Calculer les coordonnées de $\overrightarrow{AB}$ et $\overrightarrow{AC}$, puis $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`,s:[L`$\overrightarrow{AB}(${ux}\,;${uy})$, $\overrightarrow{AC}(${vx}\,;${vy})$.`,L`$\overrightarrow{AB}\cdot\overrightarrow{AC}=${ux}\times ${P(vx)}+${P(uy)}\times ${P(vy)}=${ps}$.`],a:L`$\overrightarrow{AB}\cdot\overrightarrow{AC}=${ps}$`},
 {q:L`Calculer les longueurs $AB$ et $AC$.`,s:[L`$AB=\sqrt{${P(ux)}^2+${P(uy)}^2}=\sqrt{${n1}}$ et $AC=\sqrt{${n2}}$.`],a:L`$AB=${sq(n1)}$ et $AC=${sq(n2)}$`},
 {q:L`Le triangle $ABC$ est-il rectangle en $A$ ?`,s:[ps===0?'Le produit scalaire est nul : les vecteurs sont orthogonaux.':'Le produit scalaire n’est pas nul : les vecteurs ne sont pas orthogonaux.'],a:ps===0?'Oui, ABC est rectangle en A.':'Non.'},
 {q:L`Déterminer une mesure de l'angle $\widehat{BAC}$ au dixième de degré.`,s:[L`$\cos\widehat{BAC}=\frac{${ps}}{\sqrt{${n1}}\times\sqrt{${n2}}}$.`],a:L`$\widehat{BAC}\approx ${dm(Math.round(ang*10)/10)}^\circ$`}]}}},

{id:'b_p_geo',ch:'p-geo',n:'Problème : cercle et tangente',f(){const a=R(-4,4),b=R(-4,4);let u,v;do{u=R(-4,4);v=R(-4,4)}while(!u&&!v);const xa=a+u,ya=b+v,R2=u*u+v*v,on=Math.random()<.5,xb=a+v+(on?0:1),yb=b-u,dB=(xb-a)**2+(yb-b)**2;
 return{q:L`Dans un repère orthonormé, on considère le point $\Omega(${a}\,;${b})$, le point $A(${xa}\,;${ya})$ et le cercle $\mathcal{C}$ de centre $\Omega$ passant par $A$.`,h:L`La tangente en $A$ au cercle est perpendiculaire au rayon $[\Omega A]$ : $\overrightarrow{\Omega A}$ en est un vecteur normal.`,parts:[
 {q:L`Calculer le rayon de $\mathcal{C}$ et donner une équation de $\mathcal{C}$.`,s:[L`$r^2=\Omega A^2=${P(u)}^2+${P(v)}^2=${R2}$.`,L`$M(x\,;y)\in\mathcal C\iff (x-x_\Omega)^2+(y-y_\Omega)^2=r^2$.`],a:L`$r=${sq(R2)}$ et $\mathcal{C} : ${sqv('x',a)}+${sqv('y',b)}=${R2}$`},
 {q:'Développer cette équation.',s:['On développe les deux carrés et on regroupe.'],a:L`$x^2+y^2${st(-2*a,'x')}${st(-2*b,'y')}${st(a*a+b*b-R2)}=0$`},
 {q:L`Déterminer une équation cartésienne de la tangente $T$ à $\mathcal{C}$ en $A$.`,s:[L`$\overrightarrow{\Omega A}(${u}\,;${v})$ est normal à $T$ : $T : ${lin([u,v],['x','y'])}+c=0$.`,L`$A\in T$ : $${u}\times ${P(xa)}+${P(v)}\times ${P(ya)}+c=0$, donc $c=${-(u*xa+v*ya)}$.`],a:L`$T : ${lin([u,v,-(u*xa+v*ya)],['x','y',''])}=0$`},
 {q:L`Le point $B(${xb}\,;${yb})$ appartient-il à $\mathcal{C}$ ?`,s:[L`$\Omega B^2=${P(xb-a)}^2+${P(yb-b)}^2=${dB}$.`],a:dB===R2?L`Oui, car $\Omega B^2=r^2$.`:L`Non, car $\Omega B^2\neq r^2$.`}]}}},

{id:'b_p_cond',ch:'p-cond',n:'Problème : test de dépistage',f(){const p=pk([1,2,5,10]),se=pk([90,95,98,99]),sp=pk([90,95,97,99]),pMT=p*se/1e4,pT=(p*se+(100-p)*(100-sp))/1e4,pTM=p*se/(p*se+(100-p)*(100-sp));
 return{q:`Une maladie touche ${p} % d’une population. Un test est positif chez ${se} % des malades et négatif chez ${sp} % des personnes saines. On choisit une personne au hasard ; on note M : « elle est malade » et T : « son test est positif ».`.replace('M :','$M$ :').replace('T :','$T$ :'),h:'Un résultat positif ne veut pas dire « malade » : il faut calculer la probabilité conditionnelle sachant T.',parts:[
 {q:'Construire l’arbre pondéré.',s:[L`$P(M)=${dm(p/100)}$, $P_M(T)=${dm(se/100)}$, $P_{\overline M}(\overline T)=${dm(sp/100)}$.`],a:L`$P(\overline M)=${dm(1-p/100)}$, $P_M(\overline T)=${dm(1-se/100)}$, $P_{\overline M}(T)=${dm(1-sp/100)}$`},
 {q:L`Calculer $P(M\cap T)$ puis $P(T)$.`,s:[L`$P(M\cap T)=${dm(p/100)}\times ${dm(se/100)}=${dm(pMT)}$.`,L`$P(T)=P(M\cap T)+P(\overline M\cap T)=${dm(pMT)}+${dm(1-p/100)}\times ${dm(1-sp/100)}=${dm(pT)}$.`],a:L`$P(M\cap T)=${dm(pMT)}$ et $P(T)=${dm(pT)}$`},
 {q:'Le test d’une personne est positif. Quelle est la probabilité qu’elle soit malade ? (au millième) Commenter.',s:[L`$P_T(M)=\frac{P(M\cap T)}{P(T)}\approx ${dm(r3(pTM))}$.`,'La maladie étant rare, une part importante des tests positifs concerne des personnes saines.'],a:L`$P_T(M)\approx ${dm(r3(pTM))}$`},
 {q:L`Les événements $M$ et $T$ sont-ils indépendants ?`,s:[L`$P(M)\times P(T)=${dm(p/100)}\times ${dm(pT)}\approx ${dm(r3(p/100*pT*1000)/1000)}$, différent de $P(M\cap T)=${dm(pMT)}$.`],a:'Non, ils ne sont pas indépendants (heureusement pour le test !).'}]}}},

{id:'b_p_va',ch:'p-va',n:'Problème : un jeu est-il équitable ?',f(){const N=pk([10,20]),r=R(1,3),b=R(2,5),g=N-r-b,G1=pk([10,15,20]),G2=pk([2,3,5]),C=pk([2,3,4]),E=r*G1+b*G2-g*C;
 return{q:`Une urne contient ${N} boules : ${r} rouges, ${b} bleues et ${g} vertes. On tire une boule au hasard. Une rouge fait gagner ${G1} €, une bleue ${G2} €, une verte fait perdre ${C} €. On note X le gain algébrique.`.replace(' X ',' $X$ '),h:'L’espérance est la moyenne des valeurs pondérées par leurs probabilités.',parts:[
 {q:L`Donner la loi de probabilité de $X$.`,s:['Équiprobabilité : on divise chaque effectif par '+N+'.'+tbl(['$x_i$','$'+(-C)+'$','$'+G2+'$','$'+G1+'$'],[['$P(X=x_i)$','$'+fr(g,N)+'$','$'+fr(b,N)+'$','$'+fr(r,N)+'$']])],a:L`$P(X=${-C})=${fr(g,N)}$, $P(X=${G2})=${fr(b,N)}$, $P(X=${G1})=${fr(r,N)}$`},
 {q:L`Calculer $P(X\gt 0)$.`,s:[L`$P(X\gt 0)=P(X=${G2})+P(X=${G1})=\frac{${b+r}}{${N}}$.`],a:L`$P(X\gt 0)=${fr(b+r,N)}$`},
 {q:L`Calculer l'espérance $E(X)$. Le jeu est-il favorable au joueur ?`,s:[L`$E(X)=${-C}\times\frac{${g}}{${N}}+${G2}\times\frac{${b}}{${N}}+${G1}\times\frac{${r}}{${N}}=\frac{${E}}{${N}}$.`],a:L`$E(X)=${fr(E,N)}$ : ${E>0?'favorable au joueur':E<0?'défavorable au joueur':'jeu équitable'}`},
 {q:'Quelle perte faudrait-il fixer pour une boule verte afin que le jeu soit équitable ?',s:[L`On cherche $c$ tel que $-c\times ${g}+${b*G2+r*G1}=0$, soit $c=\frac{${b*G2+r*G1}}{${g}}$.`],a:L`$c=${fr(b*G2+r*G1,g)}$ €`}]}}},

/* ================= TERMINALE ================= */
{id:'b_t_rec',ch:'t-suites',n:'Problème : récurrence et seuil',f(){const c0=R(-3,5),d=R(1,5),S=R(100,900);let n=0;while(n*n+(d-1)*n+c0<=S)n++;const u=k=>k*k+(d-1)*k+c0,F=L`n^2${st(d-1,'n')}${st(c0)}`;
 return{q:L`Soit $(u_n)$ définie par $u_0=${c0}$ et, pour tout $n\in\mathbb N$, $u_{n+1}=u_n+2n+${d}$.`,h:'Récurrence : initialisation, puis hérédité (on suppose la propriété vraie au rang n et on la montre au rang n + 1).',parts:[
 {q:L`Calculer $u_1$, $u_2$ et $u_3$.`,s:[L`$u_1=${c0}+0+${d}=${u(1)}$, $u_2=${u(1)}+2+${d}=${u(2)}$, $u_3=${u(2)}+4+${d}=${u(3)}$.`],a:L`$u_1=${u(1)}$, $u_2=${u(2)}$, $u_3=${u(3)}$`},
 {q:L`Démontrer par récurrence que pour tout $n\in\mathbb N$, $u_n=${F}$.`,s:[L`Initialisation : pour $n=0$, la formule donne $${c0}=u_0$.`,L`Hérédité : si $u_n=${F}$, alors $u_{n+1}=${F}+2n+${d}=${L`n^2${st(d+1,'n')}${st(c0+d)}`}$.`,L`Or $(n+1)^2${st(d-1,'(n+1)')}${st(c0)}=${L`n^2${st(d+1,'n')}${st(c0+d)}`}$ : la propriété est vraie au rang $n+1$.`],a:L`$u_n=${F}$ pour tout $n$`},
 {q:L`Étudier le sens de variation de $(u_n)$ et sa limite.`,s:[L`$u_{n+1}-u_n=2n+${d}\gt 0$ : la suite est strictement croissante.`,L`Chaque terme dépasse le précédent d'au moins $${d}$, donc $u_n\geq u_0+n$, qui tend vers $+\infty$ : par comparaison, $\lim u_n=+\infty$.`],a:L`Croissante, et $\lim u_n=+\infty$`},
 {q:L`Déterminer le plus petit entier $n$ tel que $u_n\gt ${S}$.`,s:[L`La suite est croissante : on cherche le premier rang qui dépasse $${S}$ (calculatrice ou algorithme).`,L`$u_{${n-1}}=${u(n-1)}\leq ${S}$ et $u_{${n}}=${u(n)}\gt ${S}$.`],a:L`$n=${n}$`}]}}},

{id:'b_t_lim',ch:'t-limites',n:'Problème : asymptotes d’une fonction rationnelle',f(){let a,b,c;do{a=NZ(-4,4);b=R(-6,6);c=R(-4,4)}while(a*c+b===0);const N=a*c+b,num=poly([a,b]),den=poly([1,-c]);
 return{q:L`Soit $f(x)=\dfrac{${num}}{${den}}$ définie sur $\mathbb{R}\setminus\{${c}\}$.`,h:'En l’infini, factorise par le terme de plus haut degré ; en une valeur interdite, étudie le signe du dénominateur.',parts:[
 {q:L`Calculer les limites de $f$ en $+\infty$ et en $-\infty$. Interpréter.`,s:[L`$f(x)=\frac{x\left(${a}${fx(b)}\right)}{x\left(1${fx(-c)}\right)}$ et les fractions en $\frac1x$ tendent vers $0$.`],a:L`$\lim_{\pm\infty}f=${a}$ : asymptote horizontale $y=${a}$`},
 {q:L`Calculer les limites de $f$ en $${c}$ à gauche et à droite. Interpréter.`,s:[L`Le numérateur tend vers $${a}\times ${P(c)}${st(b)}=${N}$, ${N>0?'positif':'négatif'}.`,L`Le dénominateur tend vers $0$, positif à droite de $${c}$, négatif à gauche.`],a:L`$\lim_{x\to ${c}^-}f=${N>0?'-':'+'}\infty$ et $\lim_{x\to ${c}^+}f=${N>0?'+':'-'}\infty$ : asymptote verticale $x=${c}$`},
 {q:L`Calculer $f'(x)$ et en déduire les variations de $f$.`,s:[L`$f'(x)=\frac{${a}(${den})-(${num})}{(${den})^2}=\frac{${-N}}{(${den})^2}$.`],a:L`$f$ est ${-N>0?'croissante':'décroissante'} sur $\left]-\infty\,;${c}\right[$ et sur $\left]${c}\,;+\infty\right[$`}]}}},

{id:'b_t_tvi',ch:'t-continuite',n:'Problème : solution unique et encadrement',f(){let p,q,al,lo;do{p=R(1,5);q=NZ(-12,12);let A=-10,Bb=10;for(let i=0;i<80;i++){const m=(A+Bb)/2;(m**3+p*m+q<0)?A=m:Bb=m}al=(A+Bb)/2;lo=Math.floor(Math.round(al*1e8)/1e7)/10}while(Math.abs(lo**3+p*lo+q)<1e-9||Math.abs((lo+.1)**3+p*(lo+.1)+q)<1e-9);
 const f=x=>x**3+p*x+q,n=Math.floor(al),hi=Math.round((lo+.1)*10)/10;
 return{q:L`Soit $f(x)=${poly([1,0,p,q])}$ définie sur $\mathbb{R}$.`,h:'Corollaire du TVI : continue + strictement monotone + changement de signe ⇒ une unique solution.',parts:[
 {q:L`Étudier les variations de $f$.`,s:[L`$f'(x)=3x^2+${p}\gt 0$ pour tout $x$.`],a:L`$f$ est strictement croissante sur $\mathbb{R}$`},
 {q:L`Déterminer les limites de $f$ en $-\infty$ et $+\infty$.`,s:[L`Pour $x\neq0$, $f(x)=x^3\left(1+\frac{${p}}{x^2}${q<0?'-':'+'}\frac{${Math.abs(q)}}{x^3}\right)$ et la parenthèse tend vers $1$.`],a:L`$\lim_{-\infty}f=-\infty$ et $\lim_{+\infty}f=+\infty$`},
 {q:L`Montrer que l'équation $f(x)=0$ admet une unique solution $\alpha$ sur $\mathbb{R}$, et que $${n}\lt\alpha\lt ${n+1}$.`,s:['f est continue (polynôme), strictement croissante, et passe de −∞ à +∞ : par le corollaire du TVI, 0 a un unique antécédent α.',L`$f(${n})=${f(n)}\lt 0$ et $f(${n+1})=${f(n+1)}\gt 0$.`],a:L`Unique solution $\alpha$, avec $${n}\lt\alpha\lt ${n+1}$`},
 {q:L`Donner un encadrement de $\alpha$ d'amplitude $10^{-1}$.`,s:[L`Par balayage à la calculatrice : $f(${dm(lo)})\approx ${dm(r3(f(lo)))}\lt 0$ et $f(${dm(hi)})\approx ${dm(r3(f(hi)))}\gt 0$.`],a:L`$${dm(lo)}\lt\alpha\lt ${dm(hi)}$`}]}}},

{id:'b_t_conv',ch:'t-derivation',n:'Problème : convexité et point d’inflexion',f(){const a=R(-3,3),b=R(-6,6),c=R(-5,5),m=b-3*a*a,yI=-2*a**3+a*b+c;
 return{q:L`Soit $f(x)=${poly([1,-3*a,b,c])}$ définie sur $\mathbb{R}$, de courbe $\mathcal{C}$.`,h:L`$f$ est convexe là où $f''\geq 0$ ; un point d'inflexion correspond à un changement de signe de $f''$.`,parts:[
 {q:L`Calculer $f'(x)$ et $f''(x)$.`,s:['On dérive deux fois.'],a:L`$f'(x)=${poly([3,-6*a,b])}$ et $f''(x)=${poly([6,-6*a])}$`},
 {q:L`Étudier la convexité de $f$.`,s:[L`$f''(x)=6(${poly([1,-a])})$ s'annule en $${a}$, négatif avant, positif après.`],a:L`$f$ est concave sur $\left]-\infty\,;${a}\right]$ et convexe sur $\left[${a}\,;+\infty\right[$`},
 {q:L`Montrer que $\mathcal{C}$ admet un point d'inflexion $I$ et donner ses coordonnées.`,s:[L`$f''$ s'annule en changeant de signe en $${a}$.`,L`$f(${a})=${yI}$.`],a:L`$I(${a}\,;${yI})$`},
 {q:L`Déterminer l'équation de la tangente $T$ en $I$, et la position de $\mathcal{C}$ par rapport à $T$.`,s:[L`$f'(${a})=${m}$, donc $T : y=${m}(x-${P(a)})${st(yI)}$.`,'La courbe traverse sa tangente en un point d’inflexion : en dessous là où f est concave, au-dessus là où elle est convexe.'],a:L`$T : y=${poly([m,a**3+c])}$ ; $\mathcal C$ sous $T$ avant $${a}$, au-dessus après`}]}}},

{id:'b_t_ln',ch:'t-ln',n:'Problème : étude de x − a ln x',f(){const a=R(1,5),fa=a-a*Math.log(a),A=a===1?'':a;
 return{q:L`Soit $f(x)=x-${A}\ln x$ définie sur $]0\,;+\infty[$.`,h:L`Croissances comparées : $\lim_{x\to+\infty}\frac{\ln x}{x}=0$.`,parts:[
 {q:L`Déterminer les limites de $f$ en $0$ et en $+\infty$.`,s:[L`En $0^+$ : $\ln x\to-\infty$, donc $-${A}\ln x\to+\infty$.`,L`En $+\infty$ : $f(x)=x\left(1-${A}\frac{\ln x}{x}\right)$ et $\frac{\ln x}{x}\to 0$.`],a:L`$\lim_{0}f=+\infty$ et $\lim_{+\infty}f=+\infty$`},
 {q:L`Calculer $f'(x)$ et dresser le tableau de variations de $f$.`,s:[L`$f'(x)=1-\frac{${a}}{x}=\frac{${poly([1,-a])}}{x}$, du signe de $${poly([1,-a])}$ car $x\gt 0$.`+stab(['0',''+a,'+\\infty'],[["f'(x)",['','-','0','+','']],['f',['','\\searrow',a===1?'1':a+'-'+a+'\\ln '+a,'\\nearrow','']]])],a:L`Décroissante sur $]0\,;${a}]$, croissante sur $[${a}\,;+\infty[$`},
 {q:L`Donner le minimum de $f$ et son signe.`,s:[a===1?L`$f(1)=1-\ln 1=1$.`:L`$f(${a})=${a}-${a}\ln ${a}=${a}(1-\ln ${a})\approx ${dm(r3(fa))}$.`,a<3?L`$${a}\lt e$ donc $\ln ${a}\lt 1$ : le minimum est strictement positif.`:L`$${a}\gt e$ donc $\ln ${a}\gt 1$ : le minimum est strictement négatif.`],a:L`Minimum $${a===1?'1':a+'(1-\\ln '+a+')'}$, ${a<3?'positif':'négatif'}`},
 {q:L`Combien l'équation $f(x)=0$ admet-elle de solutions ?`,s:[a<3?'Le minimum est strictement positif : f ne s’annule jamais.':`Sur ]0 ; ${a}], f décroît de +∞ à un minimum négatif ; sur [${a} ; +∞[ elle croît de ce minimum à +∞. Le corollaire du TVI donne une solution sur chaque intervalle.`],a:a<3?'Aucune solution.':'Exactement deux solutions.'}]}}},

{id:'b_t_trig',ch:'t-trigo',n:'Problème : étude de cos(kx)',f(){const k=R(2,4),[val,N,D]=pk([['\\frac12',1,3],['\\frac{\\sqrt2}{2}',1,4],['-\\frac12',2,3]]);
 return{q:L`Soit $f(x)=\cos(${k}x)$ définie sur $\mathbb{R}$.`,h:L`$\cos(x+2\pi)=\cos x$ et $\left(\cos(kx)\right)'=-k\sin(kx)$.`,parts:[
 {q:L`Montrer que $f$ est paire et périodique de période $${fpi(2,k)}$.`,s:[L`$f(-x)=\cos(-${k}x)=\cos(${k}x)=f(x)$.`,L`$f\left(x+${fpi(2,k)}\right)=\cos(${k}x+2\pi)=f(x)$.`],a:L`$f$ est paire et $${fpi(2,k)}$-périodique`},
 {q:L`Calculer $f'(x)$ et étudier les variations de $f$ sur $\left[0\,;${fpi(1,k)}\right]$.`,s:[L`$f'(x)=-${k}\sin(${k}x)$.`,L`Pour $x\in\left[0\,;${fpi(1,k)}\right]$, $${k}x\in[0\,;\pi]$ donc $\sin(${k}x)\geq 0$ et $f'(x)\leq 0$.`],a:L`$f$ décroît de $1$ à $-1$ sur $\left[0\,;${fpi(1,k)}\right]$`},
 {q:L`Résoudre $f(x)=${val}$ sur $\left[0\,;${fpi(2,k)}\right]$.`,s:[L`On pose $X=${k}x\in[0\,;2\pi]$ : $\cos X=${val}\iff X=${fpi(N,D)}$ ou $X=${fpi(2*D-N,D)}$.`,L`On divise par $${k}$.`],a:L`$S=\left\{${fpi(N,D*k)}\,;${fpi(2*D-N,D*k)}\right\}$`}]}}},

{id:'b_t_ed',ch:'t-primitives',n:'Problème : refroidissement (équation différentielle)',f(){const den=pk([10,20,25,50]),Ta=R(15,25),T0=R(70,95),S=R(Ta+10,T0-15),t=den*Math.log((T0-Ta)/(S-Ta)),k=dm(1/den);
 return{q:L`Une boisson à $${T0}$ °C refroidit dans une pièce à $${Ta}$ °C. Sa température $T(t)$ (en °C, $t$ en minutes) vérifie $T'=-${k}\,(T-${Ta})$, avec $T(0)=${T0}$.`,h:L`Les solutions de $y'=ay+b$ sont $y=Ce^{ax}-\frac{b}{a}$.`,parts:[
 {q:L`Écrire l'équation sous la forme $T'=aT+b$ et donner sa solution constante.`,s:[L`$T'=-${k}\,T+${dm(Ta/den)}$.`,L`Solution constante : $-\frac{b}{a}=${Ta}$.`],a:L`$a=-${k}$, $b=${dm(Ta/den)}$ ; solution constante $T=${Ta}$`},
 {q:L`En déduire l'expression de $T(t)$.`,s:[L`$T(t)=Ce^{-${k}t}+${Ta}$.`,L`$T(0)=C+${Ta}=${T0}$, donc $C=${T0-Ta}$.`],a:L`$T(t)=${T0-Ta}e^{-${k}t}+${Ta}$`},
 {q:L`Calculer la limite de $T$ en $+\infty$ et interpréter.`,s:[L`$-${k}t\to-\infty$ donc $e^{-${k}t}\to 0$.`],a:L`$\lim T=${Ta}$ : la boisson atteint la température de la pièce`},
 {q:L`Au bout de combien de minutes la température passe-t-elle sous $${S}$ °C ?`,s:[L`$T(t)\lt ${S}\iff e^{-${k}t}\lt\frac{${S-Ta}}{${T0-Ta}}\iff -${k}t\lt\ln\frac{${S-Ta}}{${T0-Ta}}$.`,L`$\iff t\gt ${den}\ln\frac{${T0-Ta}}{${S-Ta}}\approx ${dm(r2(t))}$.`],a:`Au bout de ${Math.ceil(t)} minutes`}]}}},

{id:'b_t_int',ch:'t-integrales',n:'Problème : aire entre deux courbes',f(){const m=R(1,6),c=R(-3,3),f=poly([1,0,c]),g=poly([m,c]);
 return{q:L`On considère $f(x)=${f}$ et $g(x)=${g}$, de courbes $\mathcal{C}_f$ et $\mathcal{C}_g$.`,h:L`Si $g\geq f$ sur $[a\,;b]$, l'aire entre les courbes vaut $\int_a^b (g(x)-f(x))\,dx$.`,parts:[
 {q:L`Déterminer les abscisses des points d'intersection de $\mathcal{C}_f$ et $\mathcal{C}_g$.`,s:[L`$f(x)=g(x)\iff x^2-${m===1?'':m}x=0\iff x(${poly([1,-m])})=0$.`],a:L`$x=0$ et $x=${m}$`},
 {q:L`Étudier la position relative des courbes sur $[0\,;${m}]$.`,s:[L`$g(x)-f(x)=x(${poly([-1,m])})$, produit de deux facteurs positifs sur $[0\,;${m}]$.`],a:L`$\mathcal{C}_g$ est au-dessus de $\mathcal{C}_f$ sur $[0\,;${m}]$`},
 {q:L`Calculer l'aire $\mathcal{A}$ du domaine compris entre les deux courbes.`,s:[L`$\mathcal{A}=\int_0^{${m}}(${poly([-1,m,0])})\,dx=\left[${fr(m,2)}x^2-\frac{x^3}{3}\right]_0^{${m}}$.`,L`$=${fr(m**3,2)}-${fr(m**3,3)}$.`],a:L`$\mathcal{A}=${fr(m**3,6)}$ u.a.`},
 {q:L`Calculer la valeur moyenne de $f$ sur $[0\,;${m}]$.`,s:[L`$\mu=\frac{1}{${m}}\int_0^{${m}}(${f})\,dx=\frac{1}{${m}}\left[\frac{x^3}{3}${st(c,'x')}\right]_0^{${m}}$.`],a:L`$\mu=${fr(m*m+3*c,3)}$`}]}}},

{id:'b_t_esp',ch:'t-espace',n:'Problème : plan, droite orthogonale et distance',f(){let a,b,c;do{a=R(-2,2);b=R(-2,2);c=R(-2,2)}while(!a&&!b||!c);const H=[R(-3,3),R(-3,3),R(-3,3)],u=[b,-a,0],v=[a*c,b*c,-a*a-b*b],add=(p,q,k=1)=>p.map((x,i)=>x+k*q[i]);
 const A=add(H,u,-1),Bp=add(H,v),C=add(add(H,u),v),t=NZ(-2,2),n=[a,b,c],Dp=add(H,n,t),AB=add(Bp,A,-1),AC=add(C,A,-1),dd=a*H[0]+b*H[1]+c*H[2],N2=a*a+b*b+c*c,pt=(p,s)=>s+'('+p.join('\\,;')+')',dot=(p,q)=>p.map((x,i)=>(i?'+'+P(x):x)+'\\times'+P(q[i])).join('');
 return{q:L`Dans un repère orthonormé de l'espace, on donne $${pt(A,'A')}$, $${pt(Bp,'B')}$, $${pt(C,'C')}$, $${pt(Dp,'D')}$ et le vecteur $\vec n${pt(n,'')}$.`,h:L`Un vecteur normal à un plan est orthogonal à deux vecteurs non colinéaires de ce plan.`,parts:[
 {q:L`Montrer que $A$, $B$ et $C$ définissent un plan, et que $\vec n$ lui est normal.`,s:[L`$\overrightarrow{AB}${pt(AB,'')}$ et $\overrightarrow{AC}${pt(AC,'')}$ ne sont pas colinéaires (coordonnées non proportionnelles).`,L`$\vec n\cdot\overrightarrow{AB}=${dot(n,AB)}=0$ et $\vec n\cdot\overrightarrow{AC}=${dot(n,AC)}=0$.`],a:L`$\vec n$ est normal au plan $(ABC)$`},
 {q:L`Déterminer une équation cartésienne du plan $(ABC)$.`,s:[L`$(ABC) : ${lin([a,b,c],['x','y','z'])}+d=0$ ; $A$ appartient au plan, d'où $d=${-dd}$.`],a:L`$(ABC) : ${lin([a,b,c,-dd],['x','y','z',''])}=0$`},
 {q:L`Donner une représentation paramétrique de la droite $\Delta$ passant par $D$ et orthogonale à $(ABC)$.`,s:[L`$\vec n$ dirige $\Delta$.`],a:L`$\Delta : x=${par(Dp[0],a)},\ y=${par(Dp[1],b)},\ z=${par(Dp[2],c)}$, $s\in\mathbb{R}$`},
 {q:L`Déterminer le projeté orthogonal $H$ de $D$ sur $(ABC)$, puis la distance de $D$ au plan.`,s:[L`On remplace la représentation dans l'équation : $${N2}s${st(a*Dp[0]+b*Dp[1]+c*Dp[2]-dd)}=0$, donc $s=${-t}$.`,L`$DH=\|${-t}\vec n\|=${Math.abs(t)}\sqrt{${N2}}$.`],a:L`$${pt(H,'H')}$ et $DH=${sq(t*t*N2)}$`}]}}},

{id:'b_t_denomb',ch:'t-denombrement',n:'Problème : former un comité',f(){const g=R(8,15),b=R(8,15),n=g+b,k=pk([3,4]);
 return{q:`Une classe compte ${g} filles et ${b} garçons. On veut désigner des représentants.`,h:L`Sans ordre : combinaisons $\binom{n}{k}$ ; avec ordre et sans répétition : arrangements $n(n-1)\cdots$.`,parts:[
 {q:`Combien de comités de ${k} élèves peut-on former ?`,s:[L`On choisit ${k} élèves parmi ${n}, sans ordre : $\binom{${n}}{${k}}$.`],a:L`$\binom{${n}}{${k}}=${binom(n,k)}$`},
 {q:`Combien de ces comités comportent exactement 2 filles ?`,s:[L`2 filles parmi ${g} et ${k-2} garçon${k>3?'s':''} parmi ${b} : $\binom{${g}}{2}\times\binom{${b}}{${k-2}}$.`],a:L`$${binom(g,2)}\times ${binom(b,k-2)}=${binom(g,2)*binom(b,k-2)}$`},
 {q:`Combien comportent au moins une fille ?`,s:[L`On retire les comités sans fille : $\binom{${n}}{${k}}-\binom{${b}}{${k}}$.`],a:L`$${binom(n,k)}-${binom(b,k)}=${binom(n,k)-binom(b,k)}$`},
 {q:'On élit maintenant un bureau : un président, un vice-président et un secrétaire, distincts. Combien de bureaux possibles ?',s:[L`L'ordre compte et pas de répétition : $${n}\times ${n-1}\times ${n-2}$.`],a:L`$${n*(n-1)*(n-2)}$`}]}}},

{id:'b_t_bin',ch:'t-binomiale',n:'Problème : contrôle qualité',f(){const p=pk([5,10,15,20]),n=R(10,30),k=R(1,3),pv=p/100,pk_=binom(n,k)*pv**k*(1-pv)**(n-k),p1=1-(1-pv)**n;let N=1;while(1-(1-pv)**N<.99)N++;
 return{q:`Une machine produit ${p} % de pièces défectueuses. On prélève ${n} pièces, assimilé à un tirage avec remise. X compte les pièces défectueuses.`.replace('X','$X$'),h:'Schéma de Bernoulli : n répétitions identiques et indépendantes d’une épreuve à deux issues.',parts:[
 {q:L`Justifier que $X$ suit une loi binomiale et donner ses paramètres.`,s:[L`${n} épreuves identiques et indépendantes, succès « pièce défectueuse » de probabilité ${dm(pv)}.`],a:L`$X\sim\mathcal{B}(${n}\,;${dm(pv)})$`},
 {q:L`Calculer $P(X=${k})$ au millième.`,s:[L`$P(X=${k})=\binom{${n}}{${k}}\times ${dm(pv)}^{${k}}\times ${dm(1-pv)}^{${n-k}}$.`],a:L`$P(X=${k})\approx ${dm(r3(pk_))}$`},
 {q:L`Calculer $P(X\geq 1)$ au millième, puis $E(X)$ et $V(X)$.`,s:[L`$P(X\geq1)=1-P(X=0)=1-${dm(1-pv)}^{${n}}$.`,L`$E(X)=np$ et $V(X)=np(1-p)$.`],a:L`$P(X\geq 1)\approx ${dm(r3(p1))}$, $E(X)=${dm(n*pv)}$, $V(X)=${dm(n*pv*(1-pv))}$`},
 {q:'Combien de pièces faut-il prélever au minimum pour que la probabilité d’en trouver au moins une défectueuse dépasse 0,99 ?',s:[L`$1-${dm(1-pv)}^N\geq 0{,}99\iff ${dm(1-pv)}^N\leq 0{,}01\iff N\geq\frac{\ln 0{,}01}{\ln ${dm(1-pv)}}\approx ${dm(r2(Math.log(.01)/Math.log(1-pv)))}$ (on divise par un logarithme négatif).`],a:L`$N=${N}$`}]}}},

{id:'b_t_cplx',ch:'t-complexes',n:'Problème : équation et forme exponentielle',f(){const k=R(1,3),v=pk([1,2]),z1=v===1?(k===1?'1 + i':`${k} + ${k}i`):`${k} + ${k===1?'':k}i\\sqrt{3}`,z2=z1.replace('+','-'),c2=v===1?2*k*k:4*k*k,Dl=v===1?-4*k*k:-12*k*k,mod=v===1?sq(2*k*k):''+2*k,th=v===1?'\\frac{\\pi}{4}':'\\frac{\\pi}{3}',pw=v===1?4:3,res=v===1?-4*k**4:-8*k**3;
 return{q:L`On considère l'équation $(E) : z^2-${2*k}z+${c2}=0$ dans $\mathbb{C}$.`,h:L`Si $\Delta\lt 0$, les solutions sont $\frac{-b\pm i\sqrt{-\Delta}}{2a}$.`,parts:[
 {q:L`Résoudre $(E)$. On note $z_1$ la solution de partie imaginaire positive.`,s:[L`$\Delta=${4*k*k}-${4*c2}=${Dl}\lt 0$.`,L`$z=\frac{${2*k}\pm i\sqrt{${-Dl}}}{2}$.`],a:L`$z_1=${z1}$ et $z_2=${z2}$`},
 {q:L`Écrire $z_1$ sous forme exponentielle.`,s:[L`$|z_1|=${mod}$, puis on factorise par le module et on reconnaît $\cos\theta$ et $\sin\theta$.`],a:L`$z_1=${mod}\,e^{i${th}}$`},
 {q:L`Calculer $z_1^{${pw}}$.`,s:[L`$z_1^{${pw}}=\left(${mod}\right)^{${pw}}e^{i${pw}\times${th}}=\left(${mod}\right)^{${pw}}e^{i\pi}$ et $e^{i\pi}=-1$.`],a:L`$z_1^{${pw}}=${res}$`},
 {q:L`On note $A$ et $B$ les points d'affixes $z_1$ et $z_2$. Quelle est la nature du triangle $OAB$ ?`,s:[L`$z_2=\overline{z_1}=${mod}\,e^{-i${th}}$ : $OA=OB$ et $(\overrightarrow{OB},\overrightarrow{OA})=2\times${th}$.`],a:v===1?'OAB est rectangle isocèle en O.':L`$OAB$ est isocèle en $O$ avec $\widehat{AOB}=\frac{2\pi}{3}$.`}]}}},

{id:'b_t_arith',ch:'t-arithmetique',n:'Problème : équation diophantienne',f(){let a,b;do{a=R(7,40);b=R(7,40)}while(a===b||gcd(a,b)!==1);const c=R(2,9);let [r0,r1,s0,s1,t0,t1]=[a,b,1,0,0,1];const steps=[];while(r1){const q=Math.floor(r0/r1);steps.push(L`$${r0}=${q}\times ${r1}+${r0-q*r1}$`);[r0,r1]=[r1,r0-q*r1];[s0,s1]=[s1,s0-q*s1];[t0,t1]=[t1,t0-q*t1]}
 const u=s0,v=t0,x0=c*u,y0=c*v,xm=((x0%b)+b)%b,ym=(c-a*xm)/b;
 return{q:L`On considère l'équation $(E) : ${a}x+${b}y=${c}$, d'inconnues entières $x$ et $y$.`,h:'Bézout donne une solution particulière ; le lemme de Gauss donne toutes les autres.',parts:[
 {q:L`Montrer que $${a}$ et $${b}$ sont premiers entre eux à l'aide de l'algorithme d'Euclide.`,s:[...steps,'Le dernier reste non nul est 1.'],a:L`$\mathrm{PGCD}(${a}\,;${b})=1$`},
 {q:L`Trouver des entiers $u$ et $v$ tels que $${a}u+${b}v=1$, puis une solution particulière de $(E)$.`,s:['On remonte l’algorithme d’Euclide.',L`$${a}\times ${P(u)}+${b}\times ${P(v)}=1$ ; on multiplie par $${c}$.`],a:L`$(u\,;v)=(${u}\,;${v})$ et $(x_0\,;y_0)=(${x0}\,;${y0})$`},
 {q:L`Résoudre $(E)$.`,s:[L`Si $(x\,;y)$ est solution : $${a}(x-${P(x0)})=${b}(${P(y0)}-y)$.`,L`$${b}$ divise $${a}(x-x_0)$ et est premier avec $${a}$ : par Gauss, $x-x_0=${b}k$, puis $y-y_0=-${a}k$.`,'Réciproquement, ces couples sont solutions.'],a:L`$x=${x0}${st(b,'k')}$, $y=${y0}${st(-a,'k')}$, $k\in\mathbb{Z}$`},
 {q:L`Déterminer la solution telle que $0\leq x\lt ${b}$.`,s:[L`On choisit $k$ pour ramener $x$ entre $0$ et $${b-1}$.`],a:L`$(${xm}\,;${ym})$`}]}}},

{id:'b_t_markov',ch:'t-matrices',n:'Problème : chaîne de Markov à deux états',f(){const p=R(1,5),q=R(1,5),a1=1-p/10,a2=((10-p)**2+p*q)/100;
 return{q:L`Chaque mois, un abonné de l'opérateur A passe chez B avec probabilité $${dm(p/10)}$, et un abonné de B passe chez A avec probabilité $${dm(q/10)}$. Au départ, l'abonné est chez A. On note $\pi_n=(a_n\ \ b_n)$ sa distribution au mois $n$.`,h:L`$\pi_{n+1}=\pi_n M$ ; un état stable vérifie $\pi=\pi M$ et $a+b=1$.`,parts:[
 {q:L`Donner la matrice de transition $M$ et le graphe associé.`,s:['Ligne i : probabilités de partir de l’état i (la somme de chaque ligne vaut 1).'],a:L`$M=\begin{pmatrix}${dm(1-p/10)}&${dm(p/10)}\\${dm(q/10)}&${dm(1-q/10)}\end{pmatrix}$`},
 {q:L`Calculer $\pi_1$ et $\pi_2$.`,s:[L`$\pi_0=(1\ \ 0)$, $\pi_1=\pi_0M$, $\pi_2=\pi_1M$.`,L`$a_2=${dm(a1)}\times ${dm(a1)}+${dm(p/10)}\times ${dm(q/10)}$.`],a:L`$\pi_1=(${dm(a1)}\ \ ${dm(p/10)})$, $\pi_2=(${dm(a2)}\ \ ${dm(1-a2)})$`},
 {q:L`Déterminer l'état stable $\pi=(a\ \ b)$.`,s:[L`$\pi=\pi M$ donne $a=${dm(1-p/10)}a+${dm(q/10)}b$, soit $${dm(p/10)}a=${dm(q/10)}b$.`,'Avec a + b = 1, on résout.'],a:L`$\pi=\left(${fr(q,p+q)}\ \ ${fr(p,p+q)}\right)$`},
 {q:'Interpréter ce résultat sur le long terme.',s:['La matrice n’a pas de coefficient nul : la distribution converge vers l’état stable, quel que soit l’état initial.'],a:L`À long terme, l'abonné est chez A avec probabilité $${fr(q,p+q)}$`}]}}}
];

for(const g of B){const ch=g.ch;delete g.ch;g.d=3;EX.GENS.push(g);for(const lv of ['s','p','t']){const c=CO[lv].ch.find(x=>x.id===ch);if(c)c.g.push(g.id)}}
})();
