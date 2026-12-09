# B&G Shop — Démarrage rapide

## Ouvrir le site

Ouvrez `index.html` dans un navigateur ou servez le dossier avec un serveur web statique. Les pages principales sont :

- `index.html` : accueil et produits tendances
- `categories.html` : catalogue et filtres
- `product-detail.html` : détails et commande
- `login.html` : inscription et connexion
- `admin.html` : gestion locale du catalogue et des commandes

## État des données

Le client JavaScript Supabase est configuré pour le projet. L’accueil, le catalogue et les fiches produit lisent les produits depuis la table `products`. Les autres données (comptes, commandes, messages et préférences) utilisent encore le `localStorage` du navigateur : elles ne sont pas partagées entre visiteurs ni entre appareils et peuvent être effacées en supprimant les données du navigateur.

Les modifications de produits depuis l’administration ne sont pas encore enregistrées dans Supabase. L’authentification locale n’est pas sécurisée ; ces fonctionnalités doivent être migrées avant tout déploiement réel.

## Médias importés

Les images et vidéos importées localement sont encodées dans le stockage du navigateur. Pour un usage réel, privilégiez des URL d’images hébergées ; le stockage navigateur est limité en capacité.

## QR code

Le QR code du site est disponible dans [images/bgshop-qr.png](images/bgshop-qr.png).
