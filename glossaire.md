# Glossaire IA & Agents — Le Cerveau et les Mains (Édition 2027)

Ce glossaire regroupe les notions fondamentales de l'IA moderne, de l'ingénierie d'agents et du jargon courant des plateformes (*ChatGPT*, *Claude*, *Gemini*). Les définitions privilégient la précision opérationnelle sur le marketing.

## 1. Fondamentaux IA & Machine Learning

| Terme | Définition courte |
|---|---|
| **Intelligence artificielle (IA)** | Ensemble de systèmes informatiques conçus pour accomplir des tâches associées à l'intelligence humaine (raisonnement, langage, perception, décision). |
| **Machine Learning (apprentissage automatique)** | Approche où un programme apprend des règles à partir de motifs dans les données plutôt que d'instructions écrites à la main. |
| **IA générative** | Sous-ensemble de l'IA capable de produire du nouveau contenu (texte, code, image, audio, vidéo). |
| **IA prédictive** | Modèle qui classe, reconnaît ou prévoit une valeur sans créer de nouveau contenu (détection de fraude, spam, recommandation). |
| **Modèle** | Programme statistique entraîné qui transforme une entrée (question, fichier) en sortie (réponse, prédiction, action). |
| **Chatbot** | Interface conversationnelle placée au-dessus d'un modèle (ex. *ChatGPT*, *Claude*, *Gemini*). |
| **Données** (*data*) & **Dataset** | Information exploitable par un programme. Un *dataset* est une collection structurée de données utilisée pour entraîner, valider ou évaluer un modèle. |
| **Réseau de neurones** | Architecture de couches de calcul empilées qui apprennent à détecter des motifs progressifs dans les données. |
| **Paramètres (poids)** | Milliards de réglages numériques internes ajustés pendant l'entraînement d'un modèle. |
| **Entraînement** (*training*) | Phase longue et coûteuse durant laquelle les paramètres d'un modèle sont ajustés à partir de données. |
| **Inférence** | Utilisation d'un modèle déjà entraîné pour générer une réponse. C'est ce qu'on exécute — et paie — à chaque requête. |
| **Transformer (et attention)** | Architecture dominante des LLM depuis 2017 (le « T » de *GPT*). Le mécanisme d'**attention** permet à chaque token généré de pondérer tous les autres tokens du contexte. |
| **Mixture of Experts (MoE)** | Technique divisant un modèle en sous-réseaux « experts » : seule une fraction des paramètres est activée par token pour réduire coût et latence. |
| **Distillation** | Entraînement d'un petit modèle pour imiter les sorties d'un grand modèle, afin de conserver l'essentiel de la qualité pour une fraction du coût. |
| **Open-weights vs Open source** | *Open-weights* : seuls les paramètres entraînés sont publiés (exécutables en local avec le matériel adapté). *Open source* : le code d'entraînement et les données sont également accessibles. |
| **AGI** (*Artificial General Intelligence*) | Intelligence artificielle générale capable d'égaler ou dépasser l'humain sur la majorité des tâches cognitives à valeur économique. Définition encore débattue. |

## 2. Infrastructure & Exécution

| Terme | Définition courte |
|---|---|
| **GPU** | Puce de calcul massivement parallèle indispensable pour entraîner et exécuter efficacement les réseaux de neurones. |
| **Data center** | Centre de données hébergeant des clusters de GPU alimentés et refroidis en continu. |
| **Cloud** | Infrastructure distante (serveurs d'un fournisseur) permettant d'exécuter modèles, API et agents sans matériel local lourd. |
| **API** | Interface programmatique permettant d'appeler un modèle ou un service externe depuis du code, sans passer par une interface web. |
| **Latence** | Délai entre l'envoi d'une requête et la réception de la réponse (ou du premier token en *streaming*). |

## 3. Prompting, Contexte & Sorties

| Terme | Définition courte |
|---|---|
| **Prompt & Prompt engineering** | Le *prompt* est l'instruction transmise au modèle ; le *prompt engineering* est l'art de la structurer clairement (rôle, contexte, contraintes, format). |
| **Token** | Morceau de mot (ou ponctuation) manipulé numériquement par un LLM (~4 caractères ou ¾ de mot anglais). Unité de mesure du contexte et de la facturation. |
| **Fenêtre de contexte** | Quantité maximale de tokens (entrée + sortie) qu'un modèle peut voir simultanément dans une requête. |
| **Context rot (dégradation du contexte)** | Baisse de qualité et perte d'information observées lorsque la fenêtre de contexte sature (phénomène *Lost in the Middle*, Annexe D). Plus grand ne veut pas dire plus fiable. |
| **LLM** (*Large Language Model*) | Grand modèle de langage prédisant le token suivant de façon itérative à partir de vastes corpus textuels. |
| **Modèle multimodal** | Modèle capable de traiter nativement plusieurs types d'entrées/sorties au-delà du texte (images, audio, vidéo, PDF). |
| **Température** | Paramètre réglant le caractère aléatoire des prédictions (`0.0–0.2` pour tâches structurées, plus haut pour rédaction). |
| **Prompt système** (*system prompt*) | Instruction prioritaire placée avant le message utilisateur par le développeur pour fixer le rôle, les règles et les garde-fous. |
| **Hallucination** | Contenu faux ou inventé produit avec assurance (lien inexistant, titre altéré, chiffre non vérifié). |
| **Sortie structurée** (*structured output*) | Réponse contrainte dans un format prédéfini (JSON, tableau, schéma typé) exploitable directement par du code ou un outil tiers. |

## 4. Mémoire, Recherche & Spécialisation

| Terme | Définition courte |
|---|---|
| **Embedding (plongement vectoriel)** | Représentation numérique d'un texte sous forme de vecteur : deux textes de sens proche ont des vecteurs proches. |
| **Recherche sémantique** | Recherche par le sens (via embeddings) plutôt que par correspondance exacte de mots-clés. |
| **RAG** | *Retrieval-Augmented Generation* : chercher d'abord les quelques passages pertinents (recherche sémantique ou hybride), puis les injecter dans le contexte du modèle. |
| **Fine-tuning (affinage)** | Reprise ciblée de l'entraînement d'un modèle existant pour modifier ses paramètres sur une tâche ou un style précis. |
| **Modèle de raisonnement** | Modèle générant des étapes intermédiaires de réflexion en tokens avant de répondre : plus lent et coûteux, mais souvent plus précis sur les tâches complexes. |

## 5. Agents, Outils & Écosystème

| Terme | Définition courte |
|---|---|
| **Agent d'IA** | Modèle de langage qui tourne en boucle avec des outils pour décider de ses étapes, agir et vérifier son résultat. |
| **Tool calling (appel d'outils)** | Mécanisme permettant au modèle de demander à un programme d'exécuter une action (lire un fichier, requêter une API, calculer, chercher sur le web). |
| **Workflow** | Séquence d'étapes déterminée à l'avance où le modèle intervient à des points précis (plus prévisible qu'un agent autonome). |
| **Harnais** (*harness*) | Environnement complet entourant un modèle : outils disponibles, boucles d'exécution, mémoire, garde-fous et fichiers de contexte. Fait la différence entre deux agents utilisant le même modèle. |
| **MCP** | *Model Context Protocol* (créé par Anthropic en 2024) : standard ouvert — comparable à un câble USB-C pour l'IA — permettant de brancher un LLM ou agent à des outils et sources de données externes. |
| **Connecteur** | Terme grand public désignant un MCP prêt à l'emploi dans une interface IA (ex. *connecteurs* dans Claude, souvent appelés *plugins* simples dans ChatGPT). |
| **Skill (compétence)** | Manuel ou « livre de recettes » réutilisable (instructions, conventions, scripts) qui apprend à un agent *comment* utiliser ses outils pour produire un résultat de qualité constante. |
| **Plugin** | **Attention au faux-ami** : chez ChatGPT, désigne souvent un simple connecteur (MCP), parfois enrichi de skills ; chez Claude, un **plugin** combine explicitement **MCP + Skill** (les outils **et** la méthode). |
| **Artefact** | Sortie non textuelle générée dans un panneau dédié (code, app, graphique, page web), souvent exécutable et partageable (*Claude Artifacts*, *ChatGPT Sites*). |
| **Browser use & Computer use** | Capacité d'un agent à piloter un navigateur web (*browser use*) ou l'ordinateur entier (*computer use*) pour cliquer, naviguer et automatiser des tâches sans API dédiée. |
| **Vibe coding** | Pratique consistant à développer un logiciel en décrivant son intention en langage naturel à une IA, parfois sans relire chaque ligne de code. |

**L'écosystème en 10 secondes**

| Concept | Analogie | Rôle concret |
|---|---|---|
| **MCP** | Câble USB-C | Protocole technique standard reliant l'IA aux outils externes. |
| **Connecteur** | Prise déjà branchée | Nom simplifié d'un MCP dans l'interface (marketplace ou perso). |
| **Skill** | Livre de recettes | Méthode réutilisable expliquant *comment* bien faire la tâche. |
| **Plugin** | Couteaux + recettes | Empaquetage **MCP + Skill** chez Claude (souvent = Connecteur chez ChatGPT). |
| **Artefact** | Objet livrable | App, graphe ou page web générés et partageables hors du fil de chat. |
| **Browser / Computer use** | Mains sur le clavier | Action directe dans le navigateur ou l'OS quand aucune API n'existe. |

## 6. Sécurité, Alignement & Évaluation

| Terme | Définition courte |
|---|---|
| **Moindre privilège** | Principe de sécurité consistant à ne donner à un agent que les outils et paramètres strictement nécessaires. |
| **Liste blanche** (*allowlist*) | Liste explicite des seuls outils ou domaines autorisés ; tout le reste est bloqué par défaut. |
| **Alignement** | Ensemble des techniques visant à ce qu'un modèle se comporte conformément aux intentions et valeurs souhaitées. |
| **RLHF** | *Reinforcement Learning from Human Feedback* : méthode d'entraînement utilisant des préférences/récompenses humaines pour guider les réponses du modèle. |
| **Garde-fous** (*guardrails*) | Règles, filtres et vérifications déterministes placés autour d'un modèle ou agent pour bloquer les actions dangereuses ou non conformes. |
| **Jailbreaking** | Technique visant à contourner les garde-fous d'un modèle via un prompt détourné. |
| **Injection de prompt** | Attaque consistant à cacher une consigne malveillante dans une donnée externe (page web, PDF, e-mail) que l'agent lit et risque d'exécuter. |
| **Red teaming** | Test offensif volontaire consistant à attaquer son propre système IA pour identifier ses failles avant mise en production. |
| **Eval (évaluation)** | Test automatisé mesurant un agent sur un jeu de cas réels étiquetés et des pièges. |
| **Dry-run** | Mode d'exécution simulé (sans envoi d'e-mail réel, sans écriture destructive ni paiement). |
| **Benchmark & Leaderboard** | Un *benchmark* est un examen standardisé pour comparer des modèles ; un *leaderboard* est le classement public qui agrège ces scores. |
