# En attente de validation

Points du cours **Les nombres complexes** à vérifier dans le cahier du professeur.
Rien ici ne bloque le projet : le cours est utilisable, et rien ne sera modifié avant ta réponse.

Pour répondre : écris le numéro et ce que dit le cahier (exemple : « 2 : signe + »).

| N° | Page du cahier | État |
| --- | --- | --- |
| 1 | 8 | en attente |
| 2 | 10 | en attente |
| 3 | 11 | en attente |
| 4 | 11 | en attente |

## 1. Nom du parallélogramme (page 8)

- **Question :** le parallélogramme est-il nommé de sorte que $\overrightarrow{AB} = \overrightarrow{OC}$ ?
- **À vérifier :** l'ordre des lettres du quadrilatère, peu lisible sur la photo. Il a été déduit de cette égalité.
- **Section concernée :** Cahier du prof, item `ex-parallelogramme` ; concept `z10` (affixe d'un point, d'un vecteur). La page affiche « Lecture du cahier à confirmer ».
- **Après ta réponse :** si c'est oui, retirer l'avertissement. Sinon, corriger le nom, l'égalité de vecteurs, le résultat attendu, la correction et la variante.

## 2. Signe dans |z − 1 ? i| = 4 (page 10)

- **Question :** le signe est-il + ou − ?
- **À vérifier :** le signe devant i. Le centre du cercle en dépend : 1 − i si l'énoncé est |z − 1 + i|, 1 + i si l'énoncé est |z − 1 − i|. Le rayon reste 4.
- **Section concernée :** Cahier du prof, item `app-cercles` ; concept `z12` (distances et ensembles de points). Les deux cas sont traités.
- **Après ta réponse :** garder seulement le bon énoncé et sa correction, et retirer l'avertissement.

## 3. « +1 » à la fin de |iz + 3| = |z/i − 4i + 1| (page 11)

- **Question :** y a-t-il bien « +1 » à la fin de la ligne ?
- **À vérifier :** la fin de la ligne, coupée sur la photo.
- **Section concernée :** Cahier du prof, item `app-mediatrice` ; concept `z12`.
- **Après ta réponse :** si c'est oui, retirer l'avertissement. Sinon, recalculer le point B, la médiatrice, son équation, les indices et les erreurs types.

## 4. Signe dans (3 − 2i)(1 ? i) (page 11)

- **Question :** le signe est-il + ou − ?
- **À vérifier :** le signe devant i. Le module est le même dans les deux cas (√26) : le résultat ne change pas.
- **Section concernée :** Cahier du prof, item `ex-modules-op` ; concept `z8` (module et opérations).
- **Après ta réponse :** écrire le bon signe dans l'énoncé et retirer l'avertissement.

## Après chaque modification

1. Mettre à jour `complexes/content/notebook.js`, `sourceNotes` dans `complexes/content/core.js`, `complexes/tools/math.js` et `complexes/course-plan.md`.
2. Garder les identifiants : la progression des élèves est enregistrée dessous.
3. Augmenter le `?v=` des fichiers changés, lancer `node tools/build-catalog.js` puis `npm test`.
4. Passer l'état du point à « validé » avec la date.
