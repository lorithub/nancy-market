# Nancy Market — Épicerie & Produits Locaux (Cotonou, Bénin)

Plateforme e-commerce autonome conçue pour digitaliser la prise de commande d'une épicerie de proximité à Cotonou (Bénin) via un tunnel de commande structuré sur WhatsApp, sans frais de passerelle de paiement ni infrastructure backend lourde.

##  Fonctionnalités Principales
- **Catalogue interactif en FCFA :** Filtrage dynamique par catégorie (*Céréales & Tubercules, Snacks Locaux, Boissons & Jus, Épicerie Sèche...*) et recherche instantanée.
- **Panier & Calcul de Livraison :** Gestion des quantités, variantes de conditionnement (1 kg, 5 kg, bouteille 1L...) et calcul automatique des frais selon la zone (Cotonou Centre, Périphérie, Abomey-Calavi, Retrait).
- **Tunnel de commande WhatsApp (`wa.me`) :** Génération automatique d'un récapitulatif formaté (client, quartier, mode de paiement Espèces / Mobile Money, détail des articles et total) envoyé directement au commerçant.
- **Mode Gestion Boutique (Admin léger) :** Interface protégée par code PIN permettant au commerçant d'ajouter, modifier, passer en rupture de stock ou supprimer des produits depuis son smartphone, avec persistance `localStorage` et sauvegarde/restauration au format JSON.
- **Design System *Forest & Sage* :** Direction artistique organique associant la palette `#01472e` / `#ccd5ae` / `#fefae0`, la typographie massive `Anton`, des rayons prononcés (`5rem` / `2.5rem`) et un overlay de texture SVG à 4 % d'opacité.

##  Architecture des Composants
```text
src/
├── data/products.js          # Configuration boutique (WhatsApp, zones livraison) & catalogue initial
├── hooks/useLocalStorage.js  # Synchronisation réactive de l'état React avec le stockage local
└── components/
    ├── Navbar.jsx            # Navigation flottante, recherche temps réel & accès Admin/Panier
    ├── Hero.jsx              # Section d'accueil typographique & visuel parallax
    ├── ProductCard.jsx       # Carte produit avec ajout rapide
    ├── ProductModal.jsx      # Modale de détail et sélection de format/quantité
    ├── CartDrawer.jsx        # Tiroir panier + formulaire checkout WhatsApp
    ├── AdminModal.jsx        # Back-office commerçant (PIN + CRUD + Export/Import JSON)
    └── Footer.jsx            # Coordonnées boutique Cotonou & horaires
### Formatage WhatsApp
- Encodage UTF-8 des détails de livraison Cotonou / Calavi.
