import type { MathChapter } from "../types";

const r = String.raw;

const chapter: MathChapter = {
  id: "chapitre-11",
  number: 11,
  title: "Dérivabilité",
  summary: "Dérivabilité en un point, opérations sur les fonctions dérivées, théorèmes de Rolle et des accroissements finis, variations, dérivées d’ordre supérieur, convexité et fonctions complexes.",
  exercises: [
    { id: "ch11-cours-ex1", number: "1", source: "cours", statement: r`Quel est le développement limité à l’ordre 1 de la fonction exponentielle en 0 ? Celui de la fonction cos à l’ordre 1 en 0 ? Celui de la fonction sin à l’ordre 1 en 0 ?` },
    { id: "ch11-cours-ex2", number: "2", source: "cours", statement: r`1. Étudier la dérivabilité de la fonction $f$ définie par : $f(x) = \sqrt{x^2 + 7}$ et calculer sa dérivée.

2. Étudier la dérivabilité de la fonction $f$ définie par : $g(x) = \ln(\sqrt{x})$ et calculer sa dérivée.` },
    { id: "ch11-cours-ex3", number: "3", source: "cours", statement: r`Retrouver la dérivée de la fonction arctan à l’aide de la dérivée de la fonction tan.` },
    { id: "ch11-cours-ex4", number: "4", source: "cours", statement: r`A l’aide de l’inégalité des accroissements finis, montrer qu’on a :
$$100 \leq \sqrt{10001} \leq 100{,}005$$` },
    { id: "ch11-cours-ex5", number: "5", source: "cours", statement: r`Soit $(u_n)_{n\geq 0}$ la suite définie par $u_0 = 0$ et pour tout $n \in \mathbb{N}$, $u_{n+1} = f(u_n)$ où $f$ est la fonction définie sur $[-2,+\infty[$ par $f(x) = \sqrt{2 + x}$.

1. Montrer que pour tout $n \in \mathbb{N}$, $u_n$ existe et $u_n \geq 0$.

2. Montrer que pour tout $(x,y) \in (\mathbb{R}_+)^2$, $|f(x) - f(y)| \leqslant \dfrac{|x-y|}{2}$.

3. En déduire que pour tout $n \in \mathbb{N}$, $|u_n - 2| \leqslant 2^{1-n}$

4. Étudier la convergence de $(u_n)_{n\geq 0}$.` },
    { id: "ch11-cours-ex6", number: "6", source: "cours", statement: r`Montrer que la fonction inverse est $n$ fois dérivable sur $\mathbb{R}_+^*$ et sur $\mathbb{R}_-^*$ pour tout $n \in \mathbb{N}^*$. Déterminer la dérivée $n$-ième.` },
    { id: "ch11-cours-ex7", number: "7", source: "cours", statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \begin{cases} 1 + x & \text{si } x \geq 0 \\ e^x & \text{si } x < 0 \end{cases}$

Montrer que $f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}$ mais que $f$ n’est pas de classe $\mathcal{C}^2$ sur $\mathbb{R}$.` },
    { id: "ch11-cours-ex8", number: "8", source: "cours", statement: r`Soit $a > 0$. On définit la fonction : $f_a : x \mapsto a^x$. Montrer que $f_a$ est de classe $\mathcal{C}^{\infty}$ sur $\mathbb{R}$ et donner sa dérivée $n$-ième.` },
    { id: "ch11-cours-ex9", number: "9", source: "cours", statement: r`Soit $f : I \to J$ bijective, strictement croissante et convexe. Montrer que $f^{-1}$ est concave sur $J$. Que dire si $f$ est strictement décroissante ?` },
    { id: "ch11-cours-ex10", number: "10", source: "cours", statement: r`Montrer que pour tout $(x,y) \in \mathbb{R}^2$, $e^{\frac{x+y}{2}} \leqslant \dfrac{1}{2}(e^x + e^y)$.` },
    { id: "ch11-cours-ex11", number: "11", source: "cours", statement: r`Soit $f : \mathbb{R} \to \mathbb{R}$, $x \mapsto \operatorname{th}(x) - \dfrac{1}{\operatorname{ch}(x)}$. Déterminer les points d’inflexion de $f$.` },
    { id: "ch11-cours-ex12", number: "12", source: "cours", statement: r`Soit : $f : \begin{array}{rcl} \mathbb{R}^* & \to & \mathbb{C} \\ x & \mapsto & \dfrac{1}{x(x-i)} \end{array}$

Montrer que $f$ est $n$ fois dérivable et déterminer sa dérivée $n$-ième, pour $n \in \mathbb{N}^*$.` },
    { id: "ch11-cours-ex13", number: "13", source: "cours", statement: r`On rappelle que $\forall z \in \mathbb{C}, e^z = e^{\operatorname{Re}(z)} \times e^{i\operatorname{Im}(z)}$.

1. Montrer que : $\forall z \in \mathbb{C}, |e^z - 1| \leq |z|e^{|z|}$ (on pourra considérer la fonction $t \mapsto e^{tz}$ sur $[0,1]$).

2. En déduire que : $\forall z \in \mathbb{C}, |e^z - 1 - z| \leq |z|^2e^{|z|}$ (on pourra considérer la fonction $t \mapsto e^{tz} - 1 - tz$).` },
    { id: "ch11-ex1", number: "1", statement: r`Etudier la dérivabilité des fonctions $f$ suivantes au points $x_0$.

1. $\forall x \in \mathbb{R}, f(x) = |x^3|$ en $x_0 = 0$

2. $\forall x \in [1;+\infty[, f(x) = \sqrt{x^3 - 1}$ en $x_0 = 1$` },
    { id: "ch11-ex2", number: "2", statement: r`Soit la fonction $f$ définie sur $\mathbb{R}^*$ par : $f(x) = \dfrac{\sin x^2}{x}$. Montrer que $f$ peut être prolongée par continuité sur $\mathbb{R}$. Ce prolongement est-il de classe $\mathcal{C}^1$ sur $\mathbb{R}$ ?` },
    { id: "ch11-ex3", number: "3", statement: r`La fonction $f$ définie sur $\mathbb{R}$ par : $f(x) = \dfrac{x}{1+|x|}$ est-elle de classe $\mathcal{C}^1$ sur $\mathbb{R}$ ?` },
    { id: "ch11-ex4", number: "4", statement: r`On note $u$ la fonction indicatrice des rationnels :
$$u : \mathbb{R} \to \mathbb{R},\ x \mapsto \begin{cases} 1 & \text{si } x \in \mathbb{Q} \\ 0 & \text{sinon} \end{cases}$$

Prouver que $u$ n’est continue en aucun point.

Etudier, selon la valeur de l’entier $n \in \mathbb{N}$, la dérivabilité en 0 de $f : x \mapsto x^n u(x)$.` },
    { id: "ch11-ex5", number: "5", statement: r`Soit un entier naturel $n$ non nul et une fonction $f$ $n$ fois dérivable sur un intervalle $[a;b]$ (avec $a < b$), et s’annulant en $n+1$ points distincts de $[a;b]$.

1. Montrer que la dérivée de $f$ s’annule en au moins $n$ points distincts de $]a;b[$.

2. Montrer qu’il existe un réel $c \in ]a;b[$, $f^{(n)}(c) = 0$.` },
    { id: "ch11-ex6", number: "6", statement: r`Justifier que la fonction $f : \mathbb{R} \to \mathbb{R},\ x \mapsto e^x\sin(x)$ est de classe $\mathcal{C}^{\infty}$ et montrer que pour tout $n \in \mathbb{N}^*$ :
$$\forall x \in \mathbb{R},\ f^{(n)}(x) = e^x\left(\sin(x)\sum_{k=0}^{\operatorname{E}\left(\frac{n}{2}\right)}(-1)^k\binom{n}{2k} + \cos(x)\sum_{k=0}^{\operatorname{E}\left(\frac{n-1}{2}\right)}(-1)^k\binom{n}{2k+1}\right)$$` },
    { id: "ch11-ex7", number: "7", statement: r`Soit $n \geq 1$ et $f$ une fonction de classe $C^n$ sur un intervalle $I$, dont la dérivée ne s’annule pas sur $I$. Montrer qu’alors $f$ réalise une bijection de $I$ sur $J = f(I)$ et que $f^{-1} \in C^n(J)$.` },
    { id: "ch11-ex8", number: "8", statement: r`En appliquant le théorème des accroissements finis à la fonction $h : x \mapsto \ln(\arctan x)$, calculer : $\displaystyle\lim_{n\to+\infty}\left(\frac{\arctan(n+1)}{\arctan(n)}\right)^{n^2}$.` },
    { id: "ch11-ex9", number: "9", statement: r`Soit $f : [a;b] \to \mathbb{R}$ dérivable vérifiant :
$$f(a) = f(b) = 0 \text{ et } f'(a) > 0,\ f'(b) > 0$$

Montrer qu’il existe $c_1,c_2,c_3 \in ]a;b[$ tels que : $c_1 < c_2 < c_3$ et : $f'(c_1) = f(c_2) = f'(c_3) = 0$` },
    { id: "ch11-ex10", number: "10", statement: r`On considère la suite $(u_n)_{n\in\mathbb{N}}$ définie par $u_0 \in \mathbb{R}$ et pour tout $n \in \mathbb{N}$, $u_{n+1} = \dfrac{1}{2}e^{-u_n}$.

1. Justifier que $(u_n)_{n\in\mathbb{N}}$ est bien définie et que pour tout $n \geq 1$ on a $u_n \in \mathbb{R}_+^*$.

2. On pose $f(x) = \dfrac{1}{2}e^{-x}$ pour tout $x \in \mathbb{R}$.

(a) Montrer que $f$ admet un unique point fixe. On le note $\alpha$.

(b) Montrer que pour tout $(x,y) \in (\mathbb{R}_+)^2$ on a $|f(x) - f(y)| \leq \dfrac{1}{2}|x-y|$.

Pour information (et généralisation), $f$ est ici contractante sur $\mathbb{R}^+$ : il existe $k \in [0;1[$ tel que $|f(x) - f(y)| \leq k|x-y|$.

3. Montrer que pour tout $n \in \mathbb{N}^*$ on a : $|u_{n+1} - \alpha| \leq \dfrac{1}{2}|u_n - \alpha|$.

4. En déduire que pour tout $n \in \mathbb{N}^*$ on a $|u_n - \alpha| \leq \left(\dfrac{1}{2}\right)^{n-1}|u_1 - \alpha|$ puis que la suite $(u_n)_{n\in\mathbb{N}}$ converge vers $\alpha$.` },
    { id: "ch11-ex11", number: "11", statement: r`Règle de l’Hôpital. Guillaume de l’Hospital est un mathématicien français de la fin du XVIIème (1661-1704). C’est dans son "Analyse des infiniment petits pour l’intelligence des lignes courbes" (1692) que l’on trouve la règle qui porte aujourd’hui son nom.

1. Soient $f$ et $g$ des fonctions continues sur $[a;b]$ et dérivables sur $]a;b[$. Montrer qu’il existe $c \in ]a,b[$ tel que $f'(c)(g(b)-g(a)) = g'(c)(f(b)-f(a))$.

2. Règle de l’Hôpital. Soient $f,g : I \to \mathbb{R}$, $x_0 \in I$. On suppose que $f$ et $g$ sont continues sur $I$, dérivables sur $I\setminus\{x_0\}$, que $f(x_0) = g(x_0) = 0$ et que $g$ et $g'$ ne s’annulent pas sur $I\setminus\{x_0\}$.

Montrer que si $\dfrac{f'(x)}{g'(x)} \underset{x\to x_0}{\longrightarrow} l$, où $l \in \overline{\mathbb{R}}$, alors $\dfrac{f(x)}{g(x)} \underset{x\to x_0}{\longrightarrow} l$.

3. Un exemple : appliquer la règle de l’Hôpital pour déterminer $\displaystyle\lim_{x\to 0}\frac{x-\sin(x)}{x^3}$.

4. Montrer que la réciproque de la règle de l’Hôpital est fausse.` },
    { id: "ch11-ex12", number: "12", statement: r`Théorème de Darboux

Soit $f : I \to \mathbb{R}$ une fonction dérivable. Nous allons montrer que $f'$ possède la ”propriété des valeurs intermédiaires”.

1. Donner un exemple d’une fonction dérivable $\mathbb{R} \to \mathbb{R}$ dont la dérivée n’est pas continue sur $\mathbb{R}$.

2. Soit $(a,b) \in I^2$ tel que $a < b$.

(a) On définit la fonction $\tau_a$ sur $[a;b]$ de la façon suivante : $\tau_a(x) = \dfrac{f(x)-f(a)}{x-a}$ pour tout $x \in ]a;b]$, et $\tau_a(a) = f'(a)$.

i. Justifier que tout réel de $\tau_a([a;b])$ est une valeur atteinte par $f'$ sur $[a;b]$

ii. En déduire que toutes les valeurs entre $f'(a)$ et $\dfrac{f(b)-f(a)}{b-a}$ sont atteintes par $f'$ sur $[a;b]$.

(b) En déduire que $f'$ atteint toutes les valeurs entre $f'(a)$ et $f'(b)$.` },
    { id: "ch11-ex13", number: "13", statement: r`Comparaison de moyennes harmonique, géométrique et arithmétique.

Soient $n \in \mathbb{N}^*$ et $x_1,\ldots,x_n$ des réels strictement positifs. Montrer que :
$$\frac{n}{\dfrac{1}{x_1}+\cdots+\dfrac{1}{x_n}} \leqslant \sqrt[n]{x_1\ldots x_n} \leqslant \frac{x_1+\cdots+x_n}{n}$$` },
  ],
};

export default chapter;
