# En attente de validation

Rien ici ne bloque les leçons : chaque point dit ce qui est utilisé en attendant.
Quand un passage est illisible, l'ajouter ici : question, information à vérifier, section concernée, modification prévue.

## Le circuit RLC (livret, pages 58 à 63)

| N° | Page | Information à vérifier | Utilisé en attendant | Section | Si la réponse est différente |
| --- | --- | --- | --- | --- | --- |
| P1 | 58, 63 | L'axe des courbes q(t) dit « t (ms) » avec 0,01 à 0,06. Est-ce des secondes ? | secondes, donc T = 6 ms | `ex1-courbe`, `ex1-energie` | avec des ms, T = 6 µs et L ≈ 0,91 µH : à corriger |
| P2 | 63, ex. 1 | Lectures q(0,006 s) ≈ 100 µC et q(0,03 s) ≈ 50 µC | 3,75 mJ perdus (3,45 à 4,05 accepté) | `ex1-energie` | nouvelle valeur et figure |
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

## Points validés

Cours **Les nombres complexes**, réponses du 2026-12-25.

| N° | Page | Question | Réponse | Modification faite |
| --- | --- | --- | --- | --- |
| 1 | 8 | Nom du parallélogramme | $\overrightarrow{AB} = \overrightarrow{OC}$, donc $OABC$ | avertissement retiré (`ex-parallelogramme`) |
| 2 | 10 | Signe dans \|z − 1 ? i\| = 4 | \|z − 1 + i\| = 4 | un seul énoncé, centre 1 − i, rayon 4 (`app-cercles`) |
| 3 | 11 | « +1 » à la fin de \|iz + 3\| = \|z/i − 4i + 1\| | oui | avertissement retiré (`app-mediatrice`) |
| 4 | 11 | Signe dans (3 − 2i)(1 ? i) | (3 − 2i)(1 + i) | énoncé et correction, module √26 inchangé (`ex-modules-op`) |
