/* OctoMaths : cours alignés sur les programmes (2de et 1re : programmes 2026 ; Tle : programme 2019 en vigueur jusqu'en 2027) */
(function(){
const L=String.raw;
const T=(head,rows)=>'<div class="scroll"><table class="tv"><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</table></div>';
const C={};

/* ======================= SECONDE ======================= */
C.s={nom:'Seconde',prog:'Programme de Seconde générale et technologique (BO n° 14 du 2 avril 2026, en vigueur depuis la rentrée 2026).',
dom:[['nc','Nombres et calculs'],['geo','Géométrie'],['fn','Fonctions'],['sp','Statistiques et probabilités'],['tr','Logique et algorithmique']],ch:[
{id:'s-nombres',dom:'nc',t:'Nombres et arithmétique',why:'Savoir à quel ensemble appartient un nombre, et raisonner sur les multiples et les diviseurs.',g:['s_div','s_frac'],b:[
['def','Les ensembles de nombres',L`<ul><li>$\mathbb{N}$ : entiers naturels $0,1,2,\dots$</li><li>$\mathbb{Z}$ : entiers relatifs $\dots,-2,-1,0,1,\dots$</li><li>$\mathbb{D}$ : décimaux, de la forme $\frac{a}{10^n}$ avec $a\in\mathbb{Z}$, $n\in\mathbb{N}$</li><li>$\mathbb{Q}$ : rationnels, de la forme $\frac{p}{q}$ avec $p\in\mathbb{Z}$, $q\in\mathbb{N}^*$</li><li>$\mathbb{R}$ : réels, abscisses des points d'une droite graduée</li></ul>On a $\mathbb{N}\subset\mathbb{Z}\subset\mathbb{D}\subset\mathbb{Q}\subset\mathbb{R}$.`],
['prop','Nombres non décimaux, nombres irrationnels',L`$\frac13$ est rationnel mais pas décimal. $\sqrt{2}$ et $\pi$ sont irrationnels : ils ne s'écrivent pas comme quotient de deux entiers.`],
['def','Multiples et diviseurs',L`Soit $a,b\in\mathbb{Z}$, $b\neq0$. $a$ est un <b>multiple</b> de $b$ (ou $b$ <b>divise</b> $a$) s'il existe $k\in\mathbb{Z}$ tel que $a=kb$.<br>Un entier est <b>pair</b> s'il s'écrit $2k$, <b>impair</b> s'il s'écrit $2k+1$ ($k\in\mathbb{Z}$).`],
['prop','Règles de divisibilité',L`Si $a$ et $b$ sont des multiples de $c$, alors $a+b$ et $a-b$ aussi. Le carré d'un nombre impair est impair : $(2k+1)^2=2(2k^2+2k)+1$.`],
['def','Nombre premier',L`Un entier naturel est <b>premier</b> s'il a exactement deux diviseurs positifs : $1$ et lui-même. Premiers : $2,3,5,7,11,13,17,19,23,\dots$ Tout entier $n\geq2$ se décompose en produit de facteurs premiers, par exemple $360=2^3\times3^2\times5$.`],
['meth','Démontrer un résultat sur les entiers',L`On traduit les hypothèses avec des lettres. Exemple : « la somme de deux impairs est paire ». Soit $2k+1$ et $2k'+1$. Leur somme vaut $2k+2k'+2=2(k+k'+1)$, qui est pair.`],
['demo',L`$\sqrt2$ est irrationnel (démonstration exigible)`,L`Par l'absurde, on suppose $\sqrt2=\frac pq$ avec la fraction irréductible. Alors $p^2=2q^2$, donc $p^2$ est pair, donc $p$ est pair : $p=2k$. On obtient $4k^2=2q^2$, soit $q^2=2k^2$, donc $q$ est pair. Alors $p$ et $q$ sont tous deux pairs, ce qui contredit l'irréductibilité.`],
['demo',L`$\frac13$ n'est pas décimal (démonstration exigible)`,L`Si $\frac13=\frac{a}{10^n}$, alors $10^n=3a$, donc $3$ diviserait $10^n=2^n5^n$. C'est impossible : la somme des chiffres de $10^n$ vaut $1$, qui n'est pas un multiple de $3$.`]],
err:[L`Croire qu'un résultat affiché à la calculatrice est décimal : $\frac13\approx0{,}3333$ n'est qu'une valeur approchée.`,'Dire que tous les nombres premiers sont impairs : 2 est premier et pair.','Oublier que 1 n’est pas premier (il n’a qu’un seul diviseur).']},

{id:'s-reels',dom:'nc',t:'Intervalles, inégalités, valeur absolue',why:'Décrire des ensembles de réels et comparer des nombres de façon rigoureuse.',g:['s_int','s_abs','s_ineq'],b:[
['def','Intervalles de ℝ',T(['Intervalle','Inégalité','Représentation'],[[L`$[a\,;b]$`,L`$a\leq x\leq b$`,'bornes incluses'],[L`$]a\,;b[$`,L`$a\lt x\lt b$`,'bornes exclues'],[L`$[a\,;+\infty[$`,L`$x\geq a$`,'demi-droite fermée'],[L`$]-\infty\,;b[$`,L`$x\lt b$`,'demi-droite ouverte']]),1],
['def','Intersection et réunion',L`$I\cap J$ : réels appartenant à $I$ <b>et</b> à $J$. $I\cup J$ : réels appartenant à $I$ <b>ou</b> à $J$.`],
['def','Valeur absolue',L`$|x|=x$ si $x\geq0$ et $|x|=-x$ si $x\lt0$. $|a-b|$ est la <b>distance</b> entre $a$ et $b$ sur la droite graduée.`],
['prop','Valeur absolue et intervalles',L`Pour $r\geq0$ : $|x-a|\leq r\iff a-r\leq x\leq a+r\iff x\in[a-r\,;a+r]$.`],
['prop','Opérations sur les inégalités',L`<ul><li>Ajouter un même nombre conserve l'ordre.</li><li>Multiplier par un nombre <b>positif</b> conserve l'ordre, par un nombre <b>négatif</b> l'inverse.</li><li>Si $0\lt a\lt b$, alors $a^2\lt b^2$, $\sqrt a\lt\sqrt b$ et $\frac1a\gt\frac1b$.</li></ul>`],
['meth','Comparer deux nombres',L`On étudie le <b>signe de la différence</b>. Exemple : pour $a\in]0\,;1[$, $a^2-a=a(a-1)\lt0$, donc $a^2\lt a$.`],
['ex','Encadrement et arrondi',L`$\pi\in[3{,}14\,;3{,}15]$ : c'est un encadrement d'amplitude $10^{-2}$. L'arrondi au centième de $\pi$ est $3{,}14$.`]],
err:[L`Écrire $[-\infty\,;3]$ : du côté de l'infini, le crochet est toujours ouvert.`,'Oublier de changer le sens de l’inégalité quand on multiplie par un négatif.',L`Penser que $|a+b|=|a|+|b|$ : c'est faux, par exemple $|1+(-1)|=0$.`]},

{id:'s-calcul',dom:'nc',t:'Calcul littéral, puissances et racines',why:'Transformer une expression pour la rendre utile : développer, factoriser, simplifier.',g:['s_pow','s_sqrt','s_dev','s_fact'],b:[
['prop','Règles sur les puissances',L`Pour $a,b\neq0$ et $n,m\in\mathbb{Z}$ : $a^n a^m=a^{n+m}$, $\frac{a^n}{a^m}=a^{n-m}$, $(a^n)^m=a^{nm}$, $(ab)^n=a^nb^n$, $a^{-n}=\frac1{a^n}$, $a^0=1$.`],
['def','Écriture scientifique',L`Tout décimal non nul s'écrit $a\times10^n$ avec $1\leq a\lt10$ et $n\in\mathbb{Z}$. Exemple : $0{,}00052=5{,}2\times10^{-4}$.`],
['prop','Racines carrées',L`Pour $a,b\geq0$ : $\sqrt{ab}=\sqrt a\sqrt b$ et $\sqrt{\frac ab}=\frac{\sqrt a}{\sqrt b}$ ($b\gt0$). Pour tout réel $a$ : $\sqrt{a^2}=|a|$.<br><b>Mais</b> $\sqrt{a+b}\neq\sqrt a+\sqrt b$ en général.`],
['prop','Identités remarquables',L`$(a+b)^2=a^2+2ab+b^2$<br>$(a-b)^2=a^2-2ab+b^2$<br>$(a+b)(a-b)=a^2-b^2$`],
['meth','Factoriser en trois réflexes',L`<ol><li>Chercher un <b>facteur commun</b> : $3x^2-6x=3x(x-2)$.</li><li>Reconnaître une <b>identité remarquable</b> : $x^2-9=(x-3)(x+3)$.</li><li>Sinon, développer puis chercher à nouveau.</li></ol>`],
['meth','Supprimer une racine au dénominateur',L`$\frac{1}{\sqrt a}=\frac{\sqrt a}{a}$. Pour $\frac{1}{\sqrt a-b}$, on multiplie par la <b>quantité conjuguée</b> $\sqrt a+b$ : $\frac{1}{\sqrt5-2}=\frac{\sqrt5+2}{5-4}=\sqrt5+2$.`],
['ex','Simplifier une racine',L`$\sqrt{50}=\sqrt{25\times2}=5\sqrt2$ et $\sqrt{12}+\sqrt{27}=2\sqrt3+3\sqrt3=5\sqrt3$.`]],
err:[L`$(a+b)^2=a^2+b^2$ : on oublie le double produit $2ab$.`,L`$-3^2=-9$ alors que $(-3)^2=9$.`,L`$\sqrt{9+16}=5$ et non $3+4=7$.`,L`$2^3\times2^4=2^7$ et non $2^{12}$.`]},

{id:'s-equations',dom:'nc',t:'Équations et inéquations',why:'Résoudre algébriquement ou graphiquement, et présenter l’ensemble des solutions.',g:['s_eq','s_ineq','s_signe'],b:[
['prop','Équations équivalentes',L`On obtient une équation équivalente en ajoutant ou en soustrayant un même nombre aux deux membres, ou en les multipliant ou divisant par un même nombre <b>non nul</b>.`],
['prop','Équation produit nul',L`$A\times B=0\iff A=0$ ou $B=0$.`],
['prop','Équation $x^2=a$',L`Si $a\gt0$ : deux solutions $\sqrt a$ et $-\sqrt a$. Si $a=0$ : une seule solution, $0$. Si $a\lt0$ : aucune solution réelle.`],
['prop','Équation quotient nul',L`$\frac AB=0\iff A=0$ et $B\neq0$. On commence toujours par chercher les <b>valeurs interdites</b>.`],
['prop',L`Signe de $ax+b$ ($a\neq0$)`,T(['$x$','$-\\infty$','','$-\\frac ba$','','$+\\infty$'],[['$ax+b$','','signe de $-a$','$0$','signe de $a$','']])+'On retient : « signe de a à droite de la racine ».',1],
['meth','Inéquation produit ou quotient',L`<ol><li>Tout ramener à « … $\geq0$ » (ou $\lt0$…).</li><li>Factoriser.</li><li>Dresser un tableau de signes (une ligne par facteur).</li><li>Lire les intervalles, en faisant attention aux bornes et aux valeurs interdites.</li></ol>`],
['ex','Un exemple complet',L`$(2x-4)(x+3)\leq0$ : $2x-4$ s'annule en $2$ et $x+3$ en $-3$. Le produit est négatif entre les racines, donc $S=[-3\,;2]$.`],
['meth','Résolution graphique',L`Les solutions de $f(x)=k$ sont les abscisses des points de $\mathcal C_f$ d'ordonnée $k$. Celles de $f(x)\lt g(x)$ sont les abscisses où $\mathcal C_f$ est strictement au-dessous de $\mathcal C_g$.`]],
err:[L`Diviser par $x$ : dans $x^2=3x$, on perd la solution $x=0$. Il faut factoriser : $x(x-3)=0$.`,'Oublier les valeurs interdites dans une équation quotient.','Mettre les racines dans l’ensemble des solutions d’une inéquation stricte.']},

{id:'s-vecteurs',dom:'geo',t:'Vecteurs du plan',why:'Les vecteurs codent les déplacements : ils permettent de démontrer alignement et parallélisme par le calcul.',g:['s_vec','s_det'],b:[
['def','Vecteur et égalité',L`Le vecteur $\overrightarrow{AB}$ est associé à la translation qui envoie $A$ sur $B$ : il a une direction, un sens et une norme $AB$.<br>$\overrightarrow{AB}=\overrightarrow{DC}\iff ABCD$ est un parallélogramme (éventuellement aplati).`],
['prop','Relation de Chasles',L`$\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$. $I$ milieu de $[AB]\iff\overrightarrow{AI}=\overrightarrow{IB}$.`],
['prop','Coordonnées',L`$\overrightarrow{AB}(x_B-x_A\,;y_B-y_A)$. Si $\vec u(x\,;y)$ et $\vec v(x'\,;y')$ : $\vec u+\vec v(x+x'\,;y+y')$ et $k\vec u(kx\,;ky)$.<br>Milieu : $I\left(\frac{x_A+x_B}2\,;\frac{y_A+y_B}2\right)$.`],
['prop','Norme (repère orthonormé)',L`$\|\vec u\|=\sqrt{x^2+y^2}$ et $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.`],
['def','Déterminant',L`$\det(\vec u,\vec v)=\begin{vmatrix}x&x'\\y&y'\end{vmatrix}=xy'-x'y$.`],
['thm','Critère de colinéarité',L`$\vec u$ et $\vec v$ sont colinéaires $\iff\det(\vec u,\vec v)=0$.<br><b>Conséquences :</b> $A,B,C$ alignés $\iff\overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires ; $(AB)\parallel(CD)\iff\overrightarrow{AB}$ et $\overrightarrow{CD}$ colinéaires.`],
['ex','Prouver un alignement',L`$A(1\,;2)$, $B(3\,;5)$, $C(7\,;11)$ : $\overrightarrow{AB}(2\,;3)$ et $\overrightarrow{AC}(6\,;9)$. On a $\det=2\times9-6\times3=0$, donc les points sont alignés.`],
['meth','Nature d’un quadrilatère',L`Parallélogramme : $\overrightarrow{AB}=\overrightarrow{DC}$. Losange : en plus, deux côtés consécutifs de même longueur. Rectangle : en plus, des diagonales de même longueur.`]],
err:[L`Inverser l'ordre : $\overrightarrow{AB}(x_A-x_B\,;\dots)$ donne le vecteur $\overrightarrow{BA}$.`,'Calculer xx′ − yy′ au lieu de xy′ − x′y.','Utiliser la formule de la norme dans un repère non orthonormé.']},

{id:'s-droites',dom:'geo',t:'Droites du plan et systèmes',why:'Passer d’une droite à son équation, et lire l’intersection de deux droites comme un système.',g:['s_aff','s_droite','s_sys'],b:[
['def','Vecteur directeur',L`Un vecteur non nul $\vec u$ est un <b>vecteur directeur</b> de $d$ s'il existe deux points $A,B$ de $d$ tels que $\vec u=\overrightarrow{AB}$.`],
['thm','Équation cartésienne',L`Toute droite admet une équation de la forme $ax+by+c=0$ avec $(a\,;b)\neq(0\,;0)$. Le vecteur $\vec u(-b\,;a)$ en est un vecteur directeur.<br>$M(x\,;y)\in d\iff\det(\overrightarrow{AM},\vec u)=0$.`],
['prop','Équation réduite',L`Une droite non verticale a une unique équation $y=mx+p$ : $m$ est le <b>coefficient directeur</b> (pente) et $p$ l'<b>ordonnée à l'origine</b>. Un vecteur directeur est $(1\,;m)$, et $m=\frac{y_B-y_A}{x_B-x_A}$.<br>Une droite verticale a une équation $x=k$.`],
['prop','Droites parallèles',L`Deux droites non verticales sont parallèles si et seulement si elles ont le même coefficient directeur, c'est-à-dire des vecteurs directeurs colinéaires.`],
['def','Système de deux équations',L`$\begin{cases}ax+by=e\\a'x+b'y=f\end{cases}$. Une solution est un couple $(x\,;y)$ qui vérifie les deux équations : c'est l'intersection des deux droites.`],
['prop','Nombre de solutions',L`Si $ab'-a'b\neq0$ : une unique solution (droites sécantes). Sinon, aucune solution (droites strictement parallèles) ou une infinité (droites confondues).`],
['meth','Résoudre un système',L`<b>Substitution :</b> on isole une inconnue dans une équation, puis on la remplace dans l'autre.<br><b>Combinaison :</b> on multiplie les lignes pour éliminer une inconnue par addition ou soustraction.`]],
err:['Confondre le coefficient directeur et l’ordonnée à l’origine.',L`Oublier qu'une droite verticale n'a pas d'équation réduite $y=mx+p$.`,'Ne pas vérifier la solution d’un système dans les deux équations.']},

{id:'s-fonctions',dom:'fn',t:'Fonctions : généralités et fonctions de référence',why:'Une fonction associe à chaque nombre une image. On l’étudie par le calcul et par sa courbe.',g:['s_img','s_aff'],b:[
['def','Vocabulaire',L`Une fonction $f$ définie sur $D$ associe à chaque $x\in D$ un unique réel $f(x)$, l'<b>image</b> de $x$. Si $f(x)=y$, on dit que $x$ est <b>un antécédent</b> de $y$.<br>Courbe : $M(x\,;y)\in\mathcal C_f\iff x\in D$ et $y=f(x)$.`],
['meth','Lire un graphique',L`Image de $a$ : on part de $a$ sur l'axe des abscisses et on lit l'ordonnée du point de la courbe. Antécédents de $b$ : on trace la droite $y=b$ et on lit les abscisses des points d'intersection.`],
['def','Fonctions affines',L`$f(x)=mx+p$ : la courbe est une droite. Pour $p=0$, la fonction est linéaire (proportionnalité). $f$ est croissante si $m\gt0$, décroissante si $m\lt0$, constante si $m=0$.`],
['def','Fonctions de référence',T(['Fonction','Définie sur','Courbe'],[['$x\\mapsto x^2$','$\\mathbb{R}$','parabole, symétrique par rapport à l’axe des ordonnées'],['$x\\mapsto\\frac1x$','$\\mathbb{R}^*$','hyperbole, symétrique par rapport à l’origine'],['$x\\mapsto|x|$','$\\mathbb{R}$','« V » de sommet l’origine']]),1],
['ex','Calculer image et antécédents',L`$f(x)=x^2-2x$. Image de $-1$ : $f(-1)=1+2=3$. Antécédents de $0$ : $x(x-2)=0$, donc $x=0$ ou $x=2$.`],
['rem','Valeur absolue',L`$|x|=\sqrt{x^2}$. La fonction valeur absolue vaut $-x$ sur $]-\infty\,;0]$ et $x$ sur $[0\,;+\infty[$ : sa courbe est formée de deux demi-droites.`]],
err:['Confondre image et antécédent.','Croire qu’un nombre a toujours un seul antécédent.','Oublier l’ensemble de définition (par exemple x = 0 pour 1/x).']},

{id:'s-variations',dom:'fn',t:'Variations et extremums',why:'Décrire comment évolue une fonction pour comparer des images et trouver des maximums.',g:['s_var2'],b:[
['def','Sens de variation',L`$f$ est <b>croissante</b> sur $I$ si pour tous $a\lt b$ de $I$, $f(a)\leq f(b)$. Elle est <b>décroissante</b> si $f(a)\geq f(b)$. Avec des inégalités strictes, on parle de stricte monotonie.`],
['def','Extremums',L`$M$ est le <b>maximum</b> de $f$ sur $I$ s'il existe $a\in I$ avec $f(a)=M$ et $f(x)\leq M$ pour tout $x\in I$. Même définition pour le minimum, avec $f(x)\geq m$.`],
['prop','Variations des fonctions de référence',L`<ul><li>Carré et valeur absolue : décroissantes sur $]-\infty\,;0]$, croissantes sur $[0\,;+\infty[$, avec un minimum $0$ en $0$.</li><li>Inverse : décroissante sur $]-\infty\,;0[$ et sur $]0\,;+\infty[$.</li><li>Affine : selon le signe de $m$.</li></ul>`],
['demo',L`La fonction carré est croissante sur $[0\,;+\infty[$`,L`Soit $0\leq a\lt b$. Alors $b^2-a^2=(b-a)(b+a)$. On a $b-a\gt0$ et $b+a\gt0$, donc $b^2-a^2\gt0$.`],
['meth','Encadrer à l’aide des variations',L`Si $x\in[-3\,;2]$ : la fonction carré décroît sur $[-3\,;0]$ puis croît sur $[0\,;2]$. Le minimum vaut $0$ et le maximum $\max(9\,;4)=9$, donc $0\leq x^2\leq9$.`],
['def','Tableau de variations',L`Il résume le sens de variation avec des flèches et indique les valeurs aux bornes et aux extremums.`]],
err:[L`Écrire « $x\in[-3\,;2]$ donc $9\leq x^2\leq4$ » : la fonction carré n'est pas monotone sur cet intervalle.`,'Appliquer la fonction inverse sans changer le sens des inégalités.']},

{id:'s-info',dom:'sp',t:'Information chiffrée',why:'Proportions, pourcentages et évolutions : des outils de tous les jours et des automatismes de l’épreuve anticipée.',g:['s_pct','s_recip','s_propp'],b:[
['def','Proportion',L`La proportion d'une sous-population $A$ dans $E$ est $p=\frac{n_A}{n_E}\in[0\,;1]$. Proportion de proportion : si $A\subset B\subset E$, alors $p=p_{A/B}\times p_{B/E}$.`],
['def','Taux d’évolution et coefficient multiplicateur',L`De $V_D$ à $V_A$ : $t=\frac{V_A-V_D}{V_D}$ et $CM=\frac{V_A}{V_D}=1+t$. Une hausse de $t\,\%$ correspond à $CM=1+\frac{t}{100}$, une baisse à $CM=1-\frac{t}{100}$.`],
['prop','Évolutions successives et réciproque',L`Des évolutions successives se <b>multiplient</b> : $CM=CM_1\times CM_2$. L'évolution réciproque a pour coefficient $\frac1{CM}$.`],
['meth','Retrouver une valeur initiale',L`$V_D=\frac{V_A}{CM}$. Exemple : après une hausse de $25\,\%$, le prix vaut $150$ €, donc $V_D=\frac{150}{1{,}25}=120$ €.`],
['ex','Le piège classique',L`$+20\,\%$ puis $-20\,\%$ : $CM=1{,}2\times0{,}8=0{,}96$, soit une baisse de $4\,\%$.`],
['rem','Points de pourcentage',L`Un taux qui passe de $10\,\%$ à $12\,\%$ augmente de $2$ <b>points</b>, soit une hausse de $20\,\%$.`]],
err:['Additionner des pourcentages successifs.','Calculer l’évolution réciproque en changeant seulement le signe du taux.','Confondre points de pourcentage et pourcentage d’évolution.']},

{id:'s-stats',dom:'sp',t:'Statistique descriptive',why:'Résumer une série par un indicateur de position et un indicateur de dispersion.',g:['s_stat','s_ecart'],b:[
['def','Moyenne',L`$\bar x=\frac{n_1x_1+\dots+n_px_p}{N}=\sum f_ix_i$. Linéarité : la moyenne de $ax+b$ vaut $a\bar x+b$.`],
['def','Médiane et quartiles',L`La <b>médiane</b> partage la série <b>ordonnée</b> en deux groupes de même effectif. $Q_1$ est la plus petite valeur telle qu'au moins $25\,\%$ des valeurs lui soient inférieures ou égales ; $Q_3$ de même avec $75\,\%$. L'écart interquartile vaut $Q_3-Q_1$.`],
['def','Variance et écart type',L`$V=\frac1N\sum n_i(x_i-\bar x)^2$ et $\sigma=\sqrt V$. L'écart type mesure la dispersion des valeurs autour de la moyenne, dans la même unité que les données.`],
['def','Histogramme',L`Pour des données regroupées en classes, l'<b>aire</b> de chaque rectangle est proportionnelle à l'effectif de la classe. Si les classes ont des largeurs différentes, la hauteur n'est pas l'effectif.`],
['meth','Choisir ses indicateurs',L`Le couple (médiane ; écart interquartile) est peu sensible aux valeurs extrêmes. Le couple (moyenne ; écart type) prend en compte toutes les valeurs.`],
['ex','Calcul rapide',L`Série $8\,;10\,;12\,;14\,;16$ : $\bar x=12$, écarts au carré $16\,;4\,;0\,;4\,;16$, d'où $V=8$ et $\sigma=2\sqrt2\approx2{,}83$.`]],
err:['Chercher la médiane sans ranger la série.','Tracer un histogramme à classes inégales avec la hauteur égale à l’effectif.']},

{id:'s-croise',dom:'sp',t:'Croisement de deux variables qualitatives',why:'Lire un tableau croisé et calculer des fréquences conditionnelles, première étape vers les probabilités conditionnelles.',g:['s_croise'],b:[
['def','Tableau croisé d’effectifs',L`Il répartit une population selon deux critères, par exemple le genre et le choix d'une spécialité. La dernière ligne et la dernière colonne contiennent les <b>effectifs marginaux</b>.`],
['def','Fréquences',L`<b>Marginale :</b> effectif d'une ligne (ou colonne) divisé par l'effectif total.<br><b>Conditionnelle :</b> fréquence de $B$ parmi $A$, égale à $\frac{n(A\cap B)}{n(A)}$. On divise par le total de la ligne ou de la colonne de $A$.`],
['meth','Bien lire la question',L`« Parmi les filles, la proportion d'élèves de spécialité » : on divise par le total des <b>filles</b>. « Parmi les élèves de spécialité, la proportion de filles » : on divise par le total de la <b>spécialité</b>. Ce ne sont pas les mêmes nombres.`],
['ex','Exemple',T(['','Maths','Pas maths','Total'],[['Filles','60','40','100'],['Garçons','45','55','100'],['Total','105','95','200']])+L`Fréquence de maths parmi les filles : $\frac{60}{100}=0{,}6$. Fréquence de filles parmi les élèves de maths : $\frac{60}{105}\approx0{,}57$.`,1]],
err:['Diviser par le total général au lieu du total de la sous-population.','Confondre « proportion de A parmi B » et « proportion de B parmi A ».']},

{id:'s-probas',dom:'sp',t:'Probabilités et probabilités conditionnelles',why:'Modéliser le hasard, et mettre à jour une probabilité quand on dispose d’une information.',g:['s_proba','p_cond'],b:[
['def','Vocabulaire',L`Univers $\Omega$ : ensemble des issues. Un événement est une partie de $\Omega$. Une loi de probabilité associe à chaque issue un nombre de $[0\,;1]$, la somme valant $1$. En cas d'<b>équiprobabilité</b> : $P(A)=\frac{\text{card}(A)}{\text{card}(\Omega)}$.`],
['prop','Règles de calcul',L`$P(\bar A)=1-P(A)$ et $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`],
['def','Probabilité conditionnelle',L`Si $P(A)\neq0$ : $P_A(B)=\frac{P(A\cap B)}{P(A)}$, la probabilité de $B$ sachant $A$. Donc $P(A\cap B)=P(A)\times P_A(B)$.`],
['prop','Arbre pondéré',L`<ul><li>La somme des probabilités des branches issues d'un même nœud vaut $1$.</li><li>La probabilité d'un chemin est le produit des probabilités de ses branches.</li><li>Formule des probabilités totales : $P(B)=P(A\cap B)+P(\bar A\cap B)$.</li></ul>`],
['meth','Tableau croisé ou arbre ?',L`Si l'énoncé donne des effectifs selon deux critères, on utilise un tableau croisé. S'il donne des proportions « parmi … », on utilise un arbre. Les deux représentent la même situation.`],
['ex','Test de dépistage',L`$P(M)=0{,}1$, $P_M(T)=0{,}9$, $P_{\bar M}(T)=0{,}2$. Alors $P(T)=0{,}1\times0{,}9+0{,}9\times0{,}2=0{,}27$ et $P_T(M)=\frac{0{,}09}{0{,}27}=\frac13$.`]],
err:L`Confondre $P_A(B)$ et $P(A\cap B)$.|Confondre $P_A(B)$ et $P_B(A)$.|Oublier de vérifier que les branches d'un nœud ont une somme égale à 1.`.split('|')},

{id:'s-logique',dom:'tr',t:'Logique, raisonnement et Python',why:'Les outils transversaux : bien raisonner, bien rédiger et programmer de petits algorithmes.',g:[],b:[
['def','Implication et équivalence',L`« $P\Rightarrow Q$ » : si $P$ est vraie, alors $Q$ est vraie. Sa <b>réciproque</b> est $Q\Rightarrow P$ et sa <b>contraposée</b> est $\text{non }Q\Rightarrow\text{non }P$ (équivalente à l'implication). « $P\iff Q$ » signifie que l'implication et sa réciproque sont vraies.`],
['def','Quantificateurs',L`« Pour tout $x$ » ($\forall$) et « il existe $x$ » ($\exists$). Pour montrer qu'une affirmation « pour tout » est fausse, un seul <b>contre-exemple</b> suffit.`],
['meth','Types de raisonnement',L`Direct, par disjonction des cas (par exemple $n$ pair ou impair), par contraposée, par l'absurde (comme pour $\sqrt2$ irrationnel), par contre-exemple.`],
['def','Python : l’essentiel','<pre><code>def f(x):\n    return x**2 - 3*x + 1\n\nfor i in range(5):      # i = 0, 1, 2, 3, 4\n    print(i, f(i))\n\nn = 0\nwhile 2**n &lt; 1000:     # boucle conditionnelle\n    n = n + 1\nprint(n)               # 10</code></pre>',1],
['meth','Lire un algorithme',L`Fais un tableau avec une colonne par variable et une ligne par tour de boucle. C'est la meilleure façon de prévoir ce que le programme affiche.`]],
err:['Croire qu’un exemple prouve une affirmation « pour tout ».','Confondre la réciproque et la contraposée.',L`En Python, confondre $=$ (affectation) et $==$ (test d'égalité).`]}
]};

/* ======================= PREMIÈRE ======================= */
C.p={nom:'Première',prog:'Programme de spécialité mathématiques de Première générale (BO n° 14 du 2 avril 2026, en vigueur depuis la rentrée 2026). Épreuve anticipée de mathématiques en fin d’année.',
dom:[['al','Algèbre'],['an','Analyse'],['geo','Géométrie'],['pr','Probabilités'],['tr','Automatismes et outils']],ch:[
{id:'p-second',dom:'al',t:'Second degré',why:'Les trinômes modélisent trajectoires, aires et bénéfices : savoir les factoriser et étudier leur signe est indispensable.',g:['p_deg2','p_canon','p_ineq2'],b:[
['def','Trinôme et forme canonique',L`$f(x)=ax^2+bx+c$ ($a\neq0$) s'écrit $f(x)=a(x-\alpha)^2+\beta$ avec $\alpha=-\frac{b}{2a}$ et $\beta=f(\alpha)$. La parabole a pour sommet $S(\alpha\,;\beta)$ et pour axe de symétrie la droite $x=\alpha$.`],
['thm','Discriminant et racines',T(['$\\Delta=b^2-4ac$','Solutions de $f(x)=0$','Factorisation'],[['$\\Delta\\gt0$','$x_{1,2}=\\frac{-b\\pm\\sqrt\\Delta}{2a}$','$a(x-x_1)(x-x_2)$'],['$\\Delta=0$','$x_0=-\\frac{b}{2a}$','$a(x-x_0)^2$'],['$\\Delta\\lt0$','aucune','impossible dans $\\mathbb{R}$']]),1],
['prop','Somme et produit des racines',L`Si $\Delta\geq0$ : $x_1+x_2=-\frac ba$ et $x_1x_2=\frac ca$. C'est très utile pour trouver une racine à partir d'une racine évidente.`],
['thm','Signe du trinôme',L`Le trinôme est du <b>signe de $a$</b> sauf entre ses racines (lorsqu'elles existent). Si $\Delta\lt0$, il garde le signe de $a$ sur tout $\mathbb{R}$.`],
['meth','Résoudre une inéquation du second degré',L`<ol><li>Tout passer à gauche : $ax^2+bx+c\gt0$.</li><li>Calculer $\Delta$ et les racines.</li><li>Appliquer la règle du signe, à l'aide d'un tableau.</li><li>Conclure avec des intervalles (bornes incluses si l'inégalité est large).</li></ol>`],
['demo','Des racines à la forme canonique',L`$ax^2+bx+c=a\left[\left(x+\frac b{2a}\right)^2-\frac{\Delta}{4a^2}\right]$. Si $\Delta\geq0$, on factorise $A^2-B^2$ avec $B=\frac{\sqrt\Delta}{2a}$, ce qui donne les deux racines.`],
['ex','Exemple',L`$2x^2-x-1$ : $1$ est racine évidente. Le produit des racines vaut $\frac ca=-\frac12$, donc l'autre racine est $-\frac12$. On en déduit $2x^2-x-1=2(x-1)\left(x+\frac12\right)$.`]],
err:L`Calculer $\Delta$ avec $-b^2$ quand $b$ est négatif : il faut $(-3)^2=9$.|Oublier le facteur $a$ dans la factorisation.|Annoncer le signe sans tenir compte du signe de $a$.`.split('|')},

{id:'p-suites',dom:'al',t:'Suites numériques',why:'Modéliser des phénomènes discrets (populations, placements, remboursements) et étudier leur évolution.',g:['p_arith','p_geo','p_suite_var','p_rec'],b:[
['def','Modes de génération',L`<b>Explicite :</b> $u_n=f(n)$, par exemple $u_n=n^2+1$.<br><b>Par récurrence :</b> $u_0$ donné et $u_{n+1}=f(u_n)$, par exemple $u_{n+1}=2u_n-3$.`],
['meth','Sens de variation',L`On étudie le signe de $u_{n+1}-u_n$. Si tous les termes sont strictement positifs, on peut aussi comparer $\frac{u_{n+1}}{u_n}$ à $1$. Pour $u_n=f(n)$, les variations de $f$ sur $[0\,;+\infty[$ suffisent.`],
['def','Suite arithmétique',L`$u_{n+1}=u_n+r$, donc $u_n=u_0+nr=u_p+(n-p)r$. Elle est croissante si $r\gt0$ et décroissante si $r\lt0$. Ses points sont alignés.`],
['def','Suite géométrique',L`$u_{n+1}=q\,u_n$, donc $u_n=u_0\,q^n=u_p\,q^{n-p}$. Pour $u_0\gt0$ : croissante si $q\gt1$, décroissante si $0\lt q\lt1$.`],
['prop','Sommes',L`$1+2+\dots+n=\frac{n(n+1)}2$<br>$1+q+\dots+q^n=\frac{1-q^{n+1}}{1-q}$ ($q\neq1$)<br>Somme de termes consécutifs d'une suite arithmétique : $\text{(nombre de termes)}\times\frac{\text{premier}+\text{dernier}}2$.`],
['def','Comportement à l’infini (approche intuitive)',L`On observe si les termes se rapprochent d'un nombre (limite finie), deviennent aussi grands que l'on veut ($+\infty$), ou n'ont pas de limite comme $(-1)^n$, qui oscille.`],
['demo','Somme des n premiers entiers (exigible)',L`$S=1+2+\dots+n$ et aussi $S=n+(n-1)+\dots+1$. En ajoutant terme à terme : $2S=n(n+1)$, donc $S=\frac{n(n+1)}{2}$.`],
['ex','Calculer des termes en Python','<pre><code>u = 5\nL = [u]\nfor n in range(10):\n    u = 0.8*u + 2\n    L.append(u)\nprint(L)   # liste des 11 premiers termes</code></pre>',1]],
err:L`Confondre $u_{n+1}$ et $u_n+1$.|Compter $n$ termes au lieu de $n+1$ dans $u_0+\dots+u_n$.|Écrire $u_n=u_1q^n$ : c'est $u_1q^{n-1}$.`.split('|')},

{id:'p-derivation',dom:'an',t:'Dérivation',why:'La dérivée mesure la vitesse de variation : elle donne les tangentes et les variations.',g:['p_taux','p_der','p_quot','p_tan'],b:[
['def','Nombre dérivé',L`Taux de variation entre $a$ et $a+h$ : $\frac{f(a+h)-f(a)}{h}$. Si ce taux tend vers un réel $\ell$ quand $h\to0$, $f$ est dérivable en $a$ et $f'(a)=\ell$.`],
['prop','Tangente',L`Si $f$ est dérivable en $a$, la tangente à $\mathcal C_f$ en $A(a\,;f(a))$ a pour coefficient directeur $f'(a)$ et pour équation $y=f'(a)(x-a)+f(a)$.`],
['prop','Dérivées usuelles',T(['$f(x)$','$f\'(x)$','Sur'],[['$k$','$0$','$\\mathbb{R}$'],['$x^n$ ($n\\geq1$)','$nx^{n-1}$','$\\mathbb{R}$'],['$\\frac1x$','$-\\frac1{x^2}$','$\\mathbb{R}^*$'],['$\\sqrt x$','$\\frac1{2\\sqrt x}$','$]0\\,;+\\infty[$'],['$e^x$','$e^x$','$\\mathbb{R}$']]),1],
['prop','Opérations',L`$(u+v)'=u'+v'$, $(ku)'=ku'$, $(uv)'=u'v+uv'$, $\left(\frac1v\right)'=-\frac{v'}{v^2}$, $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$.`],
['rem','Non-dérivabilité',L`$x\mapsto\sqrt x$ et $x\mapsto|x|$ ne sont pas dérivables en $0$. Pour $|x|$, le taux vaut $1$ à droite et $-1$ à gauche.`],
['demo','Dérivée de $x^2$ en $a$',L`$\frac{(a+h)^2-a^2}{h}=\frac{2ah+h^2}{h}=2a+h\to2a$ quand $h\to0$, donc $f'(a)=2a$.`],
['meth','Calculer une dérivée sans erreur',L`<ol><li>Reconnaître la forme : somme, produit ou quotient.</li><li>Écrire $u$, $u'$, $v$, $v'$.</li><li>Appliquer la formule.</li><li>Simplifier, puis <b>factoriser</b> pour l'étude du signe.</li></ol>`]],
err:L`$(uv)'=u'v'$ : faux.|Oublier les parenthèses dans $u'v-uv'$.|Développer le dénominateur $v^2$ : on le laisse au carré, il est positif.`.split('|')},

{id:'p-variations',dom:'an',t:'Variations et extremums',why:'Le signe de la dérivée donne le sens de variation : c’est le cœur de l’étude de fonction.',g:['p_var','p_tan'],b:[
['thm','Dérivée et variations',L`Soit $f$ dérivable sur un intervalle $I$. Si $f'\geq0$ sur $I$, $f$ est croissante sur $I$. Si $f'\leq0$, elle est décroissante. Si $f'=0$, elle est constante. Si $f'\gt0$ sauf en des points isolés, $f$ est strictement croissante.`],
['thm','Extremum local',L`Si $f$ admet un extremum local en un point $a$ intérieur à $I$, alors $f'(a)=0$. Réciproquement, si $f'$ s'annule <b>en changeant de signe</b> en $a$, alors $f(a)$ est un extremum local.`],
['meth','Plan d’étude d’une fonction',L`<ol><li>Ensemble de définition.</li><li>Calcul de $f'(x)$.</li><li>Factorisation de $f'(x)$ et tableau de signes.</li><li>Tableau de variations avec les valeurs aux extremums.</li><li>Conclusion : extremums, nombre de solutions…</li></ol>`],
['meth','Démontrer une inégalité',L`Pour montrer $f(x)\geq g(x)$ sur $I$, on étudie $h=f-g$ et on montre que son minimum est positif ou nul.`],
['ex','Exemple',L`$f(x)=x^3-3x$ : $f'(x)=3(x-1)(x+1)$. $f$ croît sur $]-\infty\,;-1]$, décroît sur $[-1\,;1]$, puis croît. Maximum local $f(-1)=2$, minimum local $f(1)=-2$.`]],
err:['Confondre le signe de f (position de la courbe) et le signe de f′ (variations).',L`Conclure à un extremum dès que $f'(a)=0$ : pour $x^3$, $f'(0)=0$ mais il n'y a pas d'extremum.`]},

{id:'p-exp',dom:'an',t:'Fonction exponentielle',why:'La fonction des croissances proportionnelles : intérêts composés, populations, radioactivité.',g:['p_exp','p_expeq'],b:[
['def','Définition',L`Il existe une unique fonction dérivable sur $\mathbb{R}$ telle que $f'=f$ et $f(0)=1$. C'est la fonction <b>exponentielle</b>, notée $\exp$ ou $x\mapsto e^x$, avec $e=\exp(1)\approx2{,}718$.`],
['prop','Propriétés algébriques',L`$e^{a+b}=e^ae^b$, $e^{-a}=\frac1{e^a}$, $e^{a-b}=\frac{e^a}{e^b}$, $(e^a)^n=e^{na}$ et $e^x\gt0$ pour tout $x$.`],
['prop','Variations',L`$\exp'=\exp\gt0$, donc $\exp$ est strictement croissante sur $\mathbb{R}$ : $e^a=e^b\iff a=b$ et $e^a\lt e^b\iff a\lt b$.`],
['prop',L`Fonctions $x\mapsto e^{kx}$`,L`$(e^{kx})'=ke^{kx}$. Pour $k\gt0$, la fonction est croissante ; pour $k\lt0$, décroissante. La suite $(e^{na})$ est géométrique de raison $e^a$.`],
['meth','Équations et inéquations',L`On se ramène à $e^A=e^B$ ou $e^A\lt e^B$, puis on compare les exposants. Exemple : $e^{2x-1}\geq e^{x+3}\iff2x-1\geq x+3\iff x\geq4$.`],
['meth','Étudier $f(x)=u(x)e^x$',L`$f'(x)=(u'(x)+u(x))e^x$. Comme $e^x\gt0$, le signe de $f'$ est celui de $u'+u$.`]],
err:L`$e^a+e^b=e^{a+b}$ : faux.|Oublier que $e^x$ n'est jamais nul.|$(e^x)^2=e^{x^2}$ : faux, c'est $e^{2x}$.`.split('|')},

{id:'p-references',dom:'an',t:'Fonctions cube, racine et parité',why:'Compléter le catalogue des fonctions de référence et exploiter les symétries des courbes.',g:['p_parite'],b:[
['def','Fonction cube',L`$x\mapsto x^3$ est définie sur $\mathbb{R}$ et strictement croissante. Sa courbe est symétrique par rapport à l'origine, et $x^3$ a le même signe que $x$.`],
['def','Fonction racine carrée',L`$x\mapsto\sqrt x$ est définie sur $[0\,;+\infty[$ et strictement croissante, avec $\sqrt x^2=x$. Elle est dérivable sur $]0\,;+\infty[$.`],
['prop',L`Positions relatives sur $[0\,;1]$`,L`Pour $x\in[0\,;1]$ : $x^2\leq x\leq\sqrt x$. Pour $x\geq1$, l'ordre s'inverse : $\sqrt x\leq x\leq x^2$.`],
['def','Fonctions paires et impaires',L`Soit $f$ définie sur un ensemble symétrique par rapport à $0$.<br><b>Paire :</b> $f(-x)=f(x)$, courbe symétrique par rapport à l'axe des ordonnées (exemples : $x^2$, $|x|$).<br><b>Impaire :</b> $f(-x)=-f(x)$, courbe symétrique par rapport à l'origine (exemples : $x^3$, $\frac1x$).`],
['meth','Étudier la parité',L`On vérifie que l'ensemble de définition est symétrique, puis on calcule $f(-x)$ et on le compare à $f(x)$ et à $-f(x)$. Pour montrer qu'une fonction n'est ni paire ni impaire, un contre-exemple suffit, par exemple avec $f(1)$ et $f(-1)$.`],
['rem','Intérêt',L`Une fonction paire ou impaire s'étudie sur $[0\,;+\infty[$, puis on complète par symétrie.`]],
err:['Conclure « ni paire ni impaire » sans contre-exemple chiffré.','Oublier de vérifier que l’ensemble de définition est symétrique.']},

{id:'p-trigo',dom:'an',t:'Trigonométrie',why:'Repérer un point sur le cercle par un réel : base des phénomènes périodiques.',g:['p_trig'],b:[
['def','Cercle trigonométrique et radian',L`C'est le cercle de centre $O$, de rayon $1$, orienté dans le sens direct (inverse des aiguilles d'une montre). En « enroulant » la droite des réels, chaque réel $x$ correspond à un point $M(x)$. Les réels $x$ et $x+2k\pi$ donnent le même point. $\pi$ rad $=180^\circ$.`],
['def','Cosinus et sinus d’un réel',L`$\cos x$ et $\sin x$ sont les coordonnées de $M(x)$. On a $-1\leq\cos x\leq1$, $-1\leq\sin x\leq1$ et $\cos^2x+\sin^2x=1$.`],
['prop','Valeurs remarquables',T(['$x$','$0$','$\\frac\\pi6$','$\\frac\\pi4$','$\\frac\\pi3$','$\\frac\\pi2$','$\\pi$'],[['$\\cos x$','$1$','$\\frac{\\sqrt3}2$','$\\frac{\\sqrt2}2$','$\\frac12$','$0$','$-1$'],['$\\sin x$','$0$','$\\frac12$','$\\frac{\\sqrt2}2$','$\\frac{\\sqrt3}2$','$1$','$0$']]),1],
['prop','Angles associés',L`$\cos(-x)=\cos x$, $\sin(-x)=-\sin x$<br>$\cos(\pi-x)=-\cos x$, $\sin(\pi-x)=\sin x$<br>$\cos(\pi+x)=-\cos x$, $\sin(\pi+x)=-\sin x$`],
['meth','Mesure principale',L`On cherche $k$ tel que $x-2k\pi\in]-\pi\,;\pi]$. Exemple : $\frac{17\pi}{6}=\frac{5\pi}6+2\pi$, donc la mesure principale est $\frac{5\pi}6$, et $\cos\frac{17\pi}6=-\frac{\sqrt3}2$.`]],
err:['Mélanger degrés et radians dans un même calcul.','Ne pas dessiner le cercle pour retrouver les signes.']},

{id:'p-ps',dom:'geo',t:'Calcul vectoriel et produit scalaire',why:'Un nombre qui code longueurs et angles : orthogonalité, angles, distances.',g:['p_ps','p_alk'],b:[
['def','Définitions équivalentes',L`$\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$. Par projection : $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overrightarrow{AB}\cdot\overrightarrow{AH}$, où $H$ est le projeté orthogonal de $C$ sur $(AB)$.`],
['prop','En repère orthonormé',L`$\vec u(x\,;y)$, $\vec v(x'\,;y')$ : $\vec u\cdot\vec v=xx'+yy'$, et $\vec u\cdot\vec u=\|\vec u\|^2$.`],
['prop','Propriétés de calcul',L`Symétrie et bilinéarité : $\vec u\cdot(\vec v+\vec w)=\vec u\cdot\vec v+\vec u\cdot\vec w$.<br>Polarisation : $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$.`],
['thm','Orthogonalité',L`$\vec u\perp\vec v\iff\vec u\cdot\vec v=0$.`],
['thm','Formule d’Al-Kashi',L`Dans un triangle $ABC$ : $BC^2=AB^2+AC^2-2\,AB\times AC\cos\widehat{A}$. Avec un angle droit, on retrouve Pythagore.`],
['meth','Quelle formule choisir ?',L`Avec des coordonnées : $xx'+yy'$. Avec des longueurs et un angle : la formule du cosinus. Avec une figure et un angle droit : la projection.`]],
err:['Croire que le produit scalaire est un vecteur.',L`Écrire $\cos$ d'un angle en degrés dans une calculatrice réglée en radians.`]},

{id:'p-geo',dom:'geo',t:'Géométrie repérée',why:'Traduire droites et cercles par des équations pour résoudre des problèmes par le calcul.',g:['p_normale','p_cercle'],b:[
['def','Vecteur normal',L`Un vecteur non nul $\vec n$ est <b>normal</b> à une droite $d$ s'il est orthogonal à un vecteur directeur de $d$.`],
['thm','Équation via un vecteur normal',L`La droite passant par $A$ et de vecteur normal $\vec n(a\,;b)$ est l'ensemble des $M$ tels que $\overrightarrow{AM}\cdot\vec n=0$. Elle a une équation $ax+by+c=0$.`],
['thm','Équation d’un cercle',L`Le cercle de centre $\Omega(a\,;b)$ et de rayon $r$ a pour équation $(x-a)^2+(y-b)^2=r^2$.<br>Le cercle de diamètre $[AB]$ est l'ensemble des $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$.`],
['meth','Reconnaître un cercle',L`On complète les carrés : $x^2-6x=(x-3)^2-9$. Si l'on obtient $(x-a)^2+(y-b)^2=k$ avec $k\gt0$, c'est un cercle de rayon $\sqrt k$. Si $k=0$, c'est un point ; si $k\lt0$, l'ensemble est vide.`],
['ex','Projeté orthogonal',L`Le projeté $H$ de $M$ sur $d$ est l'intersection de $d$ avec la perpendiculaire à $d$ passant par $M$. Elle a pour vecteur directeur $\vec n$.`]],
err:['Confondre vecteur normal et vecteur directeur.',L`Oublier de vérifier $k\gt0$ avant de parler de rayon $\sqrt k$.`]},

{id:'p-cond',dom:'pr',t:'Probabilités conditionnelles et indépendance',why:'Décrire des expériences en plusieurs étapes et savoir quand une information change une probabilité.',g:['p_cond','p_indep'],b:[
['def','Probabilité conditionnelle',L`$P_A(B)=\frac{P(A\cap B)}{P(A)}$ si $P(A)\neq0$. Donc $P(A\cap B)=P(A)P_A(B)$.`],
['thm','Probabilités totales',L`Si $A_1,\dots,A_n$ forment une partition de l'univers : $P(B)=\sum P(A_i\cap B)=\sum P(A_i)P_{A_i}(B)$.`],
['def','Indépendance',L`$A$ et $B$ sont <b>indépendants</b> si $P(A\cap B)=P(A)P(B)$, autrement dit (si $P(A)\neq0$) $P_A(B)=P(B)$. Dans ce cas, $\bar A$ et $B$ le sont aussi.`],
['def','Succession d’épreuves indépendantes',L`Pour deux épreuves indépendantes, la probabilité d'un couple de résultats est le produit des probabilités. On la représente par un arbre où les branches de second niveau sont identiques.`],
['meth','Rédiger avec un arbre',L`<ol><li>Nommer les événements.</li><li>Traduire chaque donnée de l'énoncé (« parmi » donne une probabilité conditionnelle).</li><li>Construire l'arbre et compléter les branches à $1$.</li><li>Appliquer la formule des probabilités totales, puis inverser le conditionnement avec la définition.</li></ol>`]],
err:['Confondre indépendants et incompatibles (A ∩ B vide).',L`Lire $0{,}3$ comme $P(A\cap B)$ alors que l'énoncé donne $P_A(B)$.`]},

{id:'p-va',dom:'pr',t:'Variables aléatoires',why:'Associer un nombre (gain, nombre de succès) au résultat d’une expérience, et prévoir sa moyenne.',g:['p_va','p_bern'],b:[
['def','Variable aléatoire et loi',L`Une variable aléatoire $X$ associe un réel à chaque issue. Sa <b>loi</b> donne les valeurs $x_i$ et les probabilités $P(X=x_i)$, dont la somme vaut $1$.`],
['def','Espérance, variance, écart type',L`$E(X)=\sum x_iP(X=x_i)$<br>$V(X)=\sum(x_i-E(X))^2P(X=x_i)=E(X^2)-E(X)^2$<br>$\sigma(X)=\sqrt{V(X)}$`],
['prop','Transformation affine',L`$E(aX+b)=aE(X)+b$ et $V(aX+b)=a^2V(X)$.`],
['def','Épreuves de Bernoulli répétées',L`Une épreuve de Bernoulli a deux issues : succès avec probabilité $p$, échec avec $1-p$. En la répétant $n$ fois ($n\leq4$ dans le programme) de façon indépendante, on construit un arbre. Chaque chemin à $k$ succès a pour probabilité $p^k(1-p)^{n-k}$.`],
['meth','Interpréter l’espérance',L`$E(X)$ est la moyenne des valeurs de $X$ sur un grand nombre de répétitions. Pour un jeu : $E\gt0$, il est favorable au joueur ; $E=0$, il est équitable.`],
['rem','Expérimentation (Python)','On simule un grand nombre d’expériences et l’on observe que la moyenne des résultats se rapproche de l’espérance.<pre><code>from random import random\ndef gain():\n    return 5 if random() &lt; 0.2 else -1\nprint(sum(gain() for _ in range(10000)) / 10000)</code></pre>',1]],
err:L`Oublier de vérifier que la somme des probabilités vaut $1$.|Écrire $V(aX+b)=aV(X)+b$.`.split('|')},

{id:'p-auto',dom:'tr',t:'Automatismes et épreuve anticipée',why:'L’épreuve anticipée de fin de Première commence par un QCM d’automatismes, sans calculatrice.',g:[],auto:1,b:[
['rem','L’épreuve en bref',L`Épreuve écrite de <b>2 h</b>, <b>sans calculatrice</b>, notée sur 20 :<ul><li>Partie 1 (6 points) : <b>QCM d'automatismes</b> ;</li><li>Partie 2 (14 points) : exercices indépendants sur le programme.</li></ul>Les modalités précises sont fixées par note de service : vérifie-les auprès de ton professeur.`,1],
['def','Les automatismes à maîtriser',L`<ul><li>Calcul numérique : fractions, puissances, racines, écriture scientifique.</li><li>Calcul littéral : développer, factoriser, résoudre une équation simple.</li><li>Proportions et pourcentages : évolutions successives, réciproques, proportion de proportion.</li><li>Fonctions : lecture graphique, coefficient directeur, signe d'une expression affine.</li><li>Statistiques et probabilités : moyenne, médiane, événement contraire, tableau croisé.</li></ul>`],
['meth','Stratégie pour le QCM',L`Estime avant de calculer. Élimine les réponses absurdes (une probabilité supérieure à 1, un signe faux). Teste une valeur simple ($x=0$ ou $x=1$) pour vérifier une égalité littérale.`],
['meth','S’entraîner efficacement',L`Dix minutes par jour, en séries courtes et chronométrées. Note chaque erreur et refais la même question le lendemain. Le mode « QCM automatismes » de l'onglet Exercices génère des séries de 10 questions.`],
['def','Logique et Python (listes)','En Première, on utilise des listes Python :<pre><code>L = [n**2 for n in range(10)]   # liste en compréhension\nprint(L[3], len(L))           # 9 10\nL.append(100)</code></pre>',1]],
err:['Vouloir tout calculer en détail : un QCM se joue aussi à l’estimation.','Négliger les automatismes en pensant qu’ils sont faciles : ils valent 6 points sur 20.']}
]};

/* ======================= TERMINALE ======================= */
C.t={nom:'Terminale',prog:'Programme de spécialité mathématiques de Terminale (BO spécial n° 8 du 25 juillet 2019), en vigueur jusqu’à la session 2027, et programme de l’option maths expertes.',
dom:[['su','Suites'],['an','Analyse'],['ge','Géométrie dans l’espace'],['pr','Probabilités et dénombrement'],['ex','Maths expertes']],ch:[
{id:'t-suites',dom:'su',t:'Récurrence et limites de suites',why:'Démontrer une propriété pour tous les entiers et étudier le comportement d’une suite à l’infini.',g:['t_suite','t_ag'],b:[
['thm','Raisonnement par récurrence',L`Soit $\mathcal P(n)$ une propriété. Si $\mathcal P(n_0)$ est vraie (<b>initialisation</b>) et si, pour tout $n\geq n_0$, $\mathcal P(n)\Rightarrow\mathcal P(n+1)$ (<b>hérédité</b>), alors $\mathcal P(n)$ est vraie pour tout $n\geq n_0$.`],
['def','Limites',L`$u_n\to\ell$ si tout intervalle ouvert contenant $\ell$ contient tous les termes à partir d'un certain rang. $u_n\to+\infty$ si tout intervalle $]A\,;+\infty[$ contient tous les termes à partir d'un certain rang.`],
['prop','Opérations et formes indéterminées',L`Les limites se calculent terme à terme, sauf dans quatre formes indéterminées : $\infty-\infty$, $0\times\infty$, $\frac\infty\infty$ et $\frac00$.`],
['thm','Comparaison et gendarmes',L`Si $u_n\leq v_n$ et $u_n\to+\infty$, alors $v_n\to+\infty$.<br>Si $v_n\leq u_n\leq w_n$ avec $v_n\to\ell$ et $w_n\to\ell$, alors $u_n\to\ell$.`],
['thm','Convergence monotone',L`Toute suite croissante et majorée converge. Toute suite décroissante et minorée converge. Une suite croissante non majorée tend vers $+\infty$.`],
['prop','Suites géométriques',L`Si $q\gt1$ : $q^n\to+\infty$. Si $-1\lt q\lt1$ : $q^n\to0$. Si $q=1$, la suite est constante. Si $q\leq-1$, elle n'a pas de limite.`],
['meth','Suite arithmético-géométrique',L`$u_{n+1}=au_n+b$ avec $a\neq1$. On cherche $\ell$ tel que $\ell=a\ell+b$. Alors $v_n=u_n-\ell$ est géométrique de raison $a$, et $u_n=\ell+(u_0-\ell)a^n$.`],
['demo','Inégalité de Bernoulli (exigible)',L`Pour $a\gt0$, on montre par récurrence que $(1+a)^n\geq1+na$. Hérédité : $(1+a)^{n+1}\geq(1+na)(1+a)=1+(n+1)a+na^2\geq1+(n+1)a$. On en déduit que $q^n\to+\infty$ pour $q\gt1$.`]],
err:['Oublier l’initialisation, ou utiliser la conclusion dans l’hérédité.','Croire qu’une suite croissante et majorée par M a pour limite M.']},

{id:'t-limites',dom:'an',t:'Limites de fonctions',why:'Décrire le comportement d’une fonction aux bornes et repérer les asymptotes.',g:['t_lim'],b:[
['def','Limites et asymptotes',L`$\lim_{x\to+\infty}f(x)=\ell$ : la droite $y=\ell$ est <b>asymptote horizontale</b>. $\lim_{x\to a}f(x)=\pm\infty$ : la droite $x=a$ est <b>asymptote verticale</b>.`],
['prop','Croissances comparées',L`$\lim_{x\to+\infty}\frac{e^x}{x^n}=+\infty$, $\lim_{x\to-\infty}x^ne^x=0$, $\lim_{x\to+\infty}\frac{\ln x}{x}=0$, $\lim_{x\to0^+}x\ln x=0$.`],
['prop','Opérations et composition',L`Mêmes règles que pour les suites, avec les quatre formes indéterminées. Composition : si $u(x)\to b$ et $g(X)\to\ell$ quand $X\to b$, alors $g(u(x))\to\ell$.`],
['thm','Comparaison et encadrement',L`Si $f\leq g$ au voisinage de $+\infty$ et $f\to+\infty$, alors $g\to+\infty$. Le théorème des gendarmes s'applique aussi aux fonctions.`],
['meth','Lever une indétermination',L`Polynôme ou quotient : on factorise par le terme de plus haut degré. Racines : on multiplie par la quantité conjuguée. Avec exp ou ln : on se ramène à une croissance comparée.`],
['ex','Exemple',L`$\lim_{x\to+\infty}\frac{3x^2+1}{x^2-x}=\lim\frac{3+\frac1{x^2}}{1-\frac1x}=3$ : la droite $y=3$ est asymptote horizontale.`]],
err:['Écrire « ∞/∞ = 1 » ou « ∞ − ∞ = 0 ».','Oublier de préciser à gauche ou à droite pour une asymptote verticale.']},

{id:'t-continuite',dom:'an',t:'Continuité et théorème des valeurs intermédiaires',why:'Garantir l’existence de solutions d’une équation que l’on ne sait pas résoudre exactement.',g:['t_tvi'],b:[
['def','Continuité',L`$f$ est continue en $a$ si $\lim_{x\to a}f(x)=f(a)$ : on trace la courbe « sans lever le crayon ». Toute fonction dérivable est continue, mais la réciproque est fausse (exemple : $|x|$ en $0$).`],
['thm','Théorème des valeurs intermédiaires',L`Si $f$ est continue sur $[a\,;b]$, alors pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ admet au moins une solution dans $[a\,;b]$.`],
['thm','Corollaire (bijection)',L`Si de plus $f$ est <b>strictement monotone</b> sur $[a\,;b]$, la solution est <b>unique</b>. Le résultat s'étend aux intervalles ouverts en utilisant les limites.`],
['prop','Suites et continuité',L`Si $u_{n+1}=f(u_n)$, si $u_n\to\ell$ et si $f$ est continue en $\ell$, alors $f(\ell)=\ell$ : la limite est un point fixe.`],
['meth','Rédaction type bac',L`« $f$ est continue et strictement croissante sur $I$. $k$ est compris entre $f(a)$ et $f(b)$ (ou entre les limites). D'après le corollaire du TVI, l'équation $f(x)=k$ admet une unique solution $\alpha$ dans $I$. »`],
['ex','Dichotomie en Python','<pre><code>def dicho(f, a, b, eps):\n    while b - a &gt; eps:\n        m = (a + b) / 2\n        if f(a) * f(m) &lt;= 0:\n            b = m\n        else:\n            a = m\n    return a, b</code></pre>',1]],
err:['Oublier la stricte monotonie pour annoncer une solution unique.','Appliquer le TVI à une fonction non continue.']},

{id:'t-derivation',dom:'an',t:'Compléments de dérivation et convexité',why:'Dériver toutes les fonctions composées et étudier la courbure d’une courbe.',g:['t_comp','t_conv'],b:[
['prop','Dérivée d’une composée',L`$(g\circ u)'=u'\times g'\circ u$. Cas usuels : $(e^u)'=u'e^u$, $(u^n)'=nu'u^{n-1}$, $(\sqrt u)'=\frac{u'}{2\sqrt u}$, $(\ln u)'=\frac{u'}u$, et $(g(ax+b))'=ag'(ax+b)$.`],
['def','Dérivée seconde',L`$f''$ est la dérivée de $f'$.`],
['def','Convexité',L`$f$ est <b>convexe</b> sur $I$ si sa courbe est au-dessus de ses tangentes, ou de façon équivalente au-dessous de ses cordes. Elle est <b>concave</b> dans le cas contraire.`],
['thm','Caractérisation',L`Pour $f$ deux fois dérivable : $f$ convexe $\iff f'$ croissante $\iff f''\geq0$ sur $I$.`],
['def','Point d’inflexion',L`C'est un point où la courbe traverse sa tangente, c'est-à-dire où la convexité change. Si $f''$ s'annule <b>en changeant de signe</b>, on a un point d'inflexion.`],
['meth','Utiliser la convexité',L`Si $f$ est convexe, alors $f(x)\geq f(a)+f'(a)(x-a)$. Exemple : $e^x\geq1+x$ pour tout $x$ (tangente en $0$).`]],
err:['Oublier le facteur u′ en dérivant une composée.','Annoncer un point d’inflexion dès que f″(a) = 0, sans changement de signe.']},

{id:'t-ln',dom:'an',t:'Fonction logarithme népérien',why:'La fonction réciproque de l’exponentielle : elle « fait descendre » les exposants.',g:['t_ln','t_lneq','t_seuil'],b:[
['def','Définition',L`Pour $x\gt0$, $\ln x$ est l'unique réel $y$ tel que $e^y=x$. Ainsi $e^{\ln x}=x$ pour $x\gt0$ et $\ln(e^x)=x$ pour tout $x$. On a $\ln1=0$ et $\ln e=1$.`],
['prop','Propriétés algébriques',L`Pour $a,b\gt0$ : $\ln(ab)=\ln a+\ln b$, $\ln\frac ab=\ln a-\ln b$, $\ln a^n=n\ln a$, $\ln\sqrt a=\frac12\ln a$.`],
['prop','Étude de la fonction',L`$\ln'(x)=\frac1x\gt0$ : $\ln$ est strictement croissante sur $]0\,;+\infty[$. $\lim_{0^+}\ln=-\infty$ et $\lim_{+\infty}\ln=+\infty$. $\ln$ est concave.`],
['prop','Équations et inéquations',L`Pour $a,b\gt0$ : $\ln a=\ln b\iff a=b$ et $\ln a\lt\ln b\iff a\lt b$.`],
['meth',L`Résoudre $q^n\geq k$ (seuil)`,L`On applique $\ln$ : $n\ln q\geq\ln k$. <b>Attention :</b> si $0\lt q\lt1$, alors $\ln q\lt0$ et le sens de l'inégalité change quand on divise.`],
['meth',L`Étudier $\ln(u(x))$`,L`On cherche d'abord le domaine ($u(x)\gt0$). Ensuite $(\ln u)'=\frac{u'}u$ a le signe de $u'$.`]],
err:L`$\ln(a+b)=\ln a+\ln b$ : faux.|Oublier le domaine de définition.|Diviser par $\ln q$ négatif sans changer le sens de l'inégalité.`.split('|')},

{id:'t-trigo',dom:'an',t:'Fonctions sinus et cosinus',why:'Modéliser les phénomènes périodiques : ondes, oscillations, saisons.',g:['t_trigder','p_trig'],b:[
['prop','Périodicité et parité',L`$\cos$ et $\sin$ sont $2\pi$-périodiques. $\cos$ est paire, $\sin$ est impaire. On les étudie donc sur $[0\,;\pi]$.`],
['prop','Dérivées',L`$\cos'=-\sin$ et $\sin'=\cos$. $(\cos(ax+b))'=-a\sin(ax+b)$ et $(\sin(ax+b))'=a\cos(ax+b)$.`],
['prop',L`Variations sur $[0\,;\pi]$`,L`$\cos$ décroît de $1$ à $-1$. $\sin$ croît de $0$ à $1$ sur $\left[0\,;\frac\pi2\right]$, puis décroît jusqu'à $0$.`],
['prop','Limite remarquable',L`$\lim_{x\to0}\frac{\sin x}x=1$ : c'est le nombre dérivé de $\sin$ en $0$.`],
['meth',L`Résoudre $\cos x=a$ sur $]-\pi\,;\pi]$`,L`On trouve une valeur remarquable $\theta$ telle que $\cos\theta=a$ : les solutions sont $\theta$ et $-\theta$. Pour $\sin x=a$ : $\theta$ et $\pi-\theta$.`]],
err:['Oublier le facteur a en dérivant cos(ax + b).',L`$\cos'=\sin$ : faux, il y a un signe moins.`]},

{id:'t-primitives',dom:'an',t:'Primitives et équations différentielles',why:'Remonter de la vitesse à la position : retrouver une fonction à partir de sa dérivée.',g:['t_prim','t_ed'],b:[
['def','Primitive',L`$F$ est une primitive de $f$ sur $I$ si $F'=f$. Toute fonction continue admet des primitives, et deux primitives diffèrent d'une constante.`],
['prop','Primitives usuelles',T(['$f$','Une primitive $F$'],[['$x^n$ ($n\\neq-1$)','$\\frac{x^{n+1}}{n+1}$'],['$\\frac1x$ ($x\\gt0$)','$\\ln x$'],['$e^x$','$e^x$'],['$u\'u^n$','$\\frac{u^{n+1}}{n+1}$'],['$\\frac{u\'}{u}$ ($u\\gt0$)','$\\ln u$'],['$u\'e^u$','$e^u$'],['$\\frac{u\'}{\\sqrt u}$','$2\\sqrt u$'],['$\\cos(ax+b)$','$\\frac1a\\sin(ax+b)$']]),1],
['def','Équation différentielle',L`C'est une équation dont l'inconnue est une fonction $y$, et qui relie $y$ et $y'$.`],
['thm','$y\'=ay$ et $y\'=ay+b$',L`Les solutions de $y'=ay$ sont $x\mapsto Ce^{ax}$ ($C\in\mathbb{R}$). Celles de $y'=ay+b$ ($a\neq0$) sont $x\mapsto Ce^{ax}-\frac ba$. Une condition initiale fixe $C$.`],
['thm','$y\'=ay+f$',L`Si $y_p$ est une solution particulière, les solutions sont $y_p+Ce^{ax}$.`],
['meth','Trouver une solution particulière',L`On cherche une fonction de même forme que $f$ (polynôme, exponentielle…) et on identifie les coefficients.`]],
err:['Oublier la constante C quand on demande toutes les primitives.',L`Écrire $-\frac ab$ au lieu de $-\frac ba$.`]},

{id:'t-integrales',dom:'an',t:'Calcul intégral',why:'Calculer des aires, des valeurs moyennes et des quantités accumulées.',g:['t_int','t_ipp'],b:[
['def','Intégrale',L`Pour $f$ continue et positive sur $[a\,;b]$, $\int_a^bf(x)\,dx$ est l'aire (en unités d'aire) sous la courbe. En général, $\int_a^bf=F(b)-F(a)$ pour toute primitive $F$.`],
['prop','Propriétés',L`Linéarité, relation de Chasles $\int_a^c=\int_a^b+\int_b^c$. Positivité : $f\geq0\Rightarrow\int_a^bf\geq0$ ($a\leq b$). Croissance : $f\leq g\Rightarrow\int f\leq\int g$.`],
['def','Valeur moyenne',L`$\mu=\frac1{b-a}\int_a^bf(x)\,dx$.`],
['thm','Intégration par parties',L`$\int_a^bu(x)v'(x)\,dx=\big[u(x)v(x)\big]_a^b-\int_a^bu'(x)v(x)\,dx$. On choisit pour $u$ le facteur qui se simplifie en dérivant (un polynôme, $\ln$…).`],
['meth','Aire entre deux courbes',L`Si $f\geq g$ sur $[a\,;b]$, l'aire entre les courbes vaut $\int_a^b(f(x)-g(x))\,dx$. On commence par étudier la position relative.`],
['ex','Suite d’intégrales',L`$I_n=\int_0^1x^ne^x\,dx$ : une intégration par parties donne $I_{n+1}=e-(n+1)I_n$.`]],
err:['Oublier de multiplier par l’unité d’aire.','Calculer une aire avec une fonction négative sans prendre l’opposé.']},

{id:'t-espace',dom:'ge',t:'Géométrie dans l’espace',why:'Repérer droites et plans de l’espace par des équations et calculer intersections et distances.',g:['t_plan','t_dp'],b:[
['def','Vecteurs de l’espace',L`Trois vecteurs sont <b>coplanaires</b> si l'un s'écrit comme combinaison des deux autres. Trois vecteurs non coplanaires forment une <b>base</b>.`],
['prop','Représentation paramétrique d’une droite',L`La droite passant par $A(x_A\,;y_A\,;z_A)$ et dirigée par $\vec u(a\,;b\,;c)$ : $\begin{cases}x=x_A+at\\y=y_A+bt\\z=z_A+ct\end{cases}$ avec $t\in\mathbb{R}$.`],
['prop','Produit scalaire dans l’espace',L`En repère orthonormé : $\vec u\cdot\vec v=xx'+yy'+zz'$. Une droite est orthogonale à un plan si elle est orthogonale à deux droites sécantes de ce plan.`],
['thm','Équation cartésienne d’un plan',L`Le plan passant par $A$ et de vecteur normal $\vec n(a\,;b\,;c)$ a une équation $ax+by+cz+d=0$.`],
['meth','Intersection droite-plan',L`On remplace $x$, $y$, $z$ de la représentation paramétrique dans l'équation du plan, puis on résout en $t$. Si $\vec n\cdot\vec u=0$, la droite est parallèle au plan : intersection vide ou droite contenue dans le plan.`],
['meth','Projeté orthogonal et distance',L`Le projeté $H$ de $M$ sur le plan $\mathcal P$ est l'intersection de $\mathcal P$ avec la droite passant par $M$ et dirigée par $\vec n$. La distance de $M$ au plan vaut $MH$.`]],
err:['Confondre vecteur normal (plan) et vecteur directeur (droite).','Utiliser la même lettre t pour deux droites différentes.']},

{id:'t-denombrement',dom:'pr',t:'Combinatoire et dénombrement',why:'Compter sans tout énumérer : base des probabilités en situation d’équiprobabilité.',g:['t_denombr'],b:[
['prop','Principe multiplicatif',L`Nombre de $k$-uplets d'un ensemble à $n$ éléments : $n^k$ (ordre important, répétitions autorisées). $\text{card}(A\times B)=\text{card}(A)\times\text{card}(B)$.`],
['def','Arrangements et permutations',L`$k$-uplets d'éléments <b>distincts</b> : $\frac{n!}{(n-k)!}=n(n-1)\cdots(n-k+1)$. Nombre de permutations de $n$ éléments : $n!$.`],
['def','Combinaisons',L`Nombre de parties à $k$ éléments (sans ordre) : $\binom nk=\frac{n!}{k!(n-k)!}$.`],
['prop','Propriétés',L`$\binom nk=\binom n{n-k}$<br>Relation de Pascal : $\binom nk+\binom n{k+1}=\binom{n+1}{k+1}$<br>$\sum_{k=0}^n\binom nk=2^n$ (nombre de parties d'un ensemble à $n$ éléments).`],
['meth','Quelle formule ?',T(['','Ordre important','Ordre sans importance'],[['Avec répétition','$n^k$','hors programme'],['Sans répétition','$\\frac{n!}{(n-k)!}$','$\\binom nk$']]),1]],
err:['Utiliser une combinaison quand l’ordre compte (podium, code).']},

{id:'t-binomiale',dom:'pr',t:'Loi binomiale, sommes de variables aléatoires',why:'Compter des succès et quantifier l’écart entre une moyenne observée et l’espérance.',g:['t_bin','t_bt'],b:[
['def','Loi binomiale',L`On répète $n$ fois, de façon <b>indépendante</b>, une épreuve de Bernoulli de paramètre $p$. Le nombre $X$ de succès suit $\mathcal B(n\,;p)$ : $P(X=k)=\binom nk p^k(1-p)^{n-k}$.`],
['prop','Espérance et variance',L`$E(X)=np$ et $V(X)=np(1-p)$.`],
['prop','Somme de variables aléatoires',L`$E(X+Y)=E(X)+E(Y)$ dans tous les cas, et $V(X+Y)=V(X)+V(Y)$ si $X$ et $Y$ sont <b>indépendantes</b>.`],
['def','Échantillon et moyenne',L`Si $X_1,\dots,X_n$ sont indépendantes et de même loi (espérance $\mu$, variance $V$), leur moyenne $M_n$ vérifie $E(M_n)=\mu$ et $V(M_n)=\frac Vn$.`],
['thm','Concentration',L`Bienaymé-Tchebychev : $P(|X-E(X)|\geq\delta)\leq\frac{V(X)}{\delta^2}$.<br>Inégalité de concentration : $P(|M_n-\mu|\geq\delta)\leq\frac{V}{n\delta^2}$.<br>Loi des grands nombres : $P(|M_n-\mu|\geq\delta)\to0$.`],
['meth','Justifier une loi binomiale',L`Il faut citer les trois points : épreuve de Bernoulli (succès = … avec $p=\dots$), $n$ répétitions identiques et indépendantes, $X$ compte le nombre de succès.`]],
err:L`« Au moins un succès » : c'est $1-P(X=0)$, pas $P(X=1)$.|Oublier l'indépendance pour additionner des variances.`.split('|')},

{id:'t-complexes',dom:'ex',t:'Nombres complexes',why:'Un nombre qui code un point du plan : la géométrie devient du calcul.',g:['t_cplx','t_cplxeq'],b:[
['def','Forme algébrique',L`$z=a+ib$ avec $i^2=-1$. $\text{Re}(z)=a$ et $\text{Im}(z)=b$. Le conjugué est $\bar z=a-ib$, et $z\bar z=a^2+b^2$.`],
['def','Module et argument',L`$|z|=\sqrt{a^2+b^2}$ est la distance $OM$. Un argument $\theta$ est une mesure de l'angle $(\vec u,\overrightarrow{OM})$. Forme trigonométrique : $z=r(\cos\theta+i\sin\theta)=re^{i\theta}$.`],
['prop','Calculs',L`$|zz'|=|z||z'|$ et $\arg(zz')=\arg z+\arg z'$ $[2\pi]$. $e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$. Formule de Moivre : $(e^{i\theta})^n=e^{in\theta}$.`],
['thm','Équations du second degré',L`Si $a,b,c$ sont réels et $\Delta\lt0$ : deux solutions complexes conjuguées $\frac{-b\pm i\sqrt{-\Delta}}{2a}$.`],
['prop','Géométrie',L`$AB=|z_B-z_A|$ et $(\overrightarrow{AB},\overrightarrow{AC})=\arg\frac{z_C-z_A}{z_B-z_A}$. Les racines $n$-ièmes de l'unité sont $e^{2ik\pi/n}$ ($0\leq k\leq n-1$).`],
['meth','Diviser par un complexe',L`On multiplie le numérateur et le dénominateur par le <b>conjugué</b> du dénominateur : $\frac{1}{1+i}=\frac{1-i}{2}$.`]],
err:L`Oublier que $i^2=-1$ en développant.|$|a+ib|=a+b$ : faux.`.split('|')},

{id:'t-arithmetique',dom:'ex',t:'Arithmétique',why:'Divisibilité, congruences et nombres premiers : les outils de la cryptographie.',g:['t_pgcd','t_cong','t_bezout'],b:[
['def','Division euclidienne et congruences',L`Pour $a\in\mathbb{Z}$, $b\in\mathbb{N}^*$, il existe un unique couple $(q,r)$ tel que $a=bq+r$ avec $0\leq r\lt b$. $a\equiv b\ [n]$ si $n$ divise $a-b$.`],
['prop','Compatibilité',L`Les congruences se conservent par addition, multiplication et puissance : si $a\equiv b\ [n]$, alors $a^k\equiv b^k\ [n]$.`],
['thm','PGCD et algorithme d’Euclide',L`$\text{PGCD}(a,b)=\text{PGCD}(b,r)$ : le PGCD est le dernier reste non nul de l'algorithme d'Euclide.`],
['thm','Bézout et Gauss',L`<b>Bézout :</b> $a$ et $b$ sont premiers entre eux $\iff$ il existe $u,v\in\mathbb{Z}$ tels que $au+bv=1$.<br><b>Gauss :</b> si $a\mid bc$ et $\text{PGCD}(a,b)=1$, alors $a\mid c$.`],
['thm','Nombres premiers',L`Il existe une infinité de nombres premiers, et la décomposition en facteurs premiers est unique. <b>Petit théorème de Fermat :</b> si $p$ est premier et ne divise pas $a$, alors $a^{p-1}\equiv1\ [p]$.`],
['meth','Reste d’une grande puissance',L`On cherche le plus petit $k$ tel que $a^k\equiv1\ [n]$, puis on écrit l'exposant sous la forme $N=kq+r$ : $a^N\equiv a^r\ [n]$.`]],
err:['Diviser dans une congruence sans vérifier que le diviseur est premier avec le modulo.']},

{id:'t-matrices',dom:'ex',t:'Matrices et graphes',why:'Organiser des données en tableaux pour calculer des évolutions et des chemins.',g:['t_mat','t_inv'],b:[
['def','Matrices et opérations',L`Le produit $AB$ est défini si le nombre de colonnes de $A$ égale le nombre de lignes de $B$ : $c_{ij}=\sum_ka_{ik}b_{kj}$. <b>Attention :</b> en général $AB\neq BA$.`],
['prop',L`Inverse d’une matrice $2\times2$`,L`$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ est inversible si et seulement si $\det A=ad-bc\neq0$, et alors $A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`],
['prop','Systèmes linéaires',L`$AX=B$ avec $A$ inversible : $X=A^{-1}B$.`],
['def','Graphes',L`Un graphe est formé de sommets reliés par des arêtes (ou des arcs s'il est orienté). La matrice d'adjacence $M$ a pour coefficient $m_{ij}$ le nombre d'arêtes de $i$ vers $j$. Le coefficient $(i,j)$ de $M^n$ est le nombre de chemins de longueur $n$ de $i$ à $j$.`],
['def','Chaînes de Markov',L`Matrice de transition $P$ (somme de chaque ligne égale à $1$). La distribution $\pi_n$ (vecteur ligne) vérifie $\pi_{n+1}=\pi_nP$, donc $\pi_n=\pi_0P^n$. Un état stable vérifie $\pi=\pi P$.`]],
err:['Croire que AB = BA.','Écrire la distribution en colonne alors que le cours utilise un vecteur ligne.']}
]};

C.tips=[
{t:'Le cours avant les exercices',p:'Un exercice bloqué vient souvent d’une propriété mal sue. Relis le chapitre, puis réessaie sans regarder la correction.',c:'mint'},
{t:'Refaire, pas relire',p:'Une correction comprise n’est pas une méthode acquise. Refais l’exercice le lendemain, sans aide.',c:'sun'},
{t:'Un carnet d’erreurs',p:'Note chaque erreur et sa correction, et relis ce carnet avant chaque contrôle.',c:'sky'},
{t:'Les automatismes chaque jour',p:'Fractions, puissances, pourcentages, lecture graphique : dix minutes par jour. Ils valent 6 points à l’épreuve anticipée.',c:'peach'},
{t:'Rédiger comme au bac',p:'Annonce ce que tu fais, cite le théorème utilisé (avec ses hypothèses) et conclus par une phrase.',c:'lilac'},
{t:'Contrôler son résultat',p:'Une probabilité entre 0 et 1, une longueur positive, une dérivée cohérente avec la courbe : vérifie toujours.',c:'pink'},
{t:'Le jour de l’épreuve',p:'Lis tout le sujet, commence par ce que tu maîtrises, et admets un résultat pour continuer si tu bloques.',c:'mint'},
{t:'Viser la prépa',p:'Prends maths expertes en Terminale. Travaille la récurrence, la logique et le calcul à la main, sans calculatrice.',c:'sun'},
{t:'Demander de l’aide tôt',p:'Une incompréhension en Seconde devient un mur en Terminale. Pose ta question sur le forum dès que tu bloques.',c:'sky'}];
window.PC_COURS=C;
})();
