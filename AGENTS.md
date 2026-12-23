# Principes d'ingénierie d'agents IA — Le Cerveau et les Mains

1. Préférer un workflow déterministe simple tant qu'une boucle d'agent n'est pas nécessaire.
2. Définir « fiable » avant de coder : mission en 1 phrase, métriques (précision/rappel/latence), cas vide.
3. Concevoir des outils stricts : schéma validé côté code, message d'erreur guidant (jamais un code nu), liste blanche, moindre privilège (ne jamais exposer `to=` ou secrets au modèle).
4. Séparer mémoire de travail (éphémère) et état durable (SQLite/Postgres). Invalider et relire les préférences chaque mois.
5. Nettoyer toute entrée brute (HTML/PDF -> Markdown via MarkItDown ou extracteur) pour limiter tokens et injections.
6. Garantir chaque règle critique en code déterministe : un contrôle est une ligne de code, pas une opinion du LLM.
7. Tester avec un jeu étiqueté + pièges (faux ID, doublon, hors sujet, injection) en mode `dry_run`.
8. Planifier dans le cloud avec un prompt autosuffisant, un fuseau horaire explicite, des secrets hors Git et une routine nocturne d'evals.
9. Exiger une validation humaine avant toute action irréversible (envoi externe, paiement, suppression, fusion en prod).
