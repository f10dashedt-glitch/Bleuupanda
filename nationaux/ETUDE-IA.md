# Relier BleuPanda à une IA choisie par l'élève

Étude du 30 décembre 2026, à partir de la documentation d'OpenAI. Rien n'est branché.

## Sign in with ChatGPT

| Question | Réponse de la documentation |
| --- | --- |
| Est-ce officiel ? | Oui. Deux usages séparés : l'identité seule, ou l'identité plus l'utilisation du forfait ChatGPT pour des requêtes d'IA. |
| Android ? | L'identité seule : oui, par Chrome Custom Tabs et un lien App Link HTTPS, avec examen de l'application par OpenAI. |
| Utiliser le forfait de l'élève ? | Application commerciale ou hébergée à distance : seulement après accord d'OpenAI (formulaire). Application open source et exécutée localement : inscription directe, sans secret ni clé. |
| L'élève gratuit ? | Non. L'aide cite Go, Plus, Pro et Business pour les applications commerciales ; la documentation développeur cite Plus et Pro. |
| Coût pour nous ? | Pas de clé API pour ces requêtes. Elles consomment le forfait de l'élève, sans quota en plus. |
| Limite et arrêt ? | L'élève fixe un plafond par application et peut déconnecter dans les réglages de ChatGPT. |
| Technique | OAuth avec PKCE dans le navigateur du système, jamais dans une WebView. API Responses avec `store: false` et `stream: true`. |

## Pourquoi ce n'est pas branché

1. **Éligibilité non établie.** Le code est public, mais le dépôt n'a pas de licence : il n'est donc pas open source au sens habituel.
2. **Android n'est pas décrit pour l'usage du forfait.** Le parcours open source utilise un retour sur `127.0.0.1`, prévu pour une application locale ; la page Android ne traite que l'identité.
3. **Peu d'élèves concernés** : il faut un forfait payant.

## Ce qui est prêt

`learn/ai-provider.js` : personnage BleuPanda, contexte limité à la question en cours, niveau d'aide décidé par l'application, interface commune `AIProvider`.
Testé avec un faux fournisseur dans `nationaux/verify.js`. Aucun fournisseur n'est enregistré : aucun bouton, aucun envoi.

## Choix possibles

1. **Partager la question** : un bouton prépare le message, l'élève l'envoie lui-même dans l'application d'IA de son choix. Aucun compte à relier, aucun coût, marche avec un compte gratuit. La réponse arrive hors de BleuPanda, qui ne peut donc pas la contrôler.
2. **Demander l'accord d'OpenAI** avec le formulaire : à faire par le propriétaire du projet.
3. **Publier sous licence open source**, puis demander à OpenAI si une application Android est acceptée. Attention aux contenus qui ne nous appartiennent pas (sujets, musique, documents).

Gemini : la documentation propose une clé ou OAuth lié à un projet Google Cloud ; aucun moyen officiel trouvé pour utiliser l'abonnement de l'élève. Claude : non étudié.

## Sources

- https://developers.openai.com/siwc/quickstart
- https://developers.openai.com/siwc/native-mobile
- https://developers.openai.com/siwc/token-sharing-open-source
- https://developers.openai.com/siwc/token-sharing-open-source/sign-in
- https://developers.openai.com/siwc/token-sharing-open-source/preview-limitations
- https://help.openai.com/en/articles/20001542-using-your-chatgpt-plan-in-other-apps-and-sites
- https://ai.google.dev/gemini-api/docs/oauth
