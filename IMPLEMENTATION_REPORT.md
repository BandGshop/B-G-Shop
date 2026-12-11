# B&G Shop — État actuel du projet

## Site web

Le projet contient un site statique en français avec accueil, catalogue et filtres, fiches produit, panier, commande, vidéos, messagerie, paramètres et interface d’administration.

Les pages sont construites en HTML, CSS et JavaScript sans framework d’interface.

## Stockage et limites

Les données sont stockées uniquement dans le `localStorage` du navigateur. Elles ne sont ni partagées entre utilisateurs ou appareils, ni protégées par un serveur. L’authentification locale n’est pas adaptée à la production.

Aucun service de base de données ou d’authentification distant n’est configuré dans cette version. Il faudra implémenter et tester séparément une solution de stockage et d’authentification avant une mise en ligne destinée à de vrais clients.

## Exécution

Ouvrez `index.html` dans un navigateur ou servez le répertoire avec un serveur web statique. Consultez [QUICK_START.md](QUICK_START.md) pour les limites du mode local.
