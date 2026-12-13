import type { MathChapter } from "../types";
const r = String.raw;

const chapter: MathChapter = {
  id: "chapitre-12",
  number: 12,
  title: "Calcul matriciel",
  summary: "Opérations matricielles, matrices élémentaires, transposition, systèmes linéaires, matrices carrées, puissances, trace et inversibilité.",
  exercises: [
    { id: "ch12-cours-ex1", number: "1", source: "cours", statement: r`Soit $A = \begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$. Calculer $A^2$, $A^3$. Que dire de $A^k$, pour $k \geq 3$ ?
On dit que $A$ est nilpotente d’indice 3.` },
    { id: "ch12-cours-ex2", number: "2", source: "cours", statement: r`Soit $A = \begin{pmatrix}2&0&0\\0&3&0\\0&0&-1\end{pmatrix} \in M_3(\mathbb{R})$.

1. Calculer $A^2$ et $A^3$.
2. Déterminer $A^p$ pour tout $p \in \mathbb{N}$.` },
    { id: "ch12-cours-ex3", number: "3", source: "cours", statement: r`Conjecturer et démontrer par récurrence une expression explicite des puissances de $A$ pour $A = \begin{pmatrix}1&1\\0&1\end{pmatrix} \in M_2(\mathbb{R})$.` },
    { id: "ch12-cours-ex4", number: "4", source: "cours", statement: r`Soit $A = \begin{pmatrix}2&0\\-1&0\end{pmatrix} \in M_2(\mathbb{R})$.

1. Exprimer $A^2$, $A^3$ et $A^4$ en fonction de $A$.
2. Déterminer $A^p$ pour tout $p \in \mathbb{N}^*$.` },
    { id: "ch12-cours-ex5", number: "5", source: "cours", statement: r`Soit $A = \begin{pmatrix}1&1\\-1&-1\end{pmatrix}$.

1. Calculer $A^n$, en fonction de $n$.
2. Soit $B$ une matrice telle que : $A = B - I_2$. Calculer $B^n$ en fonction de $n$.` },
    { id: "ch12-cours-ex6", number: "6", source: "cours", statement: r`La matrice $A = \begin{pmatrix}1&2&1\\1&-1&0\\-1&3&1\end{pmatrix}$ est-elle inversible ?` },
    { id: "ch12-ex1", number: "1", statement: r`Soient $A = \begin{pmatrix}2&3&-2\\4&2&5\end{pmatrix}$, $B = \begin{pmatrix}2&1&3\\-4&0&1\\3&-1&-2\end{pmatrix}$, $C = \begin{pmatrix}-1&0&3&-2\\4&2&0&1\\3&1&-4&-3\end{pmatrix}$, et $D = \begin{pmatrix}-2&1&4\\3&-4&2\end{pmatrix}$.

1. Calculer $2A - 3D$.
2. Vérifier par le calcul que : $(A + D)C = AC + DC$.
3. Vérifier par le calcul que : $(AC)^T = C^T A^T$.
4. Vérifier sur cet exemple que : $(AB)C = A(BC)$.
5. Calculer $AA^T$ et vérifier que cette matrice est carrée et symétrique.` },
    { id: "ch12-ex2", number: "2", statement: r`Soient $(a,b,c) \in \mathbb{R}^3$, et $A = \begin{pmatrix}2a+2b+c&-a+b&c\\b&0&a+c\end{pmatrix}$.
Montrer qu’il existe 3 matrices $I$, $J$, et $K$, telles que : $A = aI + bJ + cK$.` },
    { id: "ch12-ex3", number: "3", statement: r`Soit $n \geq 1$ et $x \neq 1$. On pose, $\forall k \in [\![1\,;\,n]\!]$, $A_k = \begin{pmatrix}k&k^2\\\binom{n}{k}&x^k\end{pmatrix}$.
Calculer : $B = \displaystyle\sum_{k=1}^n A_k$.` },
    { id: "ch12-ex4", number: "4", statement: r`Soient $A = \begin{pmatrix}2&3&-1\\-4&-1&2\\-2&0&1\\-1&1&1\end{pmatrix}$, $B = \begin{pmatrix}2&1\\0&3\\-1&2\end{pmatrix}$, et $C = \begin{pmatrix}1&0&-1&1\\2&-1&0&1\\1&3&1&0\end{pmatrix}$.
Quels produits de matrices peut-on calculer entre $A$, $B$, et $C$ ? Les calculer.` },
    { id: "ch12-ex5", number: "5", statement: r`Soient $a,b,c,d,e,f \in \mathbb{C}$. Vérifier que $\begin{pmatrix}0&a&d&f\\0&0&b&e\\0&0&0&c\\0&0&0&0\end{pmatrix} \in M_4(\mathbb{C})$ est nilpotente.` },
    { id: "ch12-ex6", number: "6", statement: r`Trouver toutes les matrices $A$ de $M_2(\mathbb{R})$ telles que $A^2 = I_2$.` },
    { id: "ch12-ex7", number: "7", statement: r`Soit $A = \begin{pmatrix}2&1\\2&1\end{pmatrix} \in M_2(\mathbb{C})$. Donner les matrices $X \in M_2(\mathbb{C})$ telles que $AX = A$.` },
    { id: "ch12-ex8", number: "8", statement: r`Si elles sont inversibles, inverser les matrices suivantes :

$$A_1 = \begin{pmatrix}1&2\\3&4\end{pmatrix}\ ;\ A_2 = \begin{pmatrix}-1&0\\1&-1\end{pmatrix}\ ;\ A_3 = \begin{pmatrix}2&1&6\\3&-1&-5\\7&1&7\end{pmatrix}\ ;\ A_4 = \begin{pmatrix}3&0&6\\3&-1&5\\1&1&2\end{pmatrix}.$$` },
    { id: "ch12-ex9", number: "9", statement: r`Soit $A = \begin{pmatrix}4&2&1\\-3&-1&-1\\-2&-1&0\end{pmatrix}$. Déterminer $(A - I_3)^3$. En déduire que $A$ est inversible et donner $A^{-1}$.` },
    { id: "ch12-ex10", number: "10", statement: r`Calculer les puissances successives de $J = \begin{pmatrix}0&0&i\\i&0&0\\0&-1&0\end{pmatrix} \in M_3(\mathbb{C})$. En déduire que $J$ est inversible et donner son inverse.` },
    { id: "ch12-ex11", number: "11", statement: r`Soient $(u_n)$ et $(v_n)$ les suites définies par les relations de récurrence suivantes :
$$\forall n \in \mathbb{N} : \begin{cases}u_{n+1} = 6u_n - v_n\\v_{n+1} = u_n + 4v_n\end{cases}$$

1. Montrer qu’il existe une matrice $A \in M_2(\mathbb{R})$ telle que :
$$\forall n \in \mathbb{N} : \begin{pmatrix}u_{n+1}\\v_{n+1}\end{pmatrix} = A\begin{pmatrix}u_n\\v_n\end{pmatrix}$$
2. Déterminer la matrice $J$ telle que : $A = 5I_2 + J$.
3. Calculer, pour tout $n \in \mathbb{N}$ : $A^n$.
4. En déduire l’expression de $u_n$ et de $v_n$ en fonction de $n$, $u_0$ et $v_0$.` },
    { id: "ch12-ex12", number: "12", statement: r`Soit $\theta \in \mathbb{R}$. Calculer $A^n$ pour $n \in \mathbb{N}$ où : $A = \begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$.` },
    { id: "ch12-ex13", number: "13", statement: r`Soit $A \in M_n(\mathbb{R})$ telle que :
$$A^4 - 2A^3 + A^2 - 3A + 5I_n = 0$$

1. Déterminer deux polynômes $P$ et $Q$ tels que :
$$X^4 - 2X^3 + X^2 - 3X + 5 = (X - 1)P + Q,\ \text{avec }\deg(Q) < 1.$$
2. En déduire que $A - I_n$ est inversible.` },
  ],
};
export default chapter;
