# Checklist globale de mise en production (6 piliers)

Extrait de l'Annexe A de *Le Cerveau et les Mains* (Édition 2027).

- [ ] **Poste** : mission en 1 phrase, critères chiffrés (précision/rappel/durée), cas vide défini.
- [ ] **Outils** : schémas d'entrée validés, erreurs guidantes, liste blanche fermée, paramètres sensibles en dur.
- [ ] **Mémoire** : état durable en base, anti-doublon par clé unique, journaux des succès **et** des échecs, revue mensuelle des préférences.
- [ ] **Garde-fous** : URL/titres/formats vérifiés en code, arrêt bruyant en cas d'anomalie, séparation données/consignes.
- [ ] **Tests (*evals*)** : jeu étiqueté + pièges (faux ID, doublon, hors sujet, injection), suivi tokens/durée/coût.
- [ ] **Déclencheurs** : exécution cloud, fuseau horaire explicite, prompt autosuffisant, secrets hors Git, mode `dry_run` validé.
