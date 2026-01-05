# TRINITY


Fichier README


Contexte

Time Manager est une application web complète de gestion du temps des employés.
L’entreprise « … » nous mandaté de faire cette application.
Elle va permettre aux utilisateurs de pointer leurs entrées et sorties, aux managers de consulter les horaires, et à l’administrateur de gérer les utilisateurs et les équipes.
Cette application aura également pour objectif de regarder les performances (KPI) de chaque employé.
Celui-ci pourra consulter en ligne ses performances individuelles : heures supplémentaires travaillées, absences, retards, etc.
Dans notre projet, on a choisi 2 types de performance :
•	Absences
•	Heures supplémentaires travaillées
Le manager pourra disposer de toutes les KPI de son équipe. Par ailleurs, un employé ne pourra pas consulter les KPI de son collègue. Mais il pourra consulter les siens.
L’ensemble du projet repose sur une architecture full-stack conteneurisée avec Docker :
•	Frontend : NEXT + TAILWINDCSS + Vite (renseigner les outils utilisés pour son frontend)
•	Backend : REACT + Express (renseigner les outils utilisés pour son backend)
•	Base de données : PostgreSQL (renseigner les outils utilisés pour sla base de données)
•	Interface : pgAdmin pour notre interface graphique.
•	Reverse Proxy : Nginx (renseigner l’outil utilisé pour le reverse proxy)


Schéma de la structure du projet

time-manager/
├── frontend/                # Application Next + TailWindCSS
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│
├── backend/                 # API REACT
│   ├── Dockerfile
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── nginx/                   # Configuration du reverse proxy
│   └── default.conf
│
├── docker-compose.yml       # Orchestration Docker
├── .gitignore
└── README.md

PREREQUIS
Liste des outils à installer pour mener à bien notre projet :
•	Docker : Cet outil va nous permettre d’exécuter notre application WEB d’une manière indépendante de chaque conteneur.
•	REACT + TAILWINDCSS pour notre Frontend (rédiger les avantages et pourquoi on a choisi ces outils)
•	PGADMIN, Postgresql + Node.js pour la partie base de données et le Backend (rédiger les avantages et pourquoi on a choisi ces outils)
•	Nginx pour la sécurité du Traffic et des données des users. (rédiger les avantages et pourquoi on a choisi ces outils)
Démarrage du projet
On a utilisé GitHub afin d’héberger, partager, uniformiser et collaborer sur du code. Cela nous a permis de travailler de manière indépendante. Pour ce faire, On a utilisé l’approche DEVOPS pour bien mener notre projet. Il s’agit d’une notion fondamentale qu’on a voulu adopter dès le début de notre projet. En effet, cela nous a permis d’avoir une approche organisationnelle et technique afin d’:
•	Améliorer la qualité
•	Eviter les erreurs avant la mise en production (via des tests)
•	Uniformiser les environnements grâce à l’utilisation de conteneurs Docker
•	Automatiser les tâches répétitives, notamment les tests, déploiement, monitoring, etc.
•	Respecter les délais de livraison de l’API.
•	Rendre l’API Safe et fiable.

Par après, on s’est reparti les tâches :
•	Esteban & Lucas pour la partie front
•	Chris pour la partie base de données
•	Fallou pour la back


SCHEMAS (ou SCREEN ) pour la partie front end


SCHEMAS (ou SCREEN ) pour la partie BACK END


SCHEMAS (ou SCREEN ) pour la partie BASE DE DONNES

SCHEMAS (ou SCREEN ) pour la partie REVERSE PROXY



CONCLUSION

Ce projet a été conçu en suivant une approche DevOps, afin de garantir un développement fluide, automatisé et cohérent entre les différents environnements.
Grâce à l’utilisation de Docker, Sequelize, et d’un reverse proxy Nginx, l’application bénéficie d’une architecture modulaire, sécurisée et facilement déployable.
L’intégration de pipelines CI/CD (par exemple via GitHub Actions) permet d’automatiser les étapes de test, de build et de déploiement, réduisant ainsi les risques d’erreurs et accélérant la mise en production.
Cette démarche favorise une livraison continue, une meilleure collaboration entre les développeurs et les opérations, ainsi qu’une évolutivité durable du projet.

