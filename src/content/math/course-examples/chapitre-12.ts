import type { MathExercise } from "../types";
const r = String.raw;

export const chapitre12Exemples: MathExercise[] = [
  { id: "ch12-exemple-1", number: "1.4", source: "exemple", statement: r`• Cas particulier : si tous les coefficients de la matrice $A$ sont nuls, on dit que $A$ est la matrice nulle, et on note : $A = 0$ ou encore $A = 0_n$ lorsque $A$ est carrée d’ordre $n$.
• Cas particulier : la matrice identité carrée d’ordre $n$, notée $I_n$ ne contient que des 1 sur la diagonale et des 0 partout ailleurs.
$$I_n = \begin{pmatrix}1&0&\cdots&0\\0&1&\cdots&\vdots\\\vdots&\ddots&\ddots&0\\0&\cdots&0&1\end{pmatrix}$$
• Cas particulier : une matrice $M$ carrée d’ordre $n$ est dite scalaire s’il existe un scalaire $\lambda \in K$ tel que $M = \lambda I_n$.` },
  { id: "ch12-exemple-2", number: "2.3", source: "exemple", statement: r`Soit $A = \begin{pmatrix}1&0&2\\-1&-4&1/2\end{pmatrix}$. Alors $2A=$` },
  { id: "ch12-exemple-3", number: "2.6", source: "exemple", statement: r`Soit $A = \begin{pmatrix}2&-1\\0&3\\-1&1\end{pmatrix}$ et $B = \begin{pmatrix}1&1\\3&\sqrt{2}\\-1&4\end{pmatrix}$. Calculer $A+B$.` },
  { id: "ch12-exemple-4", number: "2.11", source: "exemple", statement: r`Soit $A = \begin{pmatrix}1&0&-5\\2&-4&6\end{pmatrix}$ et $B = \begin{pmatrix}-2&-3&4\\1&-4&-5\end{pmatrix}$. Calculer : $2A - 3B$.` },
  { id: "ch12-exemple-5", number: "2.15", source: "exemple", statement: r`Ecrire la matrice $A = \begin{pmatrix}0&2&0\\1&1&3\\0&-1&1\end{pmatrix}$ sous forme de combinaison linéaire de matrices élémentaires.` },
  { id: "ch12-exemple-6", number: "2.19", source: "exemple", statement: r`• $\begin{pmatrix}1&2\\1&-1\end{pmatrix}\begin{pmatrix}2&0&3\\2&0&-1\end{pmatrix}=$

• $\begin{pmatrix}2&0\\4&-2\\0&1\\6&-1\end{pmatrix}\begin{pmatrix}-1&3&5\\0&-2&1\end{pmatrix}=$

• $\begin{pmatrix}2&0\\4&-2\end{pmatrix}\begin{pmatrix}-1&3\\0&-2\end{pmatrix}=$

• $\begin{pmatrix}1&2&-2\\0&0&0\end{pmatrix}\begin{pmatrix}1\\1\\3\end{pmatrix}=$

• $\begin{pmatrix}1&2\end{pmatrix}\begin{pmatrix}2&0&-3\\1&1&2\end{pmatrix}=$

• $\begin{pmatrix}a&b\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=$

• $\begin{pmatrix}x\\y\end{pmatrix}\begin{pmatrix}a&b\end{pmatrix}=$` },
  { id: "ch12-exemple-7", number: "2.24", source: "exemple", statement: r`$\begin{pmatrix}1&0&4\\-2&1&3\end{pmatrix}^T = \begin{pmatrix}1&-2\\0&1\\4&3\end{pmatrix}$` },
  { id: "ch12-exemple-8", number: "5.5", source: "exemple", statement: r`La matrice $A = \begin{pmatrix}-2&0&1\\0&3&5\\1&5&0\end{pmatrix}$ est symétrique.` },
  { id: "ch12-exemple-9", number: "5.14", source: "exemple", statement: r`Soit $A = \begin{pmatrix}2&0&-1\\-1&0&3\\0&2&-1\end{pmatrix}$. Alors : $\operatorname{tr}(A) = 2 + 0 - 1 = 1$.` },
  { id: "ch12-exemple-10", number: "6.3", source: "exemple", statement: r`• Soient $A = \begin{pmatrix}1&-3\\2&-7\end{pmatrix}$ et $B = \begin{pmatrix}7&-3\\2&-1\end{pmatrix}$. Calculer $AB$. Qu’en déduire ?

• Soit $A \in M_n(\mathbb{R})$ une matrice telle que : $A^2 - 3A - I_n = 0$. Montrer qu’il existe $B$ telle que : $AB = I_n$. Qu’en déduire pour $A$ ?` },
  { id: "ch12-exemple-11", number: "6.14", source: "exemple", statement: r`La matrice $A = \begin{pmatrix}1&2&1\\1&-1&0\\-1&3&1\end{pmatrix}$ est-elle inversible ? Si oui, calculer $A^{-1}$.
Puisqu’on fait les mêmes opérations sur $A$ et $I_3$, on les écrits côte à côte et on applique les opérations élémentaires simultanément pour déterminer $A^{-1}$.

$$\begin{array}{ccc}
\begin{pmatrix}1&2&1\\1&-1&0\\-1&3&1\end{pmatrix} & & \begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}\\
\begin{pmatrix}1&2&1\\0&-3&-1\\0&5&2\end{pmatrix} & \begin{array}{l}L_2\leftarrow L_2-L_1\\L_3\leftarrow L_3+L_1\end{array} & \begin{pmatrix}1&0&0\\-1&1&0\\1&0&1\end{pmatrix}\\
\begin{pmatrix}1&2&1\\0&-3&-1\\0&0&1\end{pmatrix} & L_3\leftarrow 3L_3+5L_2 & \begin{pmatrix}1&0&0\\-1&1&0\\-2&5&3\end{pmatrix}
\end{array}$$

On peut conclure ici que $A$ est inversible car elle est équivalente à une matrice triangulaire dont les coefficients diagonaux ne sont pas nuls.

$$\begin{array}{ccc}
\begin{pmatrix}1&2&0\\0&-3&0\\0&0&1\end{pmatrix} & \begin{array}{l}L_2\leftarrow L_2+L_3\\L_1\leftarrow L_1-L_3\end{array} & \begin{pmatrix}3&-5&-3\\-3&6&3\\-2&5&3\end{pmatrix}\\
\begin{pmatrix}1&2&0\\0&1&0\\0&0&1\end{pmatrix} & L_2\leftarrow -\dfrac{1}{3}L_2 & \begin{pmatrix}3&-5&-3\\1&-2&-1\\-2&5&3\end{pmatrix}\\
\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix} & L_1\leftarrow L_1-2L_2 & \begin{pmatrix}1&-1&-1\\1&-2&-1\\-2&5&3\end{pmatrix}
\end{array}$$

Ainsi : $A^{-1} = \begin{pmatrix}1&-1&-1\\1&-2&-1\\-2&5&3\end{pmatrix}$` },
];
