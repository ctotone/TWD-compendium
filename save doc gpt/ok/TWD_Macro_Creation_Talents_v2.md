# TWD — Création du compendium Talents

Macro de type Script pour MJ, Foundry 14 / TWDU 5.0.0. Crée 59 talents et 13 dossiers. Les effets et prérequis sont reformulés à partir du chapitre 4 du livre de règles (p. 55–59). Tracker n'est pas créé séparément : aucune règle distincte n'a été trouvée. Les bonus numériques conditionnels sont sélectionnables manuellement dans les dialogues de jet lorsque le système le permet ; il appartient au MJ de vérifier leur applicabilité. Les autres effets restent descriptifs. Les icônes sont provisoires.

```javascript
const PACK_ID = "world.twd-talents";
const groups = [
  [
    "Criminel",
    [
      [
        "Posture menaçante",
        "Utilisez Force à la place de Manipulation pour menacer quelqu’un.",
        "Avoir ruiné la vie de quelqu’un."
      ],
      [
        "Marchandeur",
        "+2 en Manipulation lors d’une négociation commerciale.",
        "Avoir obtenu un bénéfice exceptionnel lors d’une négociation.",
        "skill",
        "manipulation",
        2
      ],
      [
        "Coups bas",
        "+1 dégât lors d’un combat à mains nues.",
        "Avoir tué quelqu’un à mains nues.",
        "damage",
        "none",
        1
      ]
    ]
  ],
  [
    "Fermier",
    [
      [
        "Pisteur",
        "+2 en Survie pour suivre une piste ou dissimuler ses traces.",
        "Avoir suivi la piste de quelqu’un ou de quelque chose.",
        "skill",
        "survival",
        2
      ],
      [
        "Dur à cuire",
        "+2 en Endurance en cas de famine ou de travail pénible.",
        "Avoir dépassé ses propres limites.",
        "skill",
        "endure",
        2
      ],
      [
        "La terre nourrit",
        "+2 en Technique pour un projet augmentant la Capacité du refuge.",
        "Avoir travaillé la terre.",
        "skill",
        "tech",
        2
      ]
    ]
  ],
  [
    "Flic",
    [
      [
        "Mains fermes",
        "Une fois par séance, effectuez un test de compétence sans lancer les dés de stress.",
        "Avoir gardé son calme sous une pression extrême."
      ],
      [
        "Attentif",
        "Après avoir passé du temps avec un groupe, utilisez Reconnaissance pour comprendre ses dynamiques, ses opportunités, ses risques et ses Problèmes, manifestes ou secrets.",
        "Avoir pressenti un danger."
      ],
      [
        "Sens moral",
        "Réduisez le stress de 1 lorsque vous vous exposez au danger pour agir justement.",
        "Avoir fait ce qui devait être fait."
      ]
    ]
  ],
  [
    "Gamin",
    [
      [
        "Combat au couteau",
        "+1 dégât lorsque vous combattez au couteau.",
        "Avoir poignardé quelqu’un.",
        "damage",
        "none",
        1
      ],
      [
        "Têtu",
        "Le bonus de Motivation passe de +2 à +3.",
        "Avoir refusé d’abandonner."
      ],
      [
        "Un enfant de ce monde",
        "Ne subissez pas de stress en voyant quelqu’un se faire mordre.",
        "Avoir vu un être cher se faire mordre."
      ]
    ]
  ],
  [
    "Laissé pour compte",
    [
      [
        "Fondu de vitesse",
        "+2 en Mobilité pour conduire un véhicule.",
        "Avoir gagné une course.",
        "skill",
        "mobility",
        2
      ],
      [
        "Timide",
        "Le groupe entier remplace votre Attache PNJ. La mort de l’un de ses membres ne nécessite pas de surmonter votre peur tant qu’un autre reste vivant.",
        "Avoir appartenu à un groupe qui ne vous prêtait aucune attention."
      ],
      [
        "Chasseur-cueilleur",
        "+2 en Discrétion lorsque vous êtes seul.",
        "Avoir rapporté de quoi nourrir vos compagnons et les maintenir en vie.",
        "skill",
        "stealth",
        2
      ]
    ]
  ],
  [
    "Médecin",
    [
      [
        "Médecine d’urgence",
        "+2 en Médecine pour stabiliser une blessure critique nécessitant du matériel médical basique.",
        "Avoir travaillé aux urgences.",
        "skill",
        "medicine",
        2
      ],
      [
        "Hiérarchie patient/docteur",
        "En Manipulation contre une personne blessée, ajoutez un bonus égal aux points de Santé qu’elle a perdus.",
        "Avoir profité d’un patient."
      ],
      [
        "Blasé",
        "Ne subissez pas de stress en voyant quelqu’un se faire blesser, tourmenter ou Briser.",
        "Avoir tenté de sauver un ami blessé."
      ]
    ]
  ],
  [
    "Parent au foyer",
    [
      [
        "Visage innocent",
        "+2 en Manipulation lorsque vous jouez l’innocent devant un inconnu.",
        "Avoir convaincu quelqu’un de votre faiblesse.",
        "skill",
        "manipulation",
        2
      ],
      [
        "Dos au mur",
        "+1 dégât à toutes vos attaques lorsque le combat tourne à votre désavantage et que les ennemis semblent l’emporter.",
        "S’être rebellé.",
        "damage",
        "none",
        1
      ],
      [
        "Plutôt mort que brisé",
        "Une fois par séance, après un test de compétence, perdez 1 point de Santé pour ajouter une réussite. Expliquez comment la situation vous a blessé.",
        "S’être sacrifié pour une cause supérieure."
      ]
    ]
  ],
  [
    "Paria",
    [
      [
        "Plus d’un tour dans son sac",
        "Utilisez Discrétion plutôt que Manipulation lorsque vous mentez.",
        "Avoir trompé quelqu’un qui cherchait à vous dominer."
      ],
      [
        "Récupérateur",
        "Lors d’une fouille avec Survie, chaque réussite excédentaire procure 2 rations supplémentaires au lieu de 1.",
        "Avoir survécu sans ressources."
      ],
      [
        "Loup solitaire",
        "Vous pouvez vous choisir vous-même comme l’une de vos deux Attaches.",
        "Avoir été trahi par une personne de confiance."
      ]
    ]
  ],
  [
    "Politicien",
    [
      [
        "Recruteur",
        "Utilisez Commandement à la place de Manipulation pour défendre votre cause.",
        "Avoir rallié quelqu’un à votre camp."
      ],
      [
        "Baratineur",
        "Réduisez le stress de 1 lorsque vous réussissez à Manipuler une personne.",
        "Avoir écrasé un adversaire lors d’un débat."
      ],
      [
        "Le bon mot au bon moment",
        "Une réussite en Commandement produit automatiquement une réussite excédentaire supplémentaire.",
        "Avoir captivé entièrement votre auditoire."
      ]
    ]
  ],
  [
    "Prêcheur",
    [
      [
        "Berger",
        "Vous pouvez tenir lieu d’Attache pour toute personne cherchant à diminuer son stress, même sans être son Attache habituelle.",
        "Avoir pris soin de votre communauté."
      ],
      [
        "Protégé par une puissance supérieure",
        "Relancez une fois un dé d’aléa lancé pour déterminer si vous êtes touché ou mordu.",
        "Avoir été sauvé contre toute attente."
      ],
      [
        "Prêcheur",
        "+2 en Commandement pour influencer un groupe de personnes.",
        "Avoir convaincu des personnes de vous suivre.",
        "skill",
        "leadership",
        2
      ]
    ]
  ],
  [
    "Scientifique",
    [
      [
        "Intuitif",
        "Une fois par séance, demandez au MJ des informations utiles sur le fonctionnement et les relations entre des éléments du monde, ou des suggestions pour agir.",
        "Avoir surmonté une Épreuve apparemment impossible."
      ],
      [
        "Technoblabla",
        "Utilisez Technique au lieu de Manipulation pour discuter de sujets complexes.",
        "Avoir utilisé la science pour obtenir ce que vous souhaitiez."
      ],
      [
        "Bricolo",
        "Avec du temps et quelques outils, réparez la plupart des objets même sans les pièces appropriées ; +2 en Technique pour une réparation effectuée dans le cadre d’un projet.",
        "Avoir appris à réparer et à construire.",
        "skill",
        "tech",
        2
      ]
    ]
  ],
  [
    "Soldat",
    [
      [
        "Désenchanté",
        "Ne subissez pas de stress en voyant des actes de violence brutaux ou en les commettant.",
        "Avoir assisté à de grandes souffrances."
      ],
      [
        "Les yeux sur la cible",
        "Réduisez le stress de 1 lorsqu’une menace ou un ennemi est vaincu ou surmonté.",
        "Avoir fait ce qui était nécessaire."
      ],
      [
        "Tir de suppression",
        "Une attaque à distance peut viser jusqu’à trois ennemis. Chacun subit 1 dégât de moins, et les réussites excédentaires ne peuvent pas augmenter les dégâts.",
        "Avoir suivi une formation militaire."
      ]
    ]
  ],
  [
    "Talents génériques",
    [
      [
        "Briseur de crânes",
        "+2 en Combat rapproché contre des rôdeurs.",
        "Avoir affronté un groupe de rôdeurs et survécu.",
        "skill",
        "closeCombat",
        2
      ],
      [
        "Chirurgien",
        "+2 en Médecine pour stabiliser une blessure critique nécessitant du matériel médical avancé.",
        "Avoir sauvé un patient lors d’une opération.",
        "skill",
        "medicine",
        2
      ],
      [
        "Chuchoteur",
        "En vous déguisant en rôdeur, vous pouvez gérer une meute sans test de compétence.",
        "Avoir traversé plusieurs fois les morts en portant de la peau et du sang."
      ],
      [
        "Compagnon animal",
        "Une fois par séance, votre animal fournit +1 à un test auquel il peut manifestement contribuer.",
        "Avoir gagné la confiance d’un animal."
      ],
      [
        "Confiant en l’avenir",
        "Une fois par séance, réduisez votre stress de 1 au moment de votre choix.",
        "Avoir vécu un événement ayant ravivé votre espoir."
      ],
      [
        "Empathique",
        "Utilisez Reconnaissance pour comprendre les émotions, intentions ou Problèmes d’autrui.",
        "Avoir sauvé quelqu’un en découvrant les véritables intentions d’une personne."
      ],
      [
        "En parfaite santé",
        "Le temps de guérison des blessures critiques est divisé par deux.",
        "Avoir connu une période où les provisions ne manquaient pas."
      ],
      [
        "Expert en arts martiaux",
        "+2 en Combat rapproché à mains nues.",
        "Avoir été entraîné par quelqu’un.",
        "skill",
        "closeCombat",
        2
      ],
      [
        "Herboriste",
        "Vous savez récolter des plantes pour fabriquer du matériel médical basique.",
        "Avoir appris les bases de l’herboristerie."
      ],
      [
        "Impossible à briser",
        "Une fois par séance, si le troisième point de dégâts vous rend Brisé, cessez immédiatement de l’être et récupérez 1 point de Santé, comme après des premiers soins. La blessure critique reste applicable.",
        "Avoir résisté à quelqu’un qui tentait de vous briser."
      ],
      [
        "Impossible à mordre",
        "Après le lancer sur la table des attaques de rôdeurs, choisissez lequel des deux dés représente les dizaines et lequel représente les unités.",
        "Avoir survécu à une attaque des morts."
      ],
      [
        "Mule",
        "Votre capacité de transport augmente d’une case.",
        "Avoir développé votre musculature."
      ],
      [
        "Neuf vies",
        "Après le lancer déterminant une blessure critique, choisissez le dé des dizaines et celui des unités.",
        "Avoir survécu à une situation qui aurait dû être mortelle."
      ],
      [
        "Obsessionnel",
        "Réduisez votre stress de 1 lorsque l’interprétation d’un Problème vous attire des ennuis ou en cause à votre groupe.",
        "Avoir exaspéré quelqu’un."
      ],
      [
        "Œil de l’ouragan",
        "Ne subissez pas de stress lorsque les rôdeurs vous remarquent et que la Menace atteint 3.",
        "Avoir conservé votre calme dans un danger extrême."
      ],
      [
        "Pet-sitter",
        "Vous vous déplacez avec deux rôdeurs enchaînés. Nommez-les. +2 en Discrétion lorsque vous contournez les morts en leur compagnie.",
        "Avoir enchaîné deux rôdeurs et les avoir emmenés avec vous.",
        "skill",
        "stealth",
        2
      ],
      [
        "Psychopathe",
        "Ne faites jamais de test pour surmonter votre peur. Vous avez le Problème de Dévasté Psychopathe.",
        "Avoir commencé à apprécier la douleur d’autrui, ou l’avoir toujours appréciée."
      ],
      [
        "Regard d’aigle",
        "+2 en Reconnaissance pour repérer les dangers dans un nouveau secteur.",
        "Votre acuité visuelle vous a sauvé la vie.",
        "skill",
        "scout",
        2
      ],
      [
        "Regard intense",
        "+2 en Manipulation lorsque vous flirtez.",
        "Avoir vécu une histoire d’amour intense.",
        "skill",
        "manipulation",
        2
      ],
      [
        "Sang-froid",
        "Une attaque isolée de rôdeur ou de quelques rôdeurs ne vous inflige aucun stress.",
        "Avoir survécu à l’attaque d’un rôdeur."
      ],
      [
        "Spécialiste",
        "+2 à une compétence déterminée lorsque vous utilisez un objet précis. Choisissez l’objet et la compétence.",
        "Avoir sauvé la situation avec votre objet fétiche."
      ],
      [
        "Sprinter",
        "+2 en Mobilité pour rattraper ou distancer quelqu’un à pied.",
        "Avoir couru très vite dans un moment décisif.",
        "skill",
        "mobility",
        2
      ],
      [
        "Tireur d’élite",
        "+2 en Combat à distance pour le premier tir d’un combat.",
        "Avoir tué en un seul tir.",
        "skill",
        "rangedCombat",
        2
      ]
    ]
  ]
];
if (!game.user.isGM || game.system.id !== "twdu" || game.release.generation !== 14) {
  return ui.notifications.error("Réservé au MJ sous Foundry 14 / TWDU.");
}
let pack = game.packs.get(PACK_ID);
if (!pack) {
  pack = await foundry.documents.collections.CompendiumCollection.createCompendium({
    name: "twd-talents", label: "Talents", type: "Item"
  });
}
if (pack.documentName !== "Item") throw new Error("Type de compendium incorrect.");
if (pack.locked) await pack.configure({locked: false});
const folders = {};
for (const [name] of groups) {
  let folder = pack.folders.find(f => f.name === name && !f.folder);
  if (!folder) {
    folder = await foundry.documents.Folder.implementation.create(
      {name, type:"Item", folder:null}, {pack:pack.collection}
    );
  }
  folders[name] = folder.id;
}
const existing = await pack.getDocuments();
const create = [];
let n = 0;
for (const [archetype, talents] of groups) {
  for (const [name, description, prerequisite, kind, skill="none", bonus=0] of talents) {
    const id = "TWDTalent" + String(++n).padStart(7,"0");
    const byId = existing.find(i => i.id === id);
    if (byId && (byId.name !== name || byId.type !== "talent")) {
      throw new Error("Collision d'identifiant : " + name);
    }
    if (byId || existing.some(i => i.name === name && i.folder?.id === folders[archetype])) continue;
    create.push({
      _id:id, name, type:"talent", folder:folders[archetype], img:"icons/svg/item-bag.svg",
      system:{
        description, prerequisite, notes:"",
        archetype:archetype === "Talents génériques" ? "" : archetype,
        hasBonus:Boolean(kind),
        bonusType:kind ? "twdu." + kind : "twdu.none",
        skill, bonus
      }
    });
  }
}
if (n !== 59) throw new Error("Nombre de talents inattendu : " + n);
if (create.length) await foundry.documents.Item.implementation.createDocuments(
  create, {pack:pack.collection, keepId:true}
);
ui.compendium.render(true);
pack.render(true);
ui.notifications.info("Talents : " + create.length + " créé(s), " + (n-create.length) + " déjà présent(s).");
```

