# B&G Shop — Démarrage rapide

## Ouvrir le site

Ouvrez `index.html` dans un navigateur ou servez le dossier avec un serveur web statique. Les pages principales sont :

- `index.html` : accueil et produits tendances
- `categories.html` : catalogue et filtres
- `product-detail.html` : détails et commande
- `login.html` : inscription et connexion
- `admin.html` : gestion des produits et consultation des commandes

## État des données

Le client JavaScript Supabase est configuré pour le projet. L’accueil, le catalogue et les fiches produit lisent les produits depuis la table `products`. La connexion et l’inscription utilisent Supabase Auth. L’ajout et la suppression de produits dans l’administration sont enregistrés dans Supabase ; les images importées sont stockées dans le bucket `product-images`. L’administration affiche les commandes présentes dans `orders` et `order_items`, mais n’en modifie pas encore le statut.

Connectez-vous avec les identifiants du compte créé dans Supabase Auth. Le compte doit avoir le rôle `admin` dans `public.profiles` pour gérer les produits. Les anciens comptes créés uniquement dans le navigateur ne sont pas des comptes Supabase et ne peuvent pas se connecter.

La création des commandes, les messages, les vidéos et les préférences utilisent encore le `localStorage` du navigateur et ne sont pas partagés entre visiteurs ou appareils. Les anciennes commandes locales ne sont pas importées dans Supabase ni affichées dans la liste d’administration.

## Médias importés

Les images et vidéos importées localement sont encodées dans le stockage du navigateur. Pour un usage réel, privilégiez des URL d’images hébergées ; le stockage navigateur est limité en capacité.

## QR code

Le QR code du site est disponible dans [images/bgshop-qr.png](images/bgshop-qr.png).
