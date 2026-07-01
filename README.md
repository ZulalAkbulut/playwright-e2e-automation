# Projet d’Automatisation E2E avec Playwright

Ce projet démontre l’automatisation de tests end-to-end à l’aide de Playwright sur une application e-commerce de démonstration.

## Stack technique
- Playwright
- JavaScript
- Node.js

## Application testée
Sauce Demo (Application e-commerce de démonstration)

## Scénarios couverts
- Authentification utilisateur
- Ajout de produits au panier
- Processus de commande (checkout)
- Validation de la confirmation de commande

## Points clés du projet
- Approche de tests basée sur les données (data-driven testing)
- Fonctions réutilisables (helpers)
- Architecture de test propre (séparation des responsabilités)
- Automatisation d’un parcours utilisateur complet (E2E)

## Structure du projet
- data/ → données de test (utilisateurs, produits, checkout)
- helpers/ → fonctions réutilisables (login, panier, checkout)
- tests/ → scénarios de test

## Installation et exécution

```bash
npm install
npx playwright install
npx playwright test