# B&G Shop — Démarrage rapide

## Ouvrir le site

Ouvrez `index.html` dans un navigateur ou servez le dossier avec un serveur web statique. Les pages principales sont :

- `index.html` : accueil et produits tendances
- `categories.html` : catalogue et filtres
- `product-detail.html` : détails et commande
- `login.html` : inscription et connexion
- `admin.html` : gestion locale du catalogue et des commandes

## État des données

Le client JavaScript Supabase est configuré pour le projet, mais les fonctionnalités du site ne l’utilisent pas encore. Les produits, comptes, commandes, messages et préférences sont toujours enregistrés dans le `localStorage` du navigateur : ils ne sont pas partagés entre visiteurs ni entre appareils et peuvent être effacés en supprimant les données du navigateur.

Ce mode est destiné aux essais locaux uniquement. Il ne fournit pas une authentification sécurisée ni un stockage adapté à la production. Les fonctionnalités devront être migrées vers Supabase avant tout déploiement réel.

## Médias importés

Les images et vidéos importées localement sont encodées dans le stockage du navigateur. Pour un usage réel, privilégiez des URL d’images hébergées ; le stockage navigateur est limité en capacité.

## QR code

Le QR code du site est disponible dans [images/bgshop-qr.png](images/bgshop-qr.png).
