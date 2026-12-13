export interface KholleWeek {
  id: string;
  /** Monday of the week, YYYY-MM-DD. */
  start: string;
  label: string;
  docId: string;
  scope: { chapter: number; text: string }[];
  incontournables: { text: string; chapter?: number }[];
  /** Optional extra instruction specific to this week (shown above the incontournables). */
  preamble?: string;
  /** Optional warning from the programme (shown in bold under the scope). */
  warning?: string;
}

// Add a new week at the top of this list.
export const kholleWeeks: KholleWeek[] = [
  {
    id: "2026-12-14",
    start: "2026-12-14",
    label: "Semaine du 14/12/2026",
    docId: "1DYJu2HGD-A7QMmttDYnfexS8EDSe1wfT",
    scope: [
      { chapter: 11, text: "Chapitre 11 : Dérivation, en entier" },
      { chapter: 12, text: "Chapitre 12 : Calculs matriciels, jusqu’au paragraphe V.B inclus" },
    ],
    incontournables: [
      { chapter: 11, text: "Inégalité de Jensen (avec démonstration)" },
      { chapter: 12, text: "Définition du produit matriciel" },
      { chapter: 12, text: "Produit de 2 matrices élémentaires (avec démonstration)" },
    ],
  },
  {
    id: "2026-12-07",
    start: "2026-12-07",
    label: "Semaine du 07/12/2026",
    docId: "1-P9PbwWLUH4WFjt4hseK3ai2fyb_An2M",
    scope: [
      { chapter: 10, text: "Le chapitre 10 : Limites et continuité, en entier" },
      { chapter: 11, text: "Le chapitre 11 : Dérivabilité, jusqu’au paragraphe VI. inclus" },
    ],
    incontournables: [
      { chapter: 10, text: "Théorème des valeurs intermédiaires" },
      { chapter: 10, text: "Théorème de la bijection" },
      { chapter: 10, text: "Théorème des bornes atteintes" },
      { chapter: 11, text: "Théorème de Rolle (avec démonstration)" },
      { chapter: 11, text: "Egalité des accroissements finis (avec démonstration)" },
      { chapter: 11, text: "Inégalité des accroissements finis et corollaire (avec démonstration)" },
      { chapter: 11, text: "Formule de Leibniz" },
    ],
  },
  {
    id: "2026-11-30",
    start: "2026-11-30",
    label: "Semaine du 30/11/2026",
    docId: "1xydSDV3pgIMpeTIgiNtTOKnnItjCmww-",
    scope: [
      { chapter: 9, text: "Le chapitre 9 : Suites numériques, en entier" },
      { chapter: 10, text: "Le chapitre 10 : Limites et continuité, jusqu’au paragraphe III.C inclus" },
    ],
    incontournables: [
      { chapter: 9, text: "Suites réelles récurrentes linéaires doubles" },
      { chapter: 9, text: "Théorème du point fixe (énoncé seulement)" },
      { chapter: 10, text: "Définition d’une limite de fonction, finie ou infinie, en un point $x_0 \\in \\overline{\\mathbb{R}}$." },
      { chapter: 10, text: "Définition d’une fonction continue en un point $x_0$." },
      { chapter: 10, text: "Définition d’un prolongement par continuité en un point $x_0$." },
    ],
  },
  {
    id: "2026-11-23",
    start: "2026-11-23",
    label: "Semaine du 23/11/2026",
    docId: "1C1el3BZo_akiEsxOXORMDbNjphadPoKz",
    scope: [
      { chapter: 9, text: "Le chapitre 9 : Suites numériques, en entier." },
    ],
    incontournables: [
      { chapter: 9, text: "Définition de $(u_n)$ converge vers $\\ell \\in \\mathbb{R}$, de $(u_n)$ diverge vers $+\\infty$, vers $-\\infty$." },
      { chapter: 9, text: "Théorème des gendarmes, avec démonstration" },
      { chapter: 9, text: "Equivalents usuels des suites" },
      { chapter: 9, text: "Théorème des suites adjacentes, avec démonstration" },
      { chapter: 9, text: "Caractérisation séquentielle de la borne inférieure d'une partie, avec démonstration" },
      { chapter: 9, text: "Caractérisation séquentielle de la densité" },
      { chapter: 9, text: "Suites usuelles, méthodes et propriétés" },
    ],
  },
  {
    id: "2026-11-16",
    start: "2026-11-16",
    label: "Semaine du 16/11/2026",
    docId: "1ROMbhV8qxxRgPiFVScbvWH8G5-KO96pR",
    preamble: "En préambule de la question de cours, les étudiants seront interrogés sur une formule de trigonométrie (cf. formulaire ou ch. 6).",
    scope: [
      { chapter: 8, text: "Le chapitre 8 : Fonctions d'une variable réelle, en entier." },
      { chapter: 9, text: "Le chapitre 9 : Suites numériques, jusqu'au paragraphe II.C inclus (nous n'avons pas encore fait d'exercices sur les suites.)" },
    ],
    warning: "Attention, l'étude des suites usuelles n'a pas encore été abordée.",
    incontournables: [
      { chapter: 8, text: "Théorème de la bijection, théorème des valeurs intermédiaires (énoncés seulement)" },
      { chapter: 8, text: "Dérivée d'une fonction composée (énoncé seul), d'une fonction réciproque (avec démo)" },
      { chapter: 8, text: "Inégalités de convexité pour ln et exp (avec démo)" },
      { chapter: 8, text: "Fonctions usuelles : définition, propriétés et graphe (fonction carré, cube, inverse, ln, exp, racine carrée, racine cubique, valeur absolue, cos, sin, tan, arcos, arcsin, arctan, ch, sh, th)" },
      { chapter: 9, text: "Définition de $(u_n)$ converge vers $\\ell \\in \\mathbb{R}$, de $(u_n)$ diverge vers $+\\infty$, vers $-\\infty$." },
    ],
  },
  {
    id: "2026-11-09",
    start: "2026-11-09",
    label: "Semaine du 09/11/2026",
    docId: "1PM7WtcX-_5kMAuwuUpO6TwmAgy0KY-af",
    preamble: "En préambule de la question de cours, les étudiants seront interrogés sur une formule de trigonométrie (cf. formulaire ou ch. 6).",
    scope: [
      { chapter: 7, text: "Le chapitre 7 : Les structures algébriques usuelles, en entier." },
      { chapter: 8, text: "Le chapitre 8 : Fonctions d'une variable réelle, jusqu'au paragraphe III.B inclus" },
    ],
    incontournables: [
      { chapter: 7, text: "Définition d'un corps, exemples, caractérisation des sous-corps" },
      { chapter: 8, text: "Savoir déduire le graphe d'une fonction du type $x \\mapsto f(x+a)$, $x \\mapsto f(x)+a$ et $x \\mapsto f(ax)$ en fonction du graphe de $f$ ($a \\in \\mathbb{R}^*$)" },
      { chapter: 8, text: "Fonctions paires, impaires, périodiques" },
      { chapter: 8, text: "Fonctions majorées, minorées, bornées, maximum, minimum, borne sup, borne inf" },
    ],
  },
  {
    id: "2026-11-02",
    start: "2026-11-02",
    label: "Semaine du 02/11/2026",
    docId: "1mSJzm0vlUd60_jPPfAcCUhFOD7Ad634U",
    preamble: "En préambule de la question de cours, les étudiants seront interrogés sur une formule de trigonométrie (cf. formulaire).",
    scope: [
      { chapter: 6, text: "Le chapitre 6 : Les nombres complexes, en entier" },
      { chapter: 7, text: "Le chapitre 7 : Structures algébriques, jusqu'au paragraphe II.D inclus" },
    ],
    incontournables: [
      { chapter: 6, text: "Complexes et géométrie : translation de vecteur $\\vec{u}$, rotation de centre $A$ et d'angle $\\theta$, homothétie de centre $A$ et de rapport $\\lambda$." },
      { chapter: 7, text: "Définition d'un groupe, d'un sous-groupe, exemples." },
      { chapter: 7, text: "Soient $E$ un ensemble et $x \\in E$. $\\mathrm{Stab}(x) = \\{\\sigma \\in S_E,\\ \\sigma(x) = x\\}$ est un sous-groupe de $S_E$ (démonstration)." },
    ],
  },
  {
    id: "2026-10-12",
    start: "2026-10-12",
    label: "Semaine du 12/10/2026",
    docId: "15awPLuHn_RnfdQH5Yms-ZTHfhVNuQrq1",
    scope: [
      { chapter: 6, text: "Le chapitre 6 : Les nombres complexes, jusqu'au paragraphe V.B inclus" },
    ],
    incontournables: [
      { chapter: 6, text: "Inégalité triangulaire dans $\\mathbb{C}$ (avec la démonstration)" },
      { chapter: 6, text: "Fonctions trigonométriques : propriétés, étude et courbe représentative" },
      { chapter: 6, text: "Formules d'Euler (avec démonstration), formule de Moivre" },
      { chapter: 6, text: "Racines n-ième de l'unité : définition, propriétés, exemples" },
    ],
  },
  {
    id: "2026-10-05",
    start: "2026-10-05",
    label: "Semaine du 05/10/2026",
    docId: "1xSOaBTzFSbyU3i1KuAdX0o0eizWQrUq7",
    scope: [
      { chapter: 5, text: "Le chapitre 5 : Les nombres réels, en entier" },
      { chapter: 6, text: "Le chapitre 6 : Les nombres complexes, jusqu'au paragraphe II.D inclus" },
    ],
    incontournables: [
      { chapter: 5, text: "Toute partie non vide de $\\mathbb{N}$ admet un plus petit élément (avec démonstration)." },
      { chapter: 5, text: "Caractérisation des parties bornées (avec la démonstration)" },
      { chapter: 5, text: "Caractérisation de la borne supérieure, de la borne inférieure" },
      { chapter: 6, text: "Inégalité triangulaire dans $\\mathbb{C}$ (avec la démonstration)" },
      { chapter: 6, text: "Fonctions trigonométriques : propriétés, étude et courbe représentative" },
    ],
  },
  {
    id: "2026-09-28",
    start: "2026-09-28",
    label: "Semaine du 28/09/2026",
    docId: "1xMFTS7c-Kn44EL_9kfgiTwqF--7qLP4t",
    scope: [
      { chapter: 4, text: "Chapitre 4 : Sommes et produits, en entier." },
      { chapter: 5, text: "Chapitre 5 : Les nombres réels, jusqu'au paragraphe II.D inclus." },
    ],
    incontournables: [
      { chapter: 4, text: "Triangle de Pascal, propriétés remarquables." },
      { chapter: 4, text: "Formule du binôme de Newton (avec démonstration) : $(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n-k}$." },
      { chapter: 5, text: "Valeur absolue : définition et propriétés (avec démonstration de l'inégalité triangulaire $|x+y| \\leqslant |x| + |y|$)." },
      { chapter: 5, text: "Partie entière d'un nombre réel : définition et propriétés ($\\lfloor x \\rfloor \\leqslant x < \\lfloor x \\rfloor + 1$)." },
    ],
  },
  {
    id: "2026-09-21",
    start: "2026-09-21",
    label: "Semaine du 21/09/2026",
    docId: "1kOW5P7a_zImfDUnhWbbOFmWMW0v_q9AY",
    scope: [
      { chapter: 2, text: "Chapitre 2 : Ensembles, applications, relations, en entier." },
      { chapter: 3, text: "Chapitre 3 : Systèmes linéaires, en entier." },
    ],
    incontournables: [
      { chapter: 2, text: "Injection, surjection, bijection (définitions)." },
      { chapter: 2, text: "Soient $f : E \\to F$ et $g : F \\to G$. Si $f$ et $g$ sont injectives, $g \\circ f$ est injective." },
      { chapter: 2, text: "Soient $f : E \\to F$ et $g : F \\to G$. Si $f$ et $g$ sont surjectives, $g \\circ f$ est surjective." },
      { chapter: 2, text: "Relation d'équivalence, classe d'équivalence, exemples." },
      { chapter: 2, text: "Définition d'une relation d'ordre, ordre partiel, ordre total." },
    ],
  },
  {
    id: "2026-09-14",
    start: "2026-09-14",
    label: "Semaine du 14/09/2026",
    docId: "1IGGq9kqSv7yKBMnIiTaJgtwk4yiQUWMR",
    scope: [
      { chapter: 1, text: "Chapitre 1 : Logique et raisonnements mathématiques, en entier." },
      { chapter: 2, text: "Chapitre 2 : Ensembles, applications et relations, jusqu'au paragraphe V inclus." },
    ],
    incontournables: [
      { chapter: 1, text: "Montrer que : $n^2$ pair $\\Rightarrow$ $n$ pair (ch. 1, exercice 14)." },
      { chapter: 1, text: "Résoudre dans $\\mathbb{R}$ l'équation : $|x+3| - |x-1| - |2x+1| = 0$ (ch. 1, exercice 17)." },
      { chapter: 2, text: "Lois de Morgan (avec la démonstration)." },
      { chapter: 2, text: "Image directe d'une partie $A$ d'un ensemble $E$ par une application $f : E \\to F$, image réciproque d'une partie $B$ d'un ensemble $F$ par une application $f : E \\to F$." },
    ],
  },
];

export const KHOLLE_NOTE = "Les étudiants seront interrogés pendant 1 heure sur une question de cours et sur des exercices d'application. NB : un cours non su entraînera une note inférieure à 10/20.";
