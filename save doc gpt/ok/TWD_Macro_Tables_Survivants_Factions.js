// TWD — Dernier lot : Survivants et rencontres / Factions.
if(!game.user.isGM || game.system.id!=="twdu") return ui.notifications.error("Réservé au MJ.");
const source=[
  [
    "Survivants et rencontres",
    "Types de rencontres",
    "1d6",
    [
      [
        1,
        2,
        "PNJ. Utilisez la table PNJ, page suivante, pour découvrir l’identité de ces survivants, puis la table Réactions des PNJ(page 118) pour savoir comment ils réagissent."
      ],
      [
        3,
        4,
        "Meute de rôdeurs. Déterminez sa Taille en lançant un dé."
      ],
      [
        5,
        6,
        "Faction. Utilisez votre table Rencontres de factions ."
      ]
    ],
    "p. 114"
  ],
  [
    "Survivants et rencontres",
    "Réactions de PNJ",
    "1d6",
    [
      [
        1,
        1,
        "Amical ou besoin d’aide"
      ],
      [
        2,
        2,
        "Prudent mais curieux"
      ],
      [
        3,
        3,
        "Veut échanger des biens, des rumeurs ou autre chose"
      ],
      [
        4,
        4,
        "Effrayé et prêt à fuir, à se cacher ou à se défendre"
      ],
      [
        5,
        5,
        "Hostile"
      ],
      [
        6,
        6,
        "Prévoit de s’emparer du matériel des PJ, par la force ou la ruse"
      ]
    ],
    "p. 118"
  ],
  [
    "Survivants et rencontres",
    "Détails des PNJ (D66)",
    "1d6*10+1d6",
    [
      [
        11,
        11,
        "Chapeau de cow-boy"
      ],
      [
        12,
        12,
        "Voix haut perchée"
      ],
      [
        13,
        13,
        "Visage balafré"
      ],
      [
        14,
        14,
        "Tatouage de licorne"
      ],
      [
        15,
        15,
        "Rire agaçant"
      ],
      [
        16,
        16,
        "Regard perdu au loin"
      ],
      [
        21,
        21,
        "Amputée d’une partie de corps"
      ],
      [
        22,
        22,
        "Vêtue de couleurs vives"
      ],
      [
        23,
        23,
        "Tresses"
      ],
      [
        24,
        24,
        "Des piercings partout"
      ],
      [
        25,
        25,
        "Costume-cravate"
      ],
      [
        26,
        26,
        "Grosse barbe ou chevelure foisonnante"
      ],
      [
        31,
        31,
        "Extrêmement grand"
      ],
      [
        32,
        32,
        "Short de bain"
      ],
      [
        33,
        33,
        "Visage mignon et enfantin"
      ],
      [
        34,
        34,
        "Regard intense"
      ],
      [
        35,
        35,
        "Vêtu de haillons"
      ],
      [
        36,
        36,
        "Peau couverte de cloques"
      ],
      [
        41,
        41,
        "Pieds nus"
      ],
      [
        42,
        42,
        "Vêtue de draps"
      ],
      [
        43,
        43,
        "Uniforme"
      ],
      [
        44,
        44,
        "De nombreuses bagues et colliers en or"
      ],
      [
        45,
        45,
        "Lunettes de soleil"
      ],
      [
        46,
        46,
        "Vêtue de Lycra"
      ],
      [
        51,
        51,
        "Oreille, nez ou lèvres manquants"
      ],
      [
        52,
        52,
        "Cheveux de nombreuses couleurs"
      ],
      [
        53,
        53,
        "Traces de brûlures"
      ],
      [
        54,
        54,
        "T-shirt avec un smiley"
      ],
      [
        55,
        55,
        "Veste en cuir"
      ],
      [
        56,
        56,
        "Combinaison"
      ],
      [
        61,
        61,
        "Smoking canadien"
      ],
      [
        62,
        62,
        "Vêtue de fourrures"
      ],
      [
        63,
        63,
        "Habillée de noir"
      ],
      [
        64,
        64,
        "Casque, protections de poignet, coudières, genouillères"
      ],
      [
        65,
        65,
        "Code-barre tatoué sur la nuque"
      ],
      [
        66,
        66,
        "Veste arborant des ailes dans le dos"
      ]
    ],
    "p. 149"
  ],
  [
    "Survivants et rencontres",
    "Compétences des PNJ",
    "1d6",
    [
      [
        1,
        1,
        "0 formé, 0 expert"
      ],
      [
        2,
        2,
        "1 formé, 0 expert"
      ],
      [
        3,
        3,
        "2 formés, 0 expert"
      ],
      [
        4,
        4,
        "1 formé, 1 expert"
      ],
      [
        5,
        5,
        "2 formés, 1 expert"
      ],
      [
        6,
        6,
        "3 formés, 2 experts"
      ]
    ],
    "p. 150"
  ],
  [
    "Survivants et rencontres",
    "Équipement des PNJ",
    "1d6",
    [
      [
        1,
        1,
        "Rien"
      ],
      [
        2,
        2,
        "Couteau et 1 ration"
      ],
      [
        3,
        3,
        "Arme de corps à corps, D6 rations et un objet (par exemple, des jumelles, une tente ou un vélo)"
      ],
      [
        4,
        4,
        "Arme à distance, couteau, D6 rations, du matériel de survie"
      ],
      [
        5,
        5,
        "Arme à distance, arme de corps à corps, D6 rations, de l’équipement utile"
      ],
      [
        6,
        6,
        "Arme à distance, 10 rations, une voiture ou une moto, de l’équipement utile"
      ]
    ],
    "p. 150"
  ],
  [
    "Survivants et rencontres",
    "Problèmes des PNJ (D66)",
    "1d6*10+1d6",
    [
      [
        11,
        11,
        "Lâche",
        [
          "11 — Lâche"
        ],
        "PNJ"
      ],
      [
        12,
        12,
        "N’abandonne jamais",
        [
          "12 — N’abandonne jamais"
        ],
        "PNJ"
      ],
      [
        13,
        13,
        "Cherche à s’affirmer",
        [
          "13 — Cherche à s’affirmer"
        ],
        "PNJ"
      ],
      [
        14,
        14,
        "Veut prendre les rênes",
        [
          "14 — Veut prendre les rênes"
        ],
        "PNJ"
      ],
      [
        15,
        15,
        "Toujours aux aguets",
        [
          "15 — Toujours aux aguets"
        ],
        "PNJ"
      ],
      [
        16,
        16,
        "Ne s’arrête jamais de parler",
        [
          "16 — Ne s’arrête jamais de parler"
        ],
        "PNJ"
      ],
      [
        21,
        21,
        "Dépressive",
        [
          "21 — Dépressive"
        ],
        "PNJ"
      ],
      [
        22,
        22,
        "En colère",
        [
          "22 — En colère"
        ],
        "PNJ"
      ],
      [
        23,
        23,
        "Facilement insultée",
        [
          "23 — Facilement insultée"
        ],
        "PNJ"
      ],
      [
        24,
        24,
        "Alcoolique",
        [
          "24 — Alcoolique"
        ],
        "PNJ"
      ],
      [
        25,
        25,
        "Toujours affamée",
        [
          "25 — Toujours affamée"
        ],
        "PNJ"
      ],
      [
        26,
        26,
        "Petite brute",
        [
          "26 — Petite brute"
        ],
        "PNJ"
      ],
      [
        31,
        31,
        "Prend ce qu’il veut",
        [
          "31 — Prend ce qu’il veut"
        ],
        "PNJ"
      ],
      [
        32,
        32,
        "Religieux",
        [
          "32 — Religieux"
        ],
        "PNJ"
      ],
      [
        33,
        33,
        "Généreux",
        [
          "33 — Généreux"
        ],
        "PNJ"
      ],
      [
        34,
        34,
        "Insensible",
        [
          "34 — Insensible"
        ],
        "PNJ"
      ],
      [
        35,
        35,
        "Obsédé par la musique",
        [
          "35 — Obsédé par la musique"
        ],
        "PNJ"
      ],
      [
        36,
        36,
        "Sacrifierait tout pour survivre",
        [
          "36 — Sacrifierait tout pour survivre"
        ],
        "PNJ"
      ],
      [
        41,
        41,
        "Rit devant l’état du monde",
        [
          "41 — Rit devant l’état du monde"
        ],
        "PNJ"
      ],
      [
        42,
        42,
        "Tordue",
        [
          "42 — Tordue"
        ],
        "PNJ"
      ],
      [
        43,
        43,
        "Tombe facilement amoureuse",
        [
          "43 — Tombe facilement amoureuse"
        ],
        "PNJ"
      ],
      [
        44,
        44,
        "Ne fait confiance à personne",
        [
          "44 — Ne fait confiance à personne"
        ],
        "PNJ"
      ],
      [
        45,
        45,
        "Ouïe déficiente",
        [
          "45 — Ouïe déficiente"
        ],
        "PNJ"
      ],
      [
        46,
        46,
        "Passé criminel",
        [
          "46 — Passé criminel"
        ],
        "PNJ"
      ],
      [
        51,
        51,
        "Pacifiste",
        [
          "51 — Pacifiste"
        ],
        "PNJ"
      ],
      [
        52,
        52,
        "Se soucie uniquement de son enfant/ami/ frère/sœur",
        [
          "52 — Se soucie uniquement de son enfant/ami/ frère/sœur"
        ],
        "PNJ"
      ],
      [
        53,
        53,
        "Veut bâtir un nouveau monde",
        [
          "53 — Veut bâtir un nouveau monde"
        ],
        "PNJ"
      ],
      [
        54,
        54,
        "S’attend au pire de la part de tout le monde",
        [
          "54 — S’attend au pire de la part de tout le monde"
        ],
        "PNJ"
      ],
      [
        55,
        55,
        "Prend facilement peur",
        [
          "55 — Prend facilement peur"
        ],
        "PNJ"
      ],
      [
        56,
        56,
        "Solitaire",
        [
          "56 — Solitaire"
        ],
        "PNJ"
      ],
      [
        61,
        61,
        "Veut faire ce qui est juste",
        [
          "61 — Veut faire ce qui est juste"
        ],
        "PNJ"
      ],
      [
        62,
        62,
        "Aime jaser",
        [
          "62 — Aime jaser"
        ],
        "PNJ"
      ],
      [
        63,
        63,
        "Maladie en phase terminale",
        [
          "63 — Maladie en phase terminale"
        ],
        "PNJ"
      ],
      [
        64,
        64,
        "Frimeuse",
        [
          "64 — Frimeuse"
        ],
        "PNJ"
      ],
      [
        65,
        65,
        "Ne suit pas les règles",
        [
          "65 — Ne suit pas les règles"
        ],
        "PNJ"
      ],
      [
        66,
        66,
        "Remet le chef en cause",
        [
          "66 — Remet le chef en cause"
        ],
        "PNJ"
      ]
    ],
    "p. 149"
  ],
  [
    "Survivants et rencontres",
    "Problèmes secrets des PNJ (D66)",
    "1d6*10+1d6",
    [
      [
        11,
        11,
        "Suicidaire",
        [
          "11 — Suicidaire"
        ],
        "PNJ secrets"
      ],
      [
        12,
        12,
        "Meurtrier",
        [
          "12 — Meurtrier"
        ],
        "PNJ secrets"
      ],
      [
        13,
        13,
        "Junkie",
        [
          "13 — Junkie"
        ],
        "PNJ secrets"
      ],
      [
        14,
        14,
        "Garde son frère/sa sœur/sa famille/son ami enfermé quelque part",
        [
          "14 — Garde son frère/sa sœur/sa famille/son ami enfermé quelque part"
        ],
        "PNJ secrets"
      ],
      [
        15,
        15,
        "Vénère les morts",
        [
          "15 — Vénère les morts"
        ],
        "PNJ secrets"
      ],
      [
        16,
        16,
        "Veut tuer quelqu’un",
        [
          "16 — Veut tuer quelqu’un"
        ],
        "PNJ secrets"
      ],
      [
        21,
        21,
        "Follement amoureuse de quelqu’un qui ne partage pas ses sentiments",
        [
          "21 — Follement amoureuse de quelqu’un qui ne partage pas ses sentiments"
        ],
        "PNJ secrets"
      ],
      [
        22,
        22,
        "Psychopathe",
        [
          "22 — Psychopathe"
        ],
        "PNJ secrets"
      ],
      [
        23,
        23,
        "Veut voir le monde brûler",
        [
          "23 — Veut voir le monde brûler"
        ],
        "PNJ secrets"
      ],
      [
        24,
        24,
        "Se punit",
        [
          "24 — Se punit"
        ],
        "PNJ secrets"
      ],
      [
        25,
        25,
        "Entend des voix autoritaires",
        [
          "25 — Entend des voix autoritaires"
        ],
        "PNJ secrets"
      ],
      [
        26,
        26,
        "Traumatisée",
        [
          "26 — Traumatisée"
        ],
        "PNJ secrets"
      ],
      [
        31,
        31,
        "Adore se battre",
        [
          "31 — Adore se battre"
        ],
        "PNJ secrets"
      ],
      [
        32,
        32,
        "Traître",
        [
          "32 — Traître"
        ],
        "PNJ secrets"
      ],
      [
        33,
        33,
        "Mythomane",
        [
          "33 — Mythomane"
        ],
        "PNJ secrets"
      ],
      [
        34,
        34,
        "Plan secret",
        [
          "34 — Plan secret"
        ],
        "PNJ secrets"
      ],
      [
        35,
        35,
        "Veut quelqu’un/quelque chose du groupe",
        [
          "35 — Veut quelqu’un/quelque chose du groupe"
        ],
        "PNJ secrets"
      ],
      [
        36,
        36,
        "Ment sur un sujet",
        [
          "36 — Ment sur un sujet"
        ],
        "PNJ secrets"
      ],
      [
        41,
        41,
        "Prétend être talentueuse",
        [
          "41 — Prétend être talentueuse"
        ],
        "PNJ secrets"
      ],
      [
        42,
        42,
        "Ment sur les atrocités qu’elle a commises",
        [
          "42 — Ment sur les atrocités qu’elle a commises"
        ],
        "PNJ secrets"
      ],
      [
        43,
        43,
        "Propage des rumeurs pour asseoir son influence",
        [
          "43 — Propage des rumeurs pour asseoir son influence"
        ],
        "PNJ secrets"
      ],
      [
        44,
        44,
        "Œuvre pour une autre faction",
        [
          "44 — Œuvre pour une autre faction"
        ],
        "PNJ secrets"
      ],
      [
        45,
        45,
        "Pyromane",
        [
          "45 — Pyromane"
        ],
        "PNJ secrets"
      ],
      [
        46,
        46,
        "Assassine ses opposants",
        [
          "46 — Assassine ses opposants"
        ],
        "PNJ secrets"
      ],
      [
        51,
        51,
        "A oublié sa véritable identité",
        [
          "51 — A oublié sa véritable identité"
        ],
        "PNJ secrets"
      ],
      [
        52,
        52,
        "Ment sur ce qu’il sait",
        [
          "52 — Ment sur ce qu’il sait"
        ],
        "PNJ secrets"
      ],
      [
        53,
        53,
        "Garde un proche changé en rôdeur en guise d’animal de compagnie",
        [
          "53 — Garde un proche changé en rôdeur en guise d’animal de compagnie"
        ],
        "PNJ secrets"
      ],
      [
        54,
        54,
        "A entraîné ses enfants à tuer, voler et mentir",
        [
          "54 — A entraîné ses enfants à tuer, voler et mentir"
        ],
        "PNJ secrets"
      ],
      [
        55,
        55,
        "Cannibale",
        [
          "55 — Cannibale"
        ],
        "PNJ secrets"
      ],
      [
        56,
        56,
        "Croit que les morts sont un châtiment divin",
        [
          "56 — Croit que les morts sont un châtiment divin"
        ],
        "PNJ secrets"
      ],
      [
        61,
        61,
        "Voleuse",
        [
          "61 — Voleuse"
        ],
        "PNJ secrets"
      ],
      [
        62,
        62,
        "Aime tourmenter ses adversaires",
        [
          "62 — Aime tourmenter ses adversaires"
        ],
        "PNJ secrets"
      ],
      [
        63,
        63,
        "Connaît des tunnels secrets remplis de ressources",
        [
          "63 — Connaît des tunnels secrets remplis de ressources"
        ],
        "PNJ secrets"
      ],
      [
        64,
        64,
        "A été mordue",
        [
          "64 — A été mordue"
        ],
        "PNJ secrets"
      ],
      [
        65,
        65,
        "Souffre d’une maladie contagieuse",
        [
          "65 — Souffre d’une maladie contagieuse"
        ],
        "PNJ secrets"
      ],
      [
        66,
        66,
        "Drogue les gens pour prendre leur équipement ou les emprisonner",
        [
          "66 — Drogue les gens pour prendre leur équipement ou les emprisonner"
        ],
        "PNJ secrets"
      ]
    ],
    "p. 150"
  ],
  [
    "Survivants et rencontres",
    "PNJ rencontrés (D66)",
    "1d6*10+1d6",
    [
      [
        11,
        11,
        "Jason Brooks",
        [
          "Jason Brooks"
        ],
        "Rencontres D66"
      ],
      [
        12,
        12,
        "Rita Harvey, Danny Harvey, Rosalynn Harvey",
        [
          "Rita Harvey",
          "Danny Harvey",
          "Rosalynn Harvey"
        ],
        "Rencontres D66"
      ],
      [
        13,
        13,
        "Santiago Perez",
        [
          "Santiago Perez"
        ],
        "Rencontres D66"
      ],
      [
        14,
        14,
        "Paula Rodriguez",
        [
          "Paula Rodriguez"
        ],
        "Rencontres D66"
      ],
      [
        15,
        15,
        "Lenny Smith, Ross Brown",
        [
          "Lenny Smith",
          "Ross Brown"
        ],
        "Rencontres D66"
      ],
      [
        16,
        16,
        "Joey Chard",
        [
          "Joey Chard"
        ],
        "Rencontres D66"
      ],
      [
        21,
        21,
        "Peter Sloan, Patricia Anderson",
        [
          "Peter Sloan",
          "Patricia Anderson"
        ],
        "Rencontres D66"
      ],
      [
        22,
        22,
        "Zoe Valdez",
        [
          "Zoe Valdez"
        ],
        "Rencontres D66"
      ],
      [
        23,
        23,
        "Harry Lee",
        [
          "Harry Lee"
        ],
        "Rencontres D66"
      ],
      [
        24,
        24,
        "Angelina Banich",
        [
          "Angelina Banich"
        ],
        "Rencontres D66"
      ],
      [
        25,
        25,
        "Viviane Moore, James Moore",
        [
          "Viviane Moore",
          "James Moore"
        ],
        "Rencontres D66"
      ],
      [
        26,
        26,
        "Lucas Resick",
        [
          "Lucas Resick"
        ],
        "Rencontres D66"
      ],
      [
        31,
        31,
        "Kai Patel",
        [
          "Kai Patel"
        ],
        "Rencontres D66"
      ],
      [
        32,
        32,
        "Roger Hammond, Kit Wilson",
        [
          "Roger Hammond",
          "Kit Wilson"
        ],
        "Rencontres D66"
      ],
      [
        33,
        33,
        "Melissa Jackson",
        [
          "Melissa Jackson"
        ],
        "Rencontres D66"
      ],
      [
        34,
        34,
        "Ellen Kay",
        [
          "Ellen Kay"
        ],
        "Rencontres D66"
      ],
      [
        35,
        35,
        "Ming-Na Ho",
        [
          "Ming-Na Ho"
        ],
        "Rencontres D66"
      ],
      [
        36,
        36,
        "Kayd Pierson, Scott Pierson",
        [
          "Kayd Pierson",
          "Scott Pierson"
        ],
        "Rencontres D66"
      ],
      [
        41,
        41,
        "Madeline Rivera",
        [
          "Madeline Rivera"
        ],
        "Rencontres D66"
      ],
      [
        42,
        42,
        "Stu Harrison",
        [
          "Stu Harrison"
        ],
        "Rencontres D66"
      ],
      [
        43,
        43,
        "Ezra Faheem",
        [
          "Ezra Faheem"
        ],
        "Rencontres D66"
      ],
      [
        44,
        44,
        "Elliot Harper",
        [
          "Elliot Harper"
        ],
        "Rencontres D66"
      ],
      [
        45,
        45,
        "Wayne Vo",
        [
          "Wayne Vo"
        ],
        "Rencontres D66"
      ],
      [
        46,
        46,
        "Anne Jackson",
        [
          "Anne Jackson"
        ],
        "Rencontres D66"
      ],
      [
        51,
        51,
        "Zane Sparks",
        [
          "Zane Sparks"
        ],
        "Rencontres D66"
      ],
      [
        52,
        52,
        "Jessica Fryers",
        [
          "Jessica Fryers"
        ],
        "Rencontres D66"
      ],
      [
        53,
        53,
        "Luke McGowan",
        [
          "Luke McGowan"
        ],
        "Rencontres D66"
      ],
      [
        54,
        54,
        "Mira Bello",
        [
          "Mira Bello"
        ],
        "Rencontres D66"
      ],
      [
        55,
        55,
        "Selena Cabello, Eva Cabello",
        [
          "Selena Cabello",
          "Eva Cabello"
        ],
        "Rencontres D66"
      ],
      [
        56,
        56,
        "Jacky Hearts",
        [
          "Jacky Hearts"
        ],
        "Rencontres D66"
      ],
      [
        61,
        61,
        "Esmerelda Rains",
        [
          "Esmerelda Rains"
        ],
        "Rencontres D66"
      ],
      [
        62,
        62,
        "Oscar Lahm",
        [
          "Oscar Lahm"
        ],
        "Rencontres D66"
      ],
      [
        63,
        63,
        "Sheila Barboza",
        [
          "Sheila Barboza"
        ],
        "Rencontres D66"
      ],
      [
        64,
        64,
        "Le Maire",
        [
          "Le Maire"
        ],
        "Rencontres D66"
      ],
      [
        65,
        65,
        "Adam Stark",
        [
          "Adam Stark"
        ],
        "Rencontres D66"
      ],
      [
        66,
        66,
        "Dax Heinz",
        [
          "Dax Heinz"
        ],
        "Rencontres D66"
      ]
    ],
    "p. 115–117"
  ],
  [
    "Survivants et rencontres",
    "Groupes de survivants de départ",
    "1d6",
    [
      [
        1,
        1,
        "Anthony Brooks, Melissa Anderson, Robert Young, Bobby Miller, Abigaïl Miller",
        [
          "Anthony Brooks",
          "Melissa Anderson",
          "Robert Young",
          "Bobby Miller",
          "Abigaïl Miller"
        ],
        "Survivants de départ"
      ],
      [
        2,
        2,
        "George Lee, Kayla Clark, Doris Young, Elijah Flores, Amber King",
        [
          "George Lee",
          "Kayla Clark",
          "Doris Young",
          "Elijah Flores",
          "Amber King"
        ],
        "Survivants de départ"
      ],
      [
        3,
        3,
        "Betty « Enclume » Hall, Daniel Perez, Nicole Perez, Samuel Carter, Denise Carter",
        [
          "Betty « Enclume » Hall",
          "Daniel Perez",
          "Nicole Perez",
          "Samuel Carter",
          "Denise Carter"
        ],
        "Survivants de départ"
      ],
      [
        4,
        4,
        "Raymond Green, Emma Wilson, Ryan Smith, Sharon Smith, Anna Jones",
        [
          "Raymond Green",
          "Emma Wilson",
          "Ryan Smith",
          "Sharon Smith",
          "Anna Jones"
        ],
        "Survivants de départ"
      ],
      [
        5,
        5,
        "Nicolas White, Amy Hall, Ronald Green, Ki Wilson, Demián Vergara",
        [
          "Nicolas White",
          "Amy Hall",
          "Ronald Green",
          "Ki Wilson",
          "Demián Vergara"
        ],
        "Survivants de départ"
      ],
      [
        6,
        6,
        "Gael Barrazza, Angela Flores, Jacob Flores, Jason Lee, Barbara Ferrara",
        [
          "Gael Barrazza",
          "Angela Flores",
          "Jacob Flores",
          "Jason Lee",
          "Barbara Ferrara"
        ],
        "Survivants de départ"
      ]
    ],
    "p. 30–31"
  ],
  [
    "Factions",
    "Atouts de faction",
    "1d6",
    [
      [
        1,
        1,
        "Des voitures et de l’essence"
      ],
      [
        2,
        2,
        "Des armes et des munitions"
      ],
      [
        3,
        3,
        "De la nourriture"
      ],
      [
        4,
        4,
        "De l’équipement médical"
      ],
      [
        5,
        5,
        "De l’équipement divers comme un émetteur radio, des lunettes de vision nocturne, un hélicoptère ou un char d’assaut"
      ],
      [
        6,
        6,
        "Une technologie datant du monde avant l’épidémie, par exemple un générateur, de l’eau chaude, un système de défense perfectionné et fonctionnel, un appareil radar ou des communications en état de marche pour contacter d’autres groupes"
      ]
    ],
    "p. 100"
  ],
  [
    "Factions",
    "Besoins de faction",
    "1d6",
    [
      [
        1,
        1,
        "D’autres survivants, qu’ils rejoignent le groupe, finissent dans son assiette ou servent de défouloir ou de main-d’œuvre forcée."
      ],
      [
        2,
        2,
        "Contrôler son territoire."
      ],
      [
        3,
        3,
        "La protection. Le groupe peut avoir besoin d’un meilleur refuge, de défendre son refuge contre des intrus, de mettre la main sur plus d’armes ou de tuer un adversaire qu’il redoute."
      ],
      [
        4,
        4,
        "L’espoir. La faction est sur le point de s’entre-déchirer par manque d’espoir et sous le coup des troubles internes. Ses membres doivent trouver quelque chose qui leur fait croire à nouveau en des jours meilleurs."
      ],
      [
        5,
        5,
        "Des sources de nourriture ou des routes commerciales. Soit les membres de la faction sont affamés, soit elle dispose de nombreuses ressources et veut s’agrandir encore."
      ],
      [
        6,
        6,
        "De l’équipement. Qu’il s’agisse de voitures, d’essence, d’armes et de munitions ou de tout autre chose que le groupe puisse voler ou trouver pour défendre son refuge."
      ]
    ],
    "p. 100"
  ],
  [
    "Factions",
    "Taille de faction",
    "1d6",
    [
      [
        1,
        1,
        "1–5"
      ],
      [
        2,
        2,
        "6–10"
      ],
      [
        3,
        3,
        "11–15"
      ],
      [
        4,
        4,
        "16–20"
      ],
      [
        5,
        5,
        "21–50"
      ],
      [
        6,
        6,
        "51+"
      ]
    ],
    "p. 100"
  ],
  [
    "Factions",
    "Types de faction",
    "1d6",
    [
      [
        1,
        1,
        "Des meurtriers chaotiques. Seuls les forts survivent."
      ],
      [
        2,
        2,
        "Une société bien structurée et fonctionnelle. On vit selon des règles et des routines préétablies. Rien n’est laissé au hasard."
      ],
      [
        3,
        3,
        "Ce groupe existait avant l’épidémie. Il peut s’agir d’une famille, d’agents de police ou de scientifiques. De bien des façons, ils vivent comme si le monde n’avait jamais changé."
      ],
      [
        4,
        4,
        "Une secte suivant son gourou. Il peut s’agir d’un groupe religieux, ou simplement de personnes dévouées à une idéologie unique et curieuse."
      ],
      [
        5,
        5,
        "Des parias contraints de se regrouper, car personne ne veut d’eux, que ce soit dans la société précédant l’épidémie ou dans le monde d’après. Ils peuvent être échappés d’un asile, prisonniers, sans-abri, ou tout simplement détestables."
      ],
      [
        6,
        6,
        "Des personnes qui tentent de construire un monde meilleur. Il peut s’agir de scientifiques déterminés à trouver un remède au virus des rôdeurs, ou d’un groupe qui veut s’assurer qu’autant de bébés que possible puissent naître et grandir sous sa protection."
      ]
    ],
    "p. 100"
  ],
  [
    "Factions",
    "Chefs de faction",
    "1d6",
    [
      [
        1,
        1,
        "Un tyran contrôle tout."
      ],
      [
        2,
        2,
        "Un petit groupe de personnes prend toutes les décisions."
      ],
      [
        3,
        3,
        "Le groupe se divise entre gouvernants et gouvernés. Les premiers décident ensemble, et les seconds font ce qu’on leur demande. Peut-être que les dirigeants sont les membres du groupe d’origine, et les serviteurs les additions tardives, à moins que les hommes règnent sur les femmes, ou les jeunes sur les vieux. La division peut tout aussi bien s’opérer entre ceux qui ont fait leurs preuves au combat et ceux que l’on considère comme faibles."
      ],
      [
        4,
        4,
        "Tout le monde a son mot à dire. Peut-être vote-t-on pour les décisions importantes, ou peut-être se bat-on pour l’emporter."
      ],
      [
        5,
        5,
        "Anarchie totale. Personne ne répond à personne."
      ],
      [
        6,
        6,
        "On interprète une doctrine ou un code de conduite pour décider de ce qui est juste ou non. Peut-être que le groupe a établi ces règles lui-même, ou qu’il suit les lois précédant l’épidémie, des croyances religieuses ou les pensées et idées d’un devin dément."
      ]
    ],
    "p. 100"
  ],
  [
    "Factions",
    "Problèmes de faction (D66)",
    "1d6*10+1d6",
    [
      [
        11,
        11,
        "Conserve des rôdeurs, soit pour des raisons sentimentales, soit pour se protéger",
        [
          "11 — Conserve des rôdeurs, soit pour des raisons sentimentales, soit pour se protéger"
        ],
        "Factions"
      ],
      [
        12,
        12,
        "La maladie les ronge",
        [
          "12 — La maladie les ronge"
        ],
        "Factions"
      ],
      [
        13,
        13,
        "Traite les autres survivants avec brutalité",
        [
          "13 — Traite les autres survivants avec brutalité"
        ],
        "Factions"
      ],
      [
        14,
        14,
        "Sait marcher parmi les rôdeurs et les contrôler",
        [
          "14 — Sait marcher parmi les rôdeurs et les contrôler"
        ],
        "Factions"
      ],
      [
        15,
        15,
        "Divisée par un conflit brutal",
        [
          "15 — Divisée par un conflit brutal"
        ],
        "Factions"
      ],
      [
        16,
        16,
        "Pleure son véritable chef",
        [
          "16 — Pleure son véritable chef"
        ],
        "Factions"
      ],
      [
        21,
        21,
        "Sombre secret que tout le monde prétend ignorer",
        [
          "21 — Sombre secret que tout le monde prétend ignorer"
        ],
        "Factions"
      ],
      [
        22,
        22,
        "Un membre du groupe est victime de l’agressivité de ses camarades, qu’elle soit verbale ou physique",
        [
          "22 — Un membre du groupe est victime de l’agressivité de ses camarades, qu’elle soit verbale ou physique"
        ],
        "Factions"
      ],
      [
        23,
        23,
        "Le monde sera à nous",
        [
          "23 — Le monde sera à nous"
        ],
        "Factions"
      ],
      [
        24,
        24,
        "Fera tout pour arrêter la maladie des rôdeurs",
        [
          "24 — Fera tout pour arrêter la maladie des rôdeurs"
        ],
        "Factions"
      ],
      [
        25,
        25,
        "Dirigée par un chef à la raison de plus en plus vacillante",
        [
          "25 — Dirigée par un chef à la raison de plus en plus vacillante"
        ],
        "Factions"
      ],
      [
        26,
        26,
        "Quiconque trouve la nourriture peut la manger",
        [
          "26 — Quiconque trouve la nourriture peut la manger"
        ],
        "Factions"
      ],
      [
        31,
        31,
        "Fêtes sauvages",
        [
          "31 — Fêtes sauvages"
        ],
        "Factions"
      ],
      [
        32,
        32,
        "Traumatisée par l’attaque d’une meute ayant décimé la moitié du groupe",
        [
          "32 — Traumatisée par l’attaque d’une meute ayant décimé la moitié du groupe"
        ],
        "Factions"
      ],
      [
        33,
        33,
        "A abandonné la morale et les lois de l’ancien monde",
        [
          "33 — A abandonné la morale et les lois de l’ancien monde"
        ],
        "Factions"
      ],
      [
        34,
        34,
        "Relations amoureuses compliquées",
        [
          "34 — Relations amoureuses compliquées"
        ],
        "Factions"
      ],
      [
        35,
        35,
        "Suicidaire",
        [
          "35 — Suicidaire"
        ],
        "Factions"
      ],
      [
        36,
        36,
        "La brutalité forge le respect",
        [
          "36 — La brutalité forge le respect"
        ],
        "Factions"
      ],
      [
        41,
        41,
        "A mal compris un élément fondamental du monde des morts",
        [
          "41 — A mal compris un élément fondamental du monde des morts"
        ],
        "Factions"
      ],
      [
        42,
        42,
        "Plusieurs membres fragiles doivent être protégés",
        [
          "42 — Plusieurs membres fragiles doivent être protégés"
        ],
        "Factions"
      ],
      [
        43,
        43,
        "Se fait passer pour ce qu’elle n’est pas",
        [
          "43 — Se fait passer pour ce qu’elle n’est pas"
        ],
        "Factions"
      ],
      [
        44,
        44,
        "Faibles, effrayés et désespérés",
        [
          "44 — Faibles, effrayés et désespérés"
        ],
        "Factions"
      ],
      [
        45,
        45,
        "Offre un lieu de rencontre aux autres survivants",
        [
          "45 — Offre un lieu de rencontre aux autres survivants"
        ],
        "Factions"
      ],
      [
        46,
        46,
        "Les plus faibles font office de bétail",
        [
          "46 — Les plus faibles font office de bétail"
        ],
        "Factions"
      ],
      [
        51,
        51,
        "Isolée et obsédée par une expression ou un phénomène culturel",
        [
          "51 — Isolée et obsédée par une expression ou un phénomène culturel"
        ],
        "Factions"
      ],
      [
        52,
        52,
        "Veut complètement détruire le monde pour qu’il renaisse sous la forme d’un paradis",
        [
          "52 — Veut complètement détruire le monde pour qu’il renaisse sous la forme d’un paradis"
        ],
        "Factions"
      ],
      [
        53,
        53,
        "Utilise le feu comme une arme",
        [
          "53 — Utilise le feu comme une arme"
        ],
        "Factions"
      ],
      [
        54,
        54,
        "Des voleurs et des tueurs furtifs",
        [
          "54 — Des voleurs et des tueurs furtifs"
        ],
        "Factions"
      ],
      [
        55,
        55,
        "Affirme posséder les terres",
        [
          "55 — Affirme posséder les terres"
        ],
        "Factions"
      ],
      [
        56,
        56,
        "Bien entraînés et bien armés",
        [
          "56 — Bien entraînés et bien armés"
        ],
        "Factions"
      ],
      [
        61,
        61,
        "Mange ses prisonniers",
        [
          "61 — Mange ses prisonniers"
        ],
        "Factions"
      ],
      [
        62,
        62,
        "Adolescents et enfants",
        [
          "62 — Adolescents et enfants"
        ],
        "Factions"
      ],
      [
        63,
        63,
        "Accros à la drogue",
        [
          "63 — Accros à la drogue"
        ],
        "Factions"
      ],
      [
        64,
        64,
        "Ses membres se sont jurés allégeance les uns aux autres et vivent selon un code d’honneur strict",
        [
          "64 — Ses membres se sont jurés allégeance les uns aux autres et vivent selon un code d’honneur strict"
        ],
        "Factions"
      ],
      [
        65,
        65,
        "Comprend des experts de talent",
        [
          "65 — Comprend des experts de talent"
        ],
        "Factions"
      ],
      [
        66,
        66,
        "Connaît un lieu lointain où se mettre en sécurité, mais a besoin d’aide pour s’y rendre",
        [
          "66 — Connaît un lieu lointain où se mettre en sécurité, mais a besoin d’aide pour s’y rendre"
        ],
        "Factions"
      ]
    ],
    "p. 100–101"
  ],
  [
    "Factions",
    "Refuges de faction",
    "1d6",
    [
      [
        1,
        1,
        "Un bunker bien défendu"
      ],
      [
        2,
        2,
        "Un simple abri/bus/bateau échoué, au bord de la route"
      ],
      [
        3,
        3,
        "Une maison barricadée dans une zone infestée de rôdeurs"
      ],
      [
        4,
        4,
        "Une ferme isolée ou une cabane à l’écart de tout autre bâtiment"
      ],
      [
        5,
        5,
        "De grandes ruines, ou un système de cavernes"
      ],
      [
        6,
        6,
        "Une structure ou un village construit ou sécurisé par la faction"
      ]
    ],
    "p. 101"
  ],
  [
    "Factions",
    "Capacité du refuge de faction",
    "1d6",
    [
      [
        1,
        1,
        "Capacité −1 (famine)"
      ],
      [
        2,
        5,
        "Capacité inchangée"
      ],
      [
        6,
        6,
        "Capacité +1"
      ]
    ],
    "p. 101"
  ],
  [
    "Factions",
    "Défenses du refuge de faction",
    "1d6",
    [
      [
        1,
        1,
        "Défenses 1"
      ],
      [
        2,
        2,
        "Défenses 2"
      ],
      [
        3,
        4,
        "Défenses 3"
      ],
      [
        5,
        5,
        "Défenses 4"
      ],
      [
        6,
        6,
        "Défenses 5"
      ]
    ],
    "p. 101"
  ],
  [
    "Factions",
    "Changements des factions",
    "1d6",
    [
      [
        1,
        1,
        "Perte dramatique"
      ],
      [
        2,
        2,
        "Revers mineur"
      ],
      [
        3,
        3,
        "Aucun"
      ],
      [
        4,
        4,
        "Aucun"
      ],
      [
        5,
        5,
        "Gain mineur"
      ],
      [
        6,
        6,
        "Gain significatif"
      ]
    ],
    "p. 108"
  ]
];
const pack=game.packs.get("world.twd-tables");
if(!pack) throw new Error("Compendium absent.");
if(pack.locked) await pack.configure({locked:false});
const folders={};
for(const name of [...new Set(source.map(t=>t[0]))]){
 let f=pack.folders.find(f=>f.name===name&&!f.folder);
 if(!f) f=await foundry.documents.Folder.implementation.create({name,type:"RollTable",folder:null},{pack:pack.collection});
 folders[name]=f.id;
}
const pnj=game.packs.get("world.twd-pnj"), issues=game.packs.get("world.twd-problemes");
const actors=pnj?await pnj.getDocuments():[], objects=issues?await issues.getDocuments():[];
const old=await pack.getDocuments(), create=[],missing=[];
for(const [i,[group,name,formula,rows,page]] of source.entries()){
 const id="TWDTableSF"+String(i+1).padStart(6,"0");
 if(old.some(t=>t.id===id&&t.name!==name)) throw new Error("Collision : "+name);
 if(old.some(t=>t.id===id||t.name===name)) continue;
 const results=rows.map(([lo,hi,label,links,category])=>{
  const pool=["Rencontres D66","Survivants de départ"].includes(category)?actors:objects;
  const docs=(links??[]).map(n=>{const d=pool.find(x=>x.name===n&&x.folder?.name===category);if(!d)missing.push(n);return d;}).filter(Boolean);
  return {type:"text",name:(lo===hi?lo:lo+"–"+hi)+" — "+label,description:docs.map(d=>"@UUID["+d.uuid+"]{"+d.name+"}").join(" · "),img:docs[0]?.img??"icons/svg/d20.svg",range:[lo,hi],weight:hi-lo+1,drawn:false};
 });
 create.push({_id:id,name,folder:folders[group],description:"Livre de règles, "+page+".",formula,replacement:true,displayRoll:true,results,img:"icons/svg/d20.svg"});
}
if(create.length) await CONFIG.RollTable.documentClass.createDocuments(create,{pack:pack.collection,keepId:true});
if(missing.length) console.warn("Références non trouvées :",missing);
ui.compendium.render(true);pack.render(true);
ui.notifications.info(create.length+" tables ajoutées ; "+missing.length+" références non trouvées.");

