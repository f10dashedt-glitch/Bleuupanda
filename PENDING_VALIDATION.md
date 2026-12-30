# En attente de validation

Rien ici ne bloque les leçons : chaque point dit ce qui est utilisé en attendant.
Quand un passage est illisible, l'ajouter ici : question, information à vérifier, section concernée, modification prévue.

## Le circuit RLC (livret, pages 58 à 63)

| N° | Page | Information à vérifier | Utilisé en attendant | Section | Si la réponse est différente |
| --- | --- | --- | --- | --- | --- |
| P3 | 63, ex. 2 | L'axe du temps de la figure 3 (énergie) n'a pas de valeurs. Sa période semble proche de 1,4 graduation ; le calcul donne T₀/2 = 0,7 ms. | seul le maximum 0,4 mJ est pris du livret | `ex2-energie` | remettre l'axe du livret |
| P4 | 60 | φ est imprimée « en (s) » | corrigé : radians | concept `o4` | aucune, c'est une erreur d'impression |
| P5 | 61 | q(t) a T₀ = 2 ms, i(t) a T₀ = 20 ms : deux circuits différents ? | les deux courbes ne sont pas reliées | concept `o6` | ajouter le lien |
| P6 | 58 à 62 | Démonstrations et deux « Remarque » (page 59) vides dans le livret | démonstrations écrites par BleuPanda ; les remarques ne sont pas inventées | concepts `o3` à `o9`, livret | ajouter le texte du professeur |

## Logarithme et exponentielle (cahier, 12 pages)

| N° | Page | Information à vérifier | Utilisé en attendant | Section | Si la réponse est différente |
| --- | --- | --- | --- | --- | --- |
| P7 | 3 | Application 1, question 2 : énoncé coupé | 0 ≤ ln x ≤ 2√x pour x ≥ 1 | `app-encadre` | nouvel énoncé |
| P8 | 3 | Application 1, question 3 : correction non terminée | correction écrite par BleuPanda, constante 8 | `app-cube` | remplacer par la méthode du cahier |
| P9 | 6 | Exposant du logarithme dans une limite : ln² ou lnᵅ ? | ln² x | `ex-lim-ln` | nouvel énoncé |
| P10 | 6, 10 | Limites sans correction dans le cahier | corrections écrites par BleuPanda | `ex-lim-ln`, `ex-lim-exp` | comparer avec la classe |
| P11 | 4, 7, 8, 9, 12 | Petites erreurs du cahier : lieu du minimum, dérivée de eˣ, signes de ∞, inégalité stricte | version juste, signalée dans la leçon | concepts `n3`, `n6` à `n8`, `app-exp` | me dire si une correction te surprend |

## Fiches et séries RC, RL ; cahier de complexes, pages 11 à 13

| N° | Source | Information à vérifier | Utilisé en attendant | Section | Si la réponse est différente |
| --- | --- | --- | --- | --- | --- |
| P12 | séries RC et RL | Les corrections sont écrites par BleuPanda : aucune correction officielle n'était fournie. Chaque valeur est recalculée dans `learn/notebook-values.js` | corrections BleuPanda | cahiers `dipole-rc`, `dipole-rl` | remplacer par la correction du professeur |
| P13 | cours RL (filière PC) | Une ligne écrit « τ = RC » pour le dipôle RL | τ = L/(R + r), faute de frappe probable | concept `l7` | aucune |
| P14 | fiche RL | Associations de bobines en série et en parallèle : au programme de 2BAC SM ? | non ajouté | aucune | ajouter une partie |
| P15 | série RC, ex. 7 | Symbole du générateur peu lisible sur la figure 14 | générateur de tension E = 12 V | `charge-initiale` | changer l'énoncé |
| P16 | cahier complexes, p. 13 | « Arg(α) ≡ 0 pour α ∈ ℝ* » | α > 0 ; un réel négatif a pour argument π | concepts `z13`, `z16` | aucune, c'est une correction mathématique |
| P17 | cahier complexes, p. 13 | Il manque « i » dans une ligne z = \|z\|(cos θ + sin θ), et « k ∈ π » | « i » rétabli, k ∈ ℤ | concept `z15` | aucune |

## Pro in Analyse (nationaux 2008 à 2011)

| N° | Page | Information à vérifier | Utilisé en attendant | Section | Si la réponse est différente |
| --- | --- | --- | --- | --- | --- |
| P27 | 2008 (deux sessions), 2009 normale | Corrigé officiel non retrouvé : 27 questions | correction de BleuPanda, signalée comme non officielle | `nationaux/data` | ajouter le corrigé officiel |
| P28 | 2009 et 2010 rattrapage, une question de 2010 normale | Le document officiel ne donne que les points : 23 questions | même règle | `nationaux/data` | aucune |
| P29 | 2009 rattrapage, II-3 | Le sujet prend α ≈ 1,5 ; le calcul donne environ 1,594 | énoncé non modifié ; la correction affichée donne les deux valeurs et explique l'écart | `inventaire.json` | aucune |
| P30 | 2011 rattrapage | Symboles ℝ et ℕ* absents du PDF, rétablis d'après une autre copie | rétablis dans les énoncés affichés, et signalés dans « Sources » | `inventaire.json` | corriger l'énoncé |

## Points validés

Cours **Les nombres complexes**, réponses du 2026-12-25.

| N° | Page | Question | Réponse | Modification faite |
| --- | --- | --- | --- | --- |
| 1 | 8 | Nom du parallélogramme | $\overrightarrow{AB} = \overrightarrow{OC}$, donc $OABC$ | avertissement retiré (`ex-parallelogramme`) |
| 2 | 10 | Signe dans \|z − 1 ? i\| = 4 | \|z − 1 + i\| = 4 | un seul énoncé, centre 1 − i, rayon 4 (`app-cercles`) |
| 3 | 11 | « +1 » à la fin de \|iz + 3\| = \|z/i − 4i + 1\| | oui | avertissement retiré (`app-mediatrice`) |
| 4 | 11 | Signe dans (3 − 2i)(1 ? i) | (3 − 2i)(1 + i) | énoncé et correction, module √26 inchangé (`ex-modules-op`) |

## Chimie : transformations limitées, équilibre, acides et bases (série 1 de photos)

| N° | Source | Information à vérifier | Utilisé en attendant | Section | Si la réponse est différente |
| --- | --- | --- | --- | --- | --- |
| P18 | photo 17 (floue) | Exercice 1 de la série de l'Unité 3 : illisible | non publié, marqué « à compléter » | notes de `transformations-limitees` | ajouter l'exercice |
| P19 | photo 17 (floue) | Exercice 2 : V₀ = 500 mL, σ₀ = 34,3 et σ₁ = 10,7 mS/m ? | ces valeurs, signalées dans la leçon (elles donnent la même constante) | `serie-ex2` | nouvelles valeurs |
| P20 | photos 1 à 8 | Erreurs du cahier : signe dans pH = pKe + log[HO⁻], K = Ke/KA pour la base dans l'eau, colonnes échangées dans le tableau du dosage | version démontrée, signalée dans la leçon | `acide-base`, k1, k2, k6, k7 | me dire si une correction te surprend |

## Deuxième série de photos (chimie, complexes)

| N° | Source | Information à vérifier | Utilisé en attendant | Section | Si la réponse est différente |
| --- | --- | --- | --- | --- | --- |
| P21 | livret p. 112 et 117 | Acide propanoïque, pH = 3,09 : C = 0,1 ou 0,01 mol/L ? Les deux pages se contredisent | C = 0,01 pour l'exercice de la page 117 (énoncé imprimé), écart signalé ; C = 0,1 est cohérent avec pKA = 4,9 | `app-propanoique`, `ex1-propanoique` | changer la donnée et les proportions |
| P22 | livret p. 112, ex. 2 | « acide ascorbique » écrit pour HCOOH | acide méthanoïque | `ex2-methanoique` | aucune |
| P23 | livret p. 122 | Dernier chiffre du pH flou : 3,4 ? | 3,4 (donne bien pKA = 4,8) | `ex-vinaigre-eau` | nouveaux calculs |
| P24 | page après la 122 (floue) | Exercices 1 à 3 illisibles | non publiés, « à compléter » | notes de `acide-base` | ajouter les exercices avec une photo nette |
| P25 | cahier complexes | « 3) Mesure d'angle de deux vecteurs » : titre sans texte | non publié, « en cours » | notes de `complexes` | ajouter la partie |
| P26 | cahier complexes | Une ligne divise cos par cos et sin par sin pour trouver π/12 | étape remplacée, signalée | `ex-pi-12` | aucune, c'est une correction mathématique |

## Points validés

- P1 : l'axe des courbes q(t) est bien en secondes, T = 6 ms (correction faite en classe).
- P2 : q(0,03 s) = 40 µC, et non 50 : l'énergie perdue est 4,2 mJ (correction au tableau). Leçon et figure corrigées.
