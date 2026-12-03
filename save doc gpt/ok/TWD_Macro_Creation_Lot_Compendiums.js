// TWD — Lot global : PNJ, Animaux, Modèles, Problèmes, Factions, Défis.
if(!game.user.isGM || game.system.id!=="twdu") return ui.notifications.error("Réservé au MJ sous TWDU.");
const S={
  "npc": [
    [
      "Anthony Brooks",
      "Enseignant",
      "",
      "survival,tech",
      "Têtu, relation avec Abigaïl",
      "Voiture, revolver, carte"
    ],
    [
      "Melissa Anderson",
      "Scénariste",
      "",
      "manipulation",
      "Effrayée, cherche protection",
      "Couteau, lampe, taser"
    ],
    [
      "Robert Young",
      "Gamin",
      "",
      "stealth,mobility",
      "Autonome, asthmatique",
      ""
    ],
    [
      "Bobby Miller",
      "Boxeur, voleur",
      "closeCombat",
      "mobility",
      "Veut être un caïd, aime Melissa",
      "Marteau, Vespa"
    ],
    [
      "Abigaïl Miller",
      "Fermière",
      "",
      "tech,endure",
      "Protège Bobby, cheville mal soignée",
      "Fusil à pompe, fourche, graines"
    ],
    [
      "George Lee",
      "Plombier",
      "",
      "scout,tech",
      "Borgne",
      "Hache, tente, matériel de survie, conserves"
    ],
    [
      "Kayla Clark",
      "Danseuse",
      "",
      "closeCombat,mobility",
      "Facilement insultée, curieuse",
      "Lance, vélo, casque"
    ],
    [
      "Doris Young",
      "Vieille dame",
      "tech",
      "leadership",
      "Malade, attachée aux anciennes lois",
      "Fauteuil roulant, schnaps"
    ],
    [
      "Elijah Flores",
      "Politicienne",
      "",
      "manipulation",
      "Visionnaire, n'aime pas Doris",
      "Chienne Rosa, revolver"
    ],
    [
      "Amber King",
      "Soldate",
      "",
      "rangedCombat,closeCombat",
      "Protège Elijah",
      "Fusil d'assaut, trois grenades, baïonnette, camouflage, survie, cartes, boussole, radio"
    ],
    [
      "Betty « Enclume » Hall",
      "Punk adolescente",
      "",
      "survival,stealth",
      "Refuse de parler du passé",
      "Couteau"
    ],
    [
      "Daniel Perez",
      "Agent de change",
      "",
      "leadership,manipulation",
      "Exagère ses capacités, préserve le groupe",
      "Pistolet"
    ],
    [
      "Nicole Perez",
      "Domestique",
      "",
      "medicine,scout",
      "Ne fait confiance à personne",
      "Pistolet, équipement médical basique"
    ],
    [
      "Samuel Carter",
      "Ouvrier",
      "closeCombat",
      "endure",
      "Protège Denise, suit un leader fort",
      "Marteau, fusil"
    ],
    [
      "Denise Carter",
      "Gamine",
      "",
      "stealth",
      "Traumatisée, compatissante",
      "Revolver caché"
    ],
    [
      "Raymond Green",
      "Docteur",
      "medicine",
      "manipulation",
      "Dépressif, pleure sa famille",
      "Équipement médical avancé"
    ],
    [
      "Emma Wilson",
      "Athlète",
      "",
      "endure,mobility",
      "Blessée, dévote",
      "Arc, tente"
    ],
    [
      "Ryan Smith",
      "Vieux monsieur",
      "",
      "tech,survival",
      "Taciturne, prévoit le pire",
      "Mobil-home, outils, fusil de chasse"
    ],
    [
      "Sharon Smith",
      "Vieille dame",
      "",
      "rangedCombat",
      "Imprudente, bruyante",
      "Revolver, trois bouteilles de liqueur"
    ],
    [
      "Anna Jones",
      "Medium",
      "",
      "medicine,manipulation",
      "Croit sauver l'humanité, dissocie",
      "Matraque, symboles sacrés, encens, champignons"
    ],
    [
      "Nicolas White;Amy Hall",
      "Soldats",
      "rangedCombat",
      "force",
      "Main de fer, machisme",
      "Fusil d'assaut, plastic, pistolet, couteau, vision nocturne"
    ],
    [
      "Ronald Green",
      "Ingénieur",
      "",
      "tech,scout",
      "Évite les conflits, poète",
      "Boîte à outils, radio"
    ],
    [
      "Ki Wilson",
      "Infirmier",
      "",
      "medicine,manipulation",
      "Fera ce qu'il faut",
      "Équipement médical basique"
    ],
    [
      "Demián Vergara",
      "Vagabond",
      "",
      "survival",
      "Cherche une croyance",
      "Revolver, tournevis"
    ],
    [
      "Gael Barrazza",
      "Psychothérapeute",
      "leadership",
      "manipulation",
      "Décisions difficiles, compassion épuisée",
      "Fusil, ciseaux, cigarettes"
    ],
    [
      "Angela Flores",
      "Étudiante en médecine",
      "",
      "medicine,tech,manipulation",
      "Cache ses douleurs, protège son bébé",
      "Équipement médical basique"
    ],
    [
      "Jacob Flores",
      "Bébé",
      "",
      "",
      "Bébé non désiré, pleure",
      ""
    ],
    [
      "Jason Lee",
      "Fermier",
      "",
      "survival,endure",
      "Responsable d'autrui",
      "Fusil de précision, couteau, guitare, champignons"
    ],
    [
      "Barbara Ferrara",
      "Ado fugueuse",
      "",
      "closeCombat,stealth",
      "Aime Angela secrètement, prend des risques",
      "Hache, poignard, revolver, moto"
    ],
    [
      "Jason Brooks",
      "Chasseur",
      "survival,rangedCombat",
      "mobility,closeCombat,stealth",
      "Blessé, seul ; secret : ancien groupe de tueurs, sadique",
      "Fusil de chasse, 6 rations, couteau"
    ],
    [
      "Rita Harvey;Danny Harvey;Rosalynn Harvey",
      "Gamins",
      "",
      "stealth,mobility",
      "Loyaux entre eux, parents tués, méfiants",
      "Vélos, machettes, 3 rations"
    ],
    [
      "Santiago Perez",
      "Chirurgien",
      "medicine",
      "tech",
      "Lâche ; secret : dépendant aux pilules",
      "Équipement médical basique, drogues, Vespa, 4 rations"
    ],
    [
      "Paula Rodriguez",
      "Institutrice",
      "",
      "tech,survival",
      "Diabétique",
      "Voiture de sport, insuline, pistolet déchargé, 4 rations"
    ],
    [
      "Lenny Smith;Ross Brown",
      "Musiciens",
      "",
      "rangedCombat",
      "Ne surmontent pas leur peur",
      "Violons, mitraillettes, 6 rations, chien Lennon, voiture"
    ],
    [
      "Joey Chard",
      "Ouvrier",
      "endure",
      "force,closeCombat",
      "Timide, vengeance ; secret : tombe facilement amoureux",
      "Masse, 6 rations, pick-up sur réserve"
    ],
    [
      "Peter Sloan;Patricia Anderson",
      "Adolescents",
      "",
      "stealth,closeCombat,manipulation",
      "Affamés ; secret : voleurs et meurtriers",
      "Couteaux cachés, lacrymo, pelles"
    ],
    [
      "Zoe Valdez",
      "Policière",
      "rangedCombat",
      "stealth,leadership,closeCombat",
      "Aime commander",
      "Revolver, chapeau, insigne, voiture, 6 rations, fusil, couteau, gibier, 5 bouteilles de vin"
    ],
    [
      "Harry Lee",
      "Athlète",
      "mobility",
      "closeCombat,scout",
      "Morale de l'ancien monde",
      "Moto, revolver, hachette, 4 rations, cartes d'identité"
    ],
    [
      "Angelina Banich",
      "Femme au foyer",
      "rangedCombat",
      "survival,stealth,closeCombat",
      "Instable, solitaire ; secret : a tué son groupe",
      "Pistolet, couteau, 2 rations"
    ],
    [
      "Viviane Moore;James Moore",
      "Époux",
      "",
      "closeCombat,survival",
      "Viviane enceinte, cherchent un abri",
      "2 rations, 2 armes de poing, voiture"
    ],
    [
      "Lucas Resick",
      "Psychologue",
      "manipulation",
      "scout",
      "Fait le nécessaire pour survivre",
      "Fusil, 2 rations, voiture, tente"
    ],
    [
      "Kai Patel",
      "Mécanicien",
      "tech",
      "closeCombat",
      "Évite conflits ; secret : loyal au plus fort",
      "Jeep, outils, mitraillette, hache, 6 rations, essence"
    ],
    [
      "Roger Hammond;Kit Wilson",
      "Soldats",
      "rangedCombat",
      "closeCombat,survival,endure,mobility",
      "Traumatisés, ami mortellement blessé",
      "Fusil d'assaut, pistolets, couteaux, 12 rations, survie"
    ],
    [
      "Melissa Jackson",
      "Ex-droguée",
      "",
      "stealth,medicine",
      "Pense le pire des gens",
      "Équipement médical basique, pioche, 2 rations, grenade"
    ],
    [
      "Ellen Kay",
      "Professeure",
      "tech",
      "manipulation",
      "Manipule, sang-froid ; secret : n'oublie jamais une injustice",
      "Couteau, bouclier, 4 rations, autre survivant"
    ],
    [
      "Ming-Na Ho",
      "Pompière",
      "endure",
      "survival,closeCombat,force",
      "Dépressive ; secret : tuberculose latente",
      "Hache, 10 rations, moto, tente"
    ],
    [
      "Kayd Pierson;Scott Pierson",
      "Père et fils",
      "",
      "scout,stealth,mobility",
      "Prêts à tout pour survivre",
      "Couteau, hache, garrot, 2 rations"
    ],
    [
      "Madeline Rivera",
      "Agent de change",
      "manipulation",
      "",
      "Trop sûre d'elle ; secret : blâme le plus faible",
      "Voiture, 20 rations, fusil"
    ],
    [
      "Stu Harrison",
      "Auteur de dessin animé",
      "",
      "",
      "Compte sur la chance ; secret : expose autrui au danger",
      "2 rations, poncho camouflé, corne de brume"
    ],
    [
      "Ezra Faheem",
      "Infirmier",
      "",
      "medicine,closeCombat",
      "Problèmes de confiance",
      "Équipement médical basique, voiture, 10 rations, lance-harpon"
    ],
    [
      "Elliot Harper",
      "Ingénieur",
      "tech",
      "",
      "Aime les enfants ; secret : sacrifierait tout pour un enfant",
      "Pelle, survie, 2 rations"
    ],
    [
      "Wayne Vo",
      "Propriétaire",
      "",
      "",
      "Alcoolique",
      ""
    ],
    [
      "Anne Jackson",
      "Actrice",
      "",
      "stealth,closeCombat",
      "Insomniaque ; secret : entend des voix",
      "Sabre, 2 rations"
    ],
    [
      "Zane Sparks",
      "Dresseur",
      "",
      "rangedCombat,survival",
      "Inflexible",
      "Perche, gants, filets, pelle, taser, 5 rations"
    ],
    [
      "Jessica Fryers",
      "Pilote",
      "mobility",
      "closeCombat,manipulation",
      "Têtue, blessée ; secret : faction secrète",
      "Carabine, avion sans carburant, couteau"
    ],
    [
      "Luke McGowan",
      "Assassin",
      "rangedCombat,closeCombat",
      "stealth",
      "Ne suit pas les règles ; secret : loyal à lui seul",
      "Fusil de chasse, pelle, couteau, Vespa, 4 rations, chat"
    ],
    [
      "Mira Bello",
      "Agent de production",
      "",
      "endure",
      "Solitaire, effrayée",
      "Hache à deux mains, 1 ration"
    ],
    [
      "Selena Cabello;Eva Cabello",
      "Sœurs, cuisinière et journaliste",
      "",
      "survival",
      "Refusent les étrangers ; secret : Selena a perdu ses jumeaux",
      "Battes, lances, pièges, 2 grenades, 8 rations"
    ],
    [
      "Jacky Hearts",
      "Influenceuse",
      "",
      "",
      "S'en prend aux faibles ; secret : voleuse et meurtrière",
      "Vélo, revolver, marteau, photo, batteries, compagnon Claude, 8 rations"
    ],
    [
      "Esmerelda Rains",
      "Conductrice de bus",
      "",
      "mobility",
      "Connaît un endroit sûr ; secret : ment constamment",
      "Insigne, revolver, bague, bandage"
    ],
    [
      "Oscar Lahm",
      "Éboueur",
      "",
      "endure,closeCombat",
      "Pense le pire des gens",
      "Camion, équipement, fusil, nunchaku, tournevis, 20 rations"
    ],
    [
      "Sheila Barboza",
      "Femme de ménage",
      "",
      "",
      "A vécu dans un bunker ; secret : retenue par le propriétaire",
      "Fusil de chasse, survie, soins, 10 rations, hache, tente, solaire, radio, voiture"
    ],
    [
      "Le Maire",
      "Gardien de prison",
      "manipulation,rangedCombat",
      "scout,survival,closeCombat",
      "Intrépide ; secret : contrôle, vengeance",
      "2 pistolets, gilet, Jeep, planque, jumelles, 10 rations"
    ],
    [
      "Adam Stark",
      "Boucher",
      "closeCombat",
      "",
      "Trop gentil",
      "Hachoir, couteau, revolver, 6 rations, tente, cheval"
    ],
    [
      "Dax Heinz",
      "Vendeur de voitures",
      "",
      "manipulation,stealth",
      "Protège son frère mourant",
      "Survie, 6 rations, 3 Molotov, hache"
    ]
  ],
  "arch": [
    [
      "Criminel",
      "ATTRIBUT PRINCIPAL : Vigueur\nCOMPÉTENCE PRINCIPALE : Combat rapproché\nTALENTS : Posture menaçante, Marchandeur, Coups bas\nChoisissez parmi les options ci-dessous ou inventez les vôtres.\nPROBLÈMES\n- Je n’obéis jamais à l’autorité.\n- Je suis accro à la drogue.\n- J’ai honte de mon passé.\nMOTIVATION\n- On ne s’en tire pas comme ça quand on tente de\nm’en mettre une.\n- La haine.\n- Je retrouverai mes sœurs.\nÉQUIPEMENT\nLancez trois fois un D6.\n1. Gros revolver\n2. Hache\n3. Rossignol\n4. Moto\n5. Fusil\n6. Réserve de drogues et de médicaments\n"
    ],
    [
      "Fermier",
      "ATTRIBUT PRINCIPAL : Vigueur\nCOMPÉTENCE PRINCIPALE : Force\nTALENTS : Tracker, Pisteur, Dur à cuire, La terre nourrit\nChoisissez parmi les options ci-dessous ou inventez les\nvôtres.\nPROBLÈMES\n- Rage\n- Malade\n- Doctrinaire\nMOTIVATION\n- Je fais ce qui est juste.\n- N’abandonne jamais.\n- Jésus marche à mes côtés.\nÉQUIPEMENT\nLancez trois fois un D6.\n1. Fusil\n2. Hache\n3. Jeep\n4. Boîte à outils\n5. Tente\n6. Matériel de survie\n"
    ],
    [
      "Flic",
      "ATTRIBUT PRINCIPAL : Esprit\nCOMPÉTENCE PRINCIPALE : Reconnaissance\nTALENTS : Mains fermes, Attentif, Sens moral\nChoisissez parmi les options ci-dessous ou inventez les\nvôtres.\nPROBLÈMES\n- Ne fait pas confiance aux étrangers.\n- Dépressive.\n- Je prends tous les risques pour protéger mon enfant.\nMOTIVATION\n- Fait ce qu’il faut.\n- Je suis la loi.\n- Nous reconstruirons un monde meilleur.\nÉQUIPEMENT\nLancez trois fois un D6.\n1. Matériel antiémeute (valeur de Protection : 6)\n2. Revolver\n3. Fusil\n4. Hache\n5. Fusil d’assaut\n6. Insigne\n"
    ],
    [
      "Gamin",
      "ATTRIBUT PRINCIPAL : Agilité\nCOMPÉTENCE PRINCIPALE : Mobilité\nTALENTS : Combat au couteau, Têtu, Un enfant de ce monde\nChoisissez parmi les options ci-dessous ou inventez les vôtres.\nPROBLÈMES\n- Peur du noir.\n- Les gens me traitent comme un enfant.\n- Ne laissera personne s’approcher.\nMOTIVATION\n- Mon père me croit fort.\n- Les enfants grandiront et régneront sur le monde.\n- Je protégerai mes amis.\nÉQUIPEMENT\nLancez trois fois un D6.\n1. Pistolet avec silencieux de fortune\n2. Lance\n3. Matériel de football américain (valeur de Protection : 4)\n4. Scooter\n5. D6 cocktails Molotov\n6. Chien\n"
    ],
    [
      "Laissé pour compte",
      "ATTRIBUT PRINCIPAL : Agilité\nCOMPÉTENCE PRINCIPALE : Discrétion\nTALENTS : Fondu de vitesse, Timide, Chasseur-cueilleur\nChoisissez parmi les options ci-dessous ou inventez les vôtres.\nPROBLÈMES\n- Peur de dire ce que je pense.\n- Je me moque de vivre.\n- Kleptomane.\nMOTIVATION\n- Personne ne peut me tuer.\n- C’est ma chance.\n- L’amour.\nÉQUIPEMENT\nLancez trois fois un D6.\n1. Voiture de livraison de pizzas\n2. Machette\n3. Poêle à frire\n4. Jumelles\n5. Sac de couchage\n6. Canne à pêche\n"
    ],
    [
      "Médecin",
      "ATTRIBUT PRINCIPAL : Empathie\nCOMPÉTENCE PRINCIPALE : Médecine\nTALENTS : Médecine d’urgence,\nHiérarchie docteur/patient, Blasé\nChoisissez parmi les options ci-dessous ou inventez les vôtres.\nPROBLÈMES\n- Amère.\n- J’ai juré d’aider.\n- Amour à sens unique.\nMOTIVATION\n- Peur de la mort.\n- But plus noble.\n- Je retrouverai ma femme.\nÉQUIPEMENT\nLancez trois fois un D6.\n1. Équipement médical basique\n2. Médicaments et traitements\n3. Lance (scalpel fixé à un bâton)\n4. Voiture\n5. Journal intime\n6. Pistolet\n"
    ],
    [
      "Parent au foyer",
      "ATTRIBUT PRINCIPAL : Vigueur\nCOMPÉTENCE PRINCIPALE : Endurance\nTALENTS : Visage innocent, Dos au mur,\nPlutôt mort que brisé\nChoisissez parmi les options ci-dessous\nou inventez les vôtres.\nPROBLÈMES\n- Soif de sang.\n- Alcoolique.\n- Toujours en quête d’amour et d’attention.\nMOTIVATION\n- J’ai juré de ne plus jamais être une victime.\n- J’ai traversé l’enfer.\n- Je n’abandonnerai pas mon rêve.\nÉQUIPEMENT\nLancez trois fois un D6.\n1. Pelle\n2. Arc et flèches\n3. Sacoches d’herbes médicinales\n4. Antalgiques\n5. Tente\n6. Voiture\n"
    ],
    [
      "Paria",
      "ATTRIBUT PRINCIPAL : Esprit\nCOMPÉTENCE PRINCIPALE : Survie\nTALENTS : Plus d’un tour dans son sac, Récupérateur, Loup solitaire\nChoisissez parmi les options ci-dessous ou inventez les vôtres.\nPROBLÈMES\n- Alcoolique.\n- Les gens ne m’aiment pas.\n- Attitude étrange.\nMOTIVATION\n- Je suis une survivante.\n- Ce groupe est ma nouvelle famille.\n- Avide de vengeance.\nÉQUIPEMENT\nLancez trois fois un D6.\n1. D6 cocktails Molotov\n2. Pistolet\n3. Lance\n4. Menottes\n5. Armure de tissus et de vieux journaux\n(valeur de Protection : 4)\n6. D6 bouteilles d’alcool frelaté\n"
    ],
    [
      "Politicien",
      "ATTRIBUT PRINCIPAL : Empathie\nCOMPÉTENCE PRINCIPALE : Manipulation\nTALENTS : Recruteur, Baratineur, Le bon mot au bon moment\nChoisissez parmi les options ci-dessous ou inventez les vôtres.\nPROBLÈMES\n- Je ne présente jamais d’excuses.\n- Terrifié par les morts ambulants.\n- Je promets plus que je devrais.\nMOTIVATION\n- Je les mènerai.\n- Mes ancêtres ont lutté chèrement.\n- C’est un nouveau départ.\nÉQUIPEMENT\nLancez trois fois un D6.\n1. Fusil d’assaut\n2. Bouteille de champagne\n3. Limousine blindée (valeur de Protection : +2)\n4. Radio à manivelle\n5. Notes pour un futur livre sur cette ère nouvelle\n6. Deux couteaux\n"
    ],
    [
      "Prêcheur",
      "ATTRIBUT PRINCIPAL : Empathie\nCOMPÉTENCE PRINCIPALE : Commandement\nTALENTS : Berger, Protégé par une puissance\nsupérieure, Prêcheur\nChoisissez parmi les options ci-dessous\nou inventez les vôtres.\nPROBLÈMES\n- Peur du conflit.\n- Délirant.\n- Égoïste.\nMOTIVATION\n- Je marche avec le Seigneur.\n- Se racheter.\n- La fin des temps est là.\nÉQUIPEMENT\nLancez trois fois un D6.\n1. Bible\n2. Lance bricolée\n3. Guitare\n4. Scooter\n5. Croix en fer\n6. Vin et hosties\n"
    ],
    [
      "Scientifique",
      "ATTRIBUT PRINCIPAL : Esprit\nCOMPÉTENCE PRINCIPALE : Technique\nTALENTS : Intuitif, Technoblabla, Bricolo\nChoisissez parmi les options ci-dessous ou inventez les\nvôtres.\nPROBLÈMES\n- Haineux.\n- Analyse le monde par la logique et non les émotions.\n- Morale douteuse.\nMOTIVATION\n- Je vous sauverai tous.\n- Peur de mourir.\n- Les chances ne sont jamais nulles.\nÉQUIPEMENT\nLancez trois fois un D6.\n1. Masse\n2. Pistolet\n3. Lampe-torche\n4. Tente\n5. Réchaud avec essence et briquet\n6. Équipement médical basique\n"
    ],
    [
      "Soldat",
      "ATTRIBUT PRINCIPAL : Agilité\nCOMPÉTENCE PRINCIPALE : Combat à distance\nTALENTS : Désenchanté, Les yeux sur la cible,\nTir de suppression\nChoisissez parmi les options ci-dessous ou inventez les vôtres.\nPROBLÈMES\n- Je ne tuerai plus d’être humain.\n- Je sais ce qui est le mieux.\n- Je protège les faibles.\nMOTIVATION\n- J’ai vu mon ami se faire dévorer.\n- Je trouverai le moyen de régler ça.\n- La discipline.\nÉQUIPEMENT\nLancez trois fois un D6.\n1. Fusil d’assaut\n2. Baïonnette\n3. D6 grenades\n4. Jumelles\n5. Équipement médical basique\n6. Pistolet\n"
    ]
  ],
  "issues": [
    [
      "PNJ",
      [
        [
          "11",
          "Lâche"
        ],
        [
          "12",
          "N’abandonne jamais"
        ],
        [
          "13",
          "Cherche à s’affirmer"
        ],
        [
          "14",
          "Veut prendre les rênes"
        ],
        [
          "15",
          "Toujours aux aguets"
        ],
        [
          "16",
          "Ne s’arrête jamais de parler"
        ],
        [
          "21",
          "Dépressive"
        ],
        [
          "22",
          "En colère"
        ],
        [
          "23",
          "Facilement insultée"
        ],
        [
          "24",
          "Alcoolique"
        ],
        [
          "25",
          "Toujours affamée"
        ],
        [
          "26",
          "Petite brute"
        ],
        [
          "31",
          "Prend ce qu’il veut"
        ],
        [
          "32",
          "Religieux"
        ],
        [
          "33",
          "Généreux"
        ],
        [
          "34",
          "Insensible"
        ],
        [
          "35",
          "Obsédé par la musique"
        ],
        [
          "36",
          "Sacrifierait tout pour survivre"
        ],
        [
          "41",
          "Rit devant l’état du monde"
        ],
        [
          "42",
          "Tordue"
        ],
        [
          "43",
          "Tombe facilement amoureuse"
        ],
        [
          "44",
          "Ne fait confiance à personne"
        ],
        [
          "45",
          "Ouïe déficiente"
        ],
        [
          "46",
          "Passé criminel"
        ],
        [
          "51",
          "Pacifiste"
        ],
        [
          "52",
          "Se soucie uniquement de son enfant/ami/ frère/sœur"
        ],
        [
          "53",
          "Veut bâtir un nouveau monde"
        ],
        [
          "54",
          "S’attend au pire de la part de tout le monde"
        ],
        [
          "55",
          "Prend facilement peur"
        ],
        [
          "56",
          "Solitaire"
        ],
        [
          "61",
          "Veut faire ce qui est juste"
        ],
        [
          "62",
          "Aime jaser"
        ],
        [
          "63",
          "Maladie en phase terminale"
        ],
        [
          "64",
          "Frimeuse"
        ],
        [
          "65",
          "Ne suit pas les règles"
        ],
        [
          "66",
          "Remet le chef en cause"
        ]
      ],
      false
    ],
    [
      "PNJ secrets",
      [
        [
          "11",
          "Suicidaire"
        ],
        [
          "12",
          "Meurtrier"
        ],
        [
          "13",
          "Junkie"
        ],
        [
          "14",
          "Garde son frère/sa sœur/sa famille/son ami enfermé quelque part"
        ],
        [
          "15",
          "Vénère les morts"
        ],
        [
          "16",
          "Veut tuer quelqu’un"
        ],
        [
          "21",
          "Follement amoureuse de quelqu’un qui ne partage pas ses sentiments"
        ],
        [
          "22",
          "Psychopathe"
        ],
        [
          "23",
          "Veut voir le monde brûler"
        ],
        [
          "24",
          "Se punit"
        ],
        [
          "25",
          "Entend des voix autoritaires"
        ],
        [
          "26",
          "Traumatisée"
        ],
        [
          "31",
          "Adore se battre"
        ],
        [
          "32",
          "Traître"
        ],
        [
          "33",
          "Mythomane"
        ],
        [
          "34",
          "Plan secret"
        ],
        [
          "35",
          "Veut quelqu’un/quelque chose du groupe"
        ],
        [
          "36",
          "Ment sur un sujet"
        ],
        [
          "41",
          "Prétend être talentueuse"
        ],
        [
          "42",
          "Ment sur les atrocités qu’elle a commises"
        ],
        [
          "43",
          "Propage des rumeurs pour asseoir son influence"
        ],
        [
          "44",
          "Œuvre pour une autre faction"
        ],
        [
          "45",
          "Pyromane"
        ],
        [
          "46",
          "Assassine ses opposants"
        ],
        [
          "51",
          "A oublié sa véritable identité"
        ],
        [
          "52",
          "Ment sur ce qu’il sait"
        ],
        [
          "53",
          "Garde un proche changé en rôdeur en guise d’animal de compagnie"
        ],
        [
          "54",
          "A entraîné ses enfants à tuer, voler et mentir"
        ],
        [
          "55",
          "Cannibale"
        ],
        [
          "56",
          "Croit que les morts sont un châtiment divin"
        ],
        [
          "61",
          "Voleuse"
        ],
        [
          "62",
          "Aime tourmenter ses adversaires"
        ],
        [
          "63",
          "Connaît des tunnels secrets remplis de ressources"
        ],
        [
          "64",
          "A été mordue"
        ],
        [
          "65",
          "Souffre d’une maladie contagieuse"
        ],
        [
          "66",
          "Drogue les gens pour prendre leur équipement ou les emprisonner"
        ]
      ],
      true
    ],
    [
      "Refuges",
      [
        [
          "11",
          "Dépend d’une source de nourriture qui finira par se vider"
        ],
        [
          "12",
          "Dépend d’armes à feu et de munitions"
        ],
        [
          "13",
          "Froid extrême en hiver"
        ],
        [
          "14",
          "De la nourriture ou de l’eau pourraient être souillées"
        ],
        [
          "15",
          "Facile à repérer de loin"
        ],
        [
          "16",
          "Défenses difficiles à renforcer"
        ],
        [
          "21",
          "Proche de grandes meutes de rôdeurs"
        ],
        [
          "22",
          "Considéré comme son territoire par un autre groupe"
        ],
        [
          "23",
          "Exigu, ce qui crée des tensions dans le groupe"
        ],
        [
          "24",
          "Certaines zones du refuge non sécurisées"
        ],
        [
          "25",
          "Des rats partout"
        ],
        [
          "26",
          "Endroit bien connu de la population"
        ],
        [
          "31",
          "Terrain de chasse d’une meute de loups"
        ],
        [
          "32",
          "Partagé avec un autre groupe"
        ],
        [
          "33",
          "Rôdeurs régulièrement attirés ici par quelque chose"
        ],
        [
          "34",
          "Entrée dangereuse"
        ],
        [
          "35",
          "Sous le joug d’un PNJ"
        ],
        [
          "36",
          "Habitants devenus mous et insouciants"
        ],
        [
          "41",
          "Système de croyances étrange parmi les PNJ survivants"
        ],
        [
          "42",
          "Plusieurs accros à la drogue parmi les PNJ survivants"
        ],
        [
          "43",
          "Sombre secret dont personne ne parle"
        ],
        [
          "44",
          "Nombreuses entrées à surveiller"
        ],
        [
          "45",
          "Alentours déjà fouillés de fond en comble en quête de ressources"
        ],
        [
          "46",
          "Plusieurs bébés dont il faut s’occuper et qu’il faut protéger"
        ],
        [
          "51",
          "Pas assez de vêtements, de matelas et de couvertures"
        ],
        [
          "52",
          "Pas de système correct pour évacuer les déchets humains, propice aux mauvaises odeurs et à la maladie"
        ],
        [
          "53",
          "Aucun outil pour construire ou réparer quoi que ce soit"
        ],
        [
          "54",
          "Vieux et en mauvais état"
        ],
        [
          "55",
          "Propice aux incendies"
        ],
        [
          "56",
          "Certaines zones submergées"
        ],
        [
          "61",
          "Impossible de cuisiner correctement"
        ],
        [
          "62",
          "Entrée difficile à renforcer et à garder"
        ],
        [
          "63",
          "Terre non arable, culture difficile"
        ],
        [
          "64",
          "Terrain parsemé de mines encore actives"
        ],
        [
          "65",
          "Besoin de récupérer de l’eau dans un endroit dangereux"
        ],
        [
          "66",
          "Conflits non résolus dans le groupe"
        ]
      ],
      false
    ],
    [
      "Factions",
      [
        [
          "11",
          "Conserve des rôdeurs, soit pour des raisons sentimentales, soit pour se protéger"
        ],
        [
          "12",
          "La maladie les ronge"
        ],
        [
          "13",
          "Traite les autres survivants avec brutalité"
        ],
        [
          "14",
          "Sait marcher parmi les rôdeurs et les contrôler"
        ],
        [
          "15",
          "Divisée par un conflit brutal"
        ],
        [
          "16",
          "Pleure son véritable chef"
        ],
        [
          "21",
          "Sombre secret que tout le monde prétend ignorer"
        ],
        [
          "22",
          "Un membre du groupe est victime de l’agressivité de ses camarades, qu’elle soit verbale ou physique"
        ],
        [
          "23",
          "Le monde sera à nous"
        ],
        [
          "24",
          "Fera tout pour arrêter la maladie des rôdeurs"
        ],
        [
          "25",
          "Dirigée par un chef à la raison de plus en plus vacillante"
        ],
        [
          "26",
          "Quiconque trouve la nourriture peut la manger"
        ],
        [
          "31",
          "Fêtes sauvages"
        ],
        [
          "32",
          "Traumatisée par l’attaque d’une meute ayant décimé la moitié du groupe"
        ],
        [
          "33",
          "A abandonné la morale et les lois de l’ancien monde"
        ],
        [
          "34",
          "Relations amoureuses compliquées"
        ],
        [
          "35",
          "Suicidaire"
        ],
        [
          "36",
          "La brutalité forge le respect"
        ],
        [
          "41",
          "A mal compris un élément fondamental du monde des morts"
        ],
        [
          "42",
          "Plusieurs membres fragiles doivent être protégés"
        ],
        [
          "43",
          "Se fait passer pour ce qu’elle n’est pas"
        ],
        [
          "44",
          "Faibles, effrayés et désespérés"
        ],
        [
          "45",
          "Offre un lieu de rencontre aux autres survivants"
        ],
        [
          "46",
          "Les plus faibles font office de bétail"
        ],
        [
          "51",
          "Isolée et obsédée par une expression ou un phénomène culturel"
        ],
        [
          "52",
          "Veut complètement détruire le monde pour qu’il renaisse sous la forme d’un paradis"
        ],
        [
          "53",
          "Utilise le feu comme une arme"
        ],
        [
          "54",
          "Des voleurs et des tueurs furtifs"
        ],
        [
          "55",
          "Affirme posséder les terres"
        ],
        [
          "56",
          "Bien entraînés et bien armés"
        ],
        [
          "61",
          "Mange ses prisonniers"
        ],
        [
          "62",
          "Adolescents et enfants"
        ],
        [
          "63",
          "Accros à la drogue"
        ],
        [
          "64",
          "Ses membres se sont jurés allégeance les uns aux autres et vivent selon un code d’honneur strict"
        ],
        [
          "65",
          "Comprend des experts de talent"
        ],
        [
          "66",
          "Connaît un lieu lointain où se mettre en sécurité, mais a besoin d’aide pour s’y rendre"
        ]
      ],
      false
    ]
  ],
  "animals": [
    [
      "Alligator",
      6,
      2,
      4
    ],
    [
      "Ours",
      8,
      2,
      4
    ],
    [
      "Chien",
      4,
      1,
      3
    ],
    [
      "Aigle",
      4,
      1,
      2
    ],
    [
      "Élan",
      5,
      1,
      4
    ],
    [
      "Serpent venimeux",
      5,
      1,
      2
    ],
    [
      "Tigre",
      8,
      2,
      4
    ],
    [
      "Chien de garde entraîné",
      6,
      1,
      3
    ],
    [
      "Loup",
      6,
      1,
      3
    ],
    [
      "Carcajou",
      5,
      1,
      3
    ]
  ],
  "factions": [
    [
      "Les Cœurs noirs",
      "Environ 30 survivants, groupe originel et nouveaux discriminés ; désespoir et tensions. Immeuble fortifié, Capacité 3, Défenses 3."
    ],
    [
      "Sugar Hill",
      "Environ 100 survivants, communauté fortifiée en famine, attend les secours. Capacité 2, Défenses 4."
    ],
    [
      "Les Vivants",
      "Une cinquantaine de pillards violents ; usine piégée, manque de munitions, faux appel radio. Capacité 3, Défenses 2."
    ],
    [
      "Les Réincarnés",
      "14 survivants religieux, disciples du père Morgan ; bunker militaire. Capacité 3, Défenses 3."
    ],
    [
      "L’École",
      "Communauté d’enfants et conseil d’adultes ; autonomie, tensions autour des fêtes mensuelles et recherche de partenaires commerciaux."
    ]
  ],
  "challenges": [
    [
      "Conflit interne",
      "Un survivant facilement offensé monte le groupe contre ses compagnons ; rumeurs, conflit de pouvoir, départ possible."
    ],
    [
      "Entrée cachée",
      "Le refuge possède une entrée inconnue : intrusion de rôdeurs, vol de ressources ou disparition d’un survivant."
    ],
    [
      "Faction expansionniste",
      "Une faction cherche à dominer les autres : raids, infiltration, enlèvement ou propagande."
    ],
    [
      "Dépendance à l’alcool",
      "Un personnage éprouve le manque et découvre des occasions risquées de trouver de l’alcool."
    ]
  ]
};
const plans=[
["twd-pnj","Survivants et PNJ","Actor",[]],
["twd-animaux","Animaux","Actor",[]],
["twd-personnages","Modèles de personnages","Actor",[]],
["twd-problemes","Problèmes","Item",[]],
["twd-factions","Factions","Item",[]],
["twd-defis","Défis","Actor",[]]];
const mk=(name,type,system,group,items=[])=>({name,type,img:type==="issue"||type==="faction"?"icons/svg/item-bag.svg":"icons/svg/mystery-man.svg",system,group,items});
const issue=(name,secret=false)=>({name,type:"issue",img:"icons/svg/hazard.svg",system:{description:"",notes:"",source:"Livre de règles",isSecret:secret}});
for(const [i,[names,background,expert,trained,problem,gear]] of S.npc.entries()){
 const people=names.split(";");
 for(const name of people){
  const skills={};
  for(const k of trained.split(",").filter(Boolean)) skills[k]={level:"trained"};
  for(const k of expert.split(",").filter(Boolean)) skills[k]={level:"expert"};
  const [publicIssue,secret]=problem.split(/; secret : /);
  const items=[issue(publicIssue)]; if(secret) items.push(issue(secret,true));
  plans[0][3].push(mk(name,"npc",{background,description:people.length>1?"Rencontre commune : "+names.replaceAll("; ",", ").replaceAll(";",", "):"",notes:{value:(people.length>1?"Équipement collectif, à répartir : ":"Équipement : ")+(gear||"Aucun indiqué")},skills},i<29?"Survivants de départ":"Rencontres D66",items));
 }
}
for(const [name,attack,damage,hp] of S.animals) plans[1][3].push(mk(name,"animal",{name,attack,damage,healthMax:{value:hp,max:hp,label:"HEALTH"},description:name==="Serpent venimeux"?"Dégâts : 1 + poison.":""},null));
for(const [name,details] of S.arch) plans[2][3].push(mk(name,"character",{archetype:name,description:details,notes:{value:"Modèle à compléter : répartir les attributs et compétences, choisir un talent, une Motivation et un Problème, puis tirer l'équipement."}},null));
for(const [group,rows,secret] of S.issues) for(const [code,name] of rows) plans[3][3].push(mk(code+" — "+name,"issue",{description:"",notes:"",source:"Livre de règles",isSecret:secret},group));
for(const [name,description] of S.factions) plans[4][3].push(mk(name,"faction",{description,notes:"",clock:0},null));
for(const [name,description] of S.challenges) plans[5][3].push(mk(name,"challenge",{challenges:[{description,notes:"Exemple adaptable du chapitre 7."}],rumors:[],factions:[],survivors:{npcs:[]}},null));
for(const [idx,[key,label,type,entries]] of plans.entries()){
 let pack=game.packs.get("world."+key);
 if(!pack) pack=await foundry.documents.collections.CompendiumCollection.createCompendium({name:key,label,type});
 if(pack.documentName!==type) throw new Error("Type incorrect : "+label);
 if(pack.locked) await pack.configure({locked:false});
 const folders={};
 for(const group of [...new Set(entries.map(e=>e.group).filter(Boolean))]){
   let f=pack.folders.find(f=>f.name===group&&!f.folder);
   if(!f) f=await foundry.documents.Folder.implementation.create({name:group,type,folder:null},{pack:pack.collection});
   folders[group]=f.id;
 }
 const existing=await pack.getDocuments();
 const data=[];
 for(const [i,e] of entries.entries()){
   const id="TWDBatch"+idx+String(i+1).padStart(7,"0");
   if(existing.some(d=>d.id===id && d.name!==e.name)) throw new Error("Collision : "+e.name);
   if(existing.some(d=>d.id===id || (d.name===e.name && d.folder?.id===(folders[e.group]??undefined)))) continue;
   const {group,items,...rest}=e;
   data.push({...rest,_id:id,folder:group?folders[group]:null,...(type==="Actor"?{items}:{})});
 }
 if(data.length) await CONFIG[type].documentClass.createDocuments(data,{pack:pack.collection,keepId:true});
 ui.notifications.info(label+" : "+data.length+" créé(s), "+entries.length+" attendus.");
}
ui.compendium.render(true);

