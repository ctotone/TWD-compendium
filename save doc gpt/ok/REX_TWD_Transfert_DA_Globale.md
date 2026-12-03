# REX de transfert global — Direction artistique et productions visuelles TWD

## Objet du transfert

Ce document rassemble les décisions et productions visuelles du projet *The Walking Dead Universe RPG* réalisées dans cette conversation. La nouvelle conversation doit pouvoir poursuivre l’ensemble des visuels du projet, en s’appuyant sur cette direction artistique et sur les références jointes. Les REX de lot fournissent les détails de catalogue et de destination propres à chaque compendium.

## Direction artistique générale validée

- **Style :** BD moderne en noir et blanc, validée à partir de la maquette B.
- **Traitement :** contours et aplats noirs francs, gris neutres sélectifs pour modeler les formes et distinguer les plans, proportions et matériaux réalistes, usure appropriée à un univers de survie.
- **Ambiance :** post-apocalyptique, sobre, concrète et tendue. Garder les objets ou lieux lisibles en petit.
- **Couleur :** noir, blanc et niveaux de gris. Les fonds d’icônes sont anthracite uniforme, environ `#242424`.
- **Lumière :** éclairage clair venant du haut gauche, avec ombres plus denses en bas à droite, lorsque cela convient à l’objet.
- **Texte :** pas de texte intégré dans les icônes ou les bannières de compendium. Foundry affiche déjà le titre natif du compendium. Aucun logo, chiffre ou inscription lisible, sauf demande ultérieure.
- **Validation :** l’utilisateur dirige la création et garde le dernier mot. Une direction validée reste la référence jusqu’à modification explicite.

## Conventions techniques des lots déjà produits

- Icônes de compendiums : WebP carré, **256 × 256 px**, objet isolé et silhouette conçue pour être lisible dans Foundry à petite taille.
- Bannières de compendiums : WebP, **1000 × 230 px**, ratio **300:69**. Garder le dernier tiers droit pour l’illustration et une zone sombre dégagée à gauche pour le titre natif. L’illustration doit occuper presque toute la hauteur sans toucher les bords.
- Les portraits de refuges ont été livrés en WebP **768 × 768 px**. Ce format était un choix de production, non une exigence énoncée dans le REX source.
- Les lots sont fournis en ZIP avec leurs chemins de destination internes. Les archives restent des livrables de travail. Ne pas présumer que les fichiers ont déjà été installés dans le monde Foundry.

## Retour sur la composition des bannières

La première bannière Armes et protections laissait une illustration trop petite et trop centrée. L’utilisateur a demandé de déplacer le groupe vers la droite, dans le dernier tiers, puis a précisé le ratio 300:69 et demandé que l’illustration utilise presque toute la hauteur disponible sans être bord à bord. La version Armes et protections v3 a été cadrée pour ces contraintes. Les bannières des lots ultérieurs ont repris cette composition : visuel à droite, fond sombre à gauche, sans texte.

Cette consigne de bannière est une décision active pour les prochains compendiums, sous réserve d’une correction explicite de l’utilisateur.

## Lots produits et fichiers de référence

Les archives suivantes existent à la racine du dossier de projet `C:/Users/PC/Documents/ChatGPT/JDR - The Walking Dead/` :

| Lot | Archive livrée | Contenu annoncé |
|---|---|---|
| Armes | `TWD-Icones-Armes-28.zip` | 28 icônes, WebP 256 × 256 px. Une archive intermédiaire de 24 icônes existe aussi et ne constitue pas le lot final. |
| Protections | `TWD-Icones-Protections.zip` | 3 icônes, WebP 256 × 256 px. |
| Équipements | `TWD-Equipements.zip` | 77 nouvelles icônes, plus l’icône existante du pied-de-biche réutilisée, et la bannière. 79 fichiers au total. |
| Talents | `TWD-Talents.zip` | 59 icônes et la bannière. |
| Véhicules | `TWD-Vehicules.zip` | 11 icônes et la bannière. |
| Blessures critiques | `TWD-Blessures-Critiques.zip` | 36 icônes D66 et la bannière. Les représentations sont symboliques et sans mutilation explicite. |
| Projets | `TWD-Projets.zip` | 17 icônes et la bannière. |
| Refuges | `TWD-Refuges.zip` | 7 portraits carrés de lieux en 768 × 768 px et la bannière. |

Chaque lot dispose également d’un REX source dans le dossier du projet. Les REX précisent les noms exacts, les pistes visuelles et les chemins Foundry :

- `REX_TWD_Icones_Armes.md`
- `REX_TWD_Icones_Equipements.md`
- `REX_TWD_Icones_Talents_v2.md`
- `REX_TWD_Icones_Vehicules.md`
- `REX_TWD_Icones_Blessures_Critiques.md`
- `REX_TWD_Icones_Projets.md`
- `REX_TWD_Visuels_Refuges.md`

## Réserves et points à contrôler

- Le pilote pistolet avait été bloqué par le filtre d’ImageGen. Dans l’archive finale des 28 armes, quatre icônes manquantes ont ensuite été dessinées par formes raster programmatiques. Elles respectent le format, le fond et la palette, mais leur traitement est plus schématique et moins proche des icônes illustrées générées. À reprendre si une homogénéité stricte de la série est demandée.
- Dans le lot Projets, l’icône `fabriquer-fusil-fortune.webp` montre un fusil de fortune. `reparer-fusil.webp` montre un fusil accompagné d’une clé. Ces interprétations visuelles restent des choix d’illustration, non des règles.
- Certains sprites ont été produits par planches de six puis découpés en icônes indépendantes. Les compositions sont vérifiables dans les archives. Si un objet semble mal cadré ou attribué, inspecter l’image avant de la reprendre.
- Le REX source des Refuges ne fixait pas les dimensions des portraits. Les 768 × 768 px ont été choisies pour l’usage en portrait de lieu.
- Les icônes d’armes pilotes et les quatre ajouts à formes raster demandent davantage de contrôle stylistique que les autres lots. Ne pas qualifier tout le catalogue d’homogène au pixel près sans une revue visuelle.
- La maquette B d’origine a été affichée dans la conversation, mais n’est pas rangée parmi les archives de lots. Pour un transfert visuel le plus fidèle possible, joindre cette maquette si elle est récupérable. À défaut, les bannières et icônes déjà livrées sont les références disponibles.

## Étape suivante pour la nouvelle conversation

Joindre ce REX global, les archives des lots dont la nouvelle conversation devra s’inspirer, et le REX spécifique du prochain livrable. Pour une poursuite générale, joindre au minimum une bannière récente conforme au ratio, une icône d’objet, une icône de personnage ou de lieu selon le travail, et la maquette B si elle est disponible. Ne pas régénérer les lots déjà livrés sans demande explicite.

Avant chaque nouveau lot, lire son REX, respecter ses noms et chemins, garder la DA et la composition des bannières validées, puis vérifier les dimensions, le format, les noms et le contenu du ZIP.
