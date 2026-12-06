import type { MathExercise } from "../types";
const r = String.raw;

export const chapitre11Exemples: MathExercise[] = [
  { id: "ch11-exemple-1", number: "1.5", source: "exemple", statement: r`La fonction racine carrée est-elle dérivable en 0 ?` },
  { id: "ch11-exemple-2", number: "1.8", source: "exemple", statement: r`Etudions la dérivabilité en 0 de la fonction valeur absolue.` },
  { id: "ch11-exemple-3", number: "1.9", source: "exemple", statement: r`Quelles informations graphiques peut-on tirer de la courbe suivante ?

[Figure : courbe $\mathcal{C}_f$ définie sur $[-2;7]$, passant par $(1;1)$, avec un maximum local d’ordonnée 2 entre $-2$ et 0, un point anguleux en $x=1$, un point d’inflexion en $x=5$ et une tangente horizontale en $x=7$.]` },
  { id: "ch11-exemple-4", number: "1.16", source: "exemple", statement: r`Dérivées usuelles

$$\begin{array}{c|c|c|c}
 & f(x) & f'(x) & \text{Intervalle de dérivabilité} \\ \hline
n \in \mathbb{N}^* & x^n & nx^{n-1} & \mathbb{R} \\
n \in \mathbb{Z},\ n<0 & x^n & nx^{n-1} & \mathbb{R}_+^* \text{ ou } \mathbb{R}_-^* \\
\alpha \in \mathbb{R} & x^{\alpha} & \alpha x^{\alpha-1} & \mathbb{R}_+^* \\
 & \ln(x) & \dfrac{1}{x} & \mathbb{R}_+^* \\
 & e^x & e^x & \mathbb{R} \\
 & \cos x & -\sin x & \mathbb{R} \\
 & \sin x & \cos x & \mathbb{R}
\end{array}$$` },
  { id: "ch11-exemple-5", number: "2.3", source: "exemple", statement: r`Étudier la dérivabilité des fonctions suivantes et déterminer leur fonction dérivée.

1. $f : x \mapsto (-4x^2+3x-1) \times e^x$

2. $g : x \mapsto \dfrac{7x-3}{x^2-1}$

3. $h : x \mapsto \dfrac{xe^x-\ln x}{\sqrt{x}}$` },
  { id: "ch11-exemple-6", number: "2.5", source: "exemple", statement: r`Si $u$ est une fonction dérivable sur $I$ alors $\exp(u) = \exp \circ u$ est dérivable sur $I$ (car $\exp$ est dérivable sur $\mathbb{R}$, $u$ dérivable sur $I$ et $u(I) \subset \mathbb{R}$). On retrouve la formule : $\exp(u)' = u' \times \exp(u)$.` },
  { id: "ch11-exemple-7", number: "3.9", source: "exemple", statement: r`Montrer que pour tout $x \in \mathbb{R}_+^*$, $\dfrac{1}{x+1} \leqslant \ln(x+1)-\ln x \leqslant \dfrac{1}{x}$` },
  { id: "ch11-exemple-8", number: "3.12", source: "exemple", statement: r`Soit $f$ la fonction sinus. On a $f' = \cos$ donc pour tout $x \in \mathbb{R}$, $|f'(x)| \leq 1$. On en déduit que pour tous $(x,y) \in \mathbb{R}^2$ on a $|\sin y - \sin x| \leq |y-x|$. La fonction $\sin$ est 1-lipschitzienne.` },
  { id: "ch11-exemple-9", number: "5.4", source: "exemple", statement: r`Soit $f : ]0,+\infty[ \longrightarrow \mathbb{R}$ définie par $f(x) = x^2\ln(x)$.

$f$ est continue et dérivable sur $]0,+\infty[$. On a $f'(x) = 2x\ln(x)+x$ donc $f'$ est continue sur $]0,+\infty[$.

En outre, $f'(x) \underset{x\to 0}{\longrightarrow} 0$. Donc $f'$ est continue en 0 et on peut poser $f'(0) = 0$.` },
  { id: "ch11-exemple-10", number: "6.3", source: "exemple", statement: r`La fonction exponentielle est $n$ fois dérivable pour tout $n \in \mathbb{N}^*$.` },
  { id: "ch11-exemple-11", number: "6.5", source: "exemple", statement: r`La fonction exponentielle est de classe $\mathcal{C}^{\infty}$ sur $\mathbb{R}$.` },
  { id: "ch11-exemple-12", number: "6.9", source: "exemple", statement: r`Soit $\alpha \in \mathbb{R}$. On définit la fonction : $f_{\alpha} : x \mapsto x^{\alpha}$. Montrer que $f_{\alpha}$ est de classe $\mathcal{C}^{\infty}$ sur $]0;+\infty[$ et donner sa dérivée $n$-ième.` },
  { id: "ch11-exemple-13", number: "6.11", source: "exemple", statement: r`Calculer, pour tout $n$, la dérivée $n$-ième de $h : x \mapsto x^2e^{3x}$.` },
  { id: "ch11-exemple-14", number: "7.2", source: "exemple", statement: r`$\begin{array}{ccc}
\mathbb{R} \to \mathbb{R} & \mathbb{R} \to \mathbb{R} & \mathbb{R}_+^* \to \mathbb{R} \\
x \mapsto x^2 & x \mapsto e^x & x \mapsto \dfrac{1}{x}
\end{array}$, les fonctions affines, sont convexes.` },
  { id: "ch11-exemple-15", number: "7.5", source: "exemple", statement: r`$\begin{array}{cc}
\mathbb{R}_+^* \to \mathbb{R} & \mathbb{R}_-^* \to \mathbb{R} \\
x \mapsto \ln x & x \mapsto \dfrac{1}{x}
\end{array}$ sont concaves, les fonctions affines sont concaves (et convexes).` },
  { id: "ch11-exemple-16", number: "7.11", source: "exemple", statement: r`On sait maintenant déterminer sans difficulté la convexité des exemples donnés en cours de route : $\begin{array}{ccc}
\mathbb{R} \to \mathbb{R} & \mathbb{R} \to \mathbb{R} & \mathbb{R}_+^* \to \mathbb{R} \\
x \mapsto x^2 & x \mapsto e^x & x \mapsto \dfrac{1}{x}
\end{array}$, les fonctions affines...` },
  { id: "ch11-exemple-17", number: "8.3", source: "exemple", statement: r`Si $f : I \to \mathbb{C}$ est dérivable telle que $f' = 0$, alors $f$ est constante.` },
  { id: "ch11-exemple-18", number: "8.8", source: "exemple", statement: r`Soit $a \in \mathbb{C}$ et $f : \begin{array}{rcl} \mathbb{R} & \to & \mathbb{C} \\ t & \mapsto & e^{at} \end{array}$.

la fonction $f$ est de classe $C^{\infty}$ et pour tout $k \in \mathbb{N}$ on a $f^{(k)}(t) = a^ke^{at}$.` },
];
