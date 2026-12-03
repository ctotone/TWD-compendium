// TWD — Lot 02 : Rôdeurs (six tables).
if(!game.user.isGM || game.system.id!=="twdu") return ui.notifications.error("Réservé au MJ sous TWDU.");
const source=[
  [
    "Attaque de rôdeur (D66)",
    "attaque-rodeur",
    "1d6 * 10 + 1d6",
    [
      [
        11,
        11,
        "Poursuite : vous échappez aux morts ; 1 stress."
      ],
      [
        12,
        12,
        "Rôdeur tenu à distance ; vomissements ; 1 stress."
      ],
      [
        13,
        13,
        "Coincé, vous survivez : racontez comment ; 1 stress."
      ],
      [
        14,
        14,
        "Rôdeur tué, mais arme ou objet important perdu ou cassé."
      ],
      [
        15,
        15,
        "Rôdeur maîtrisé et tué ; 1 stress."
      ],
      [
        16,
        16,
        "Tiré par les cheveux, vous le tuez ; 1 dégât."
      ],
      [
        21,
        21,
        "Coup de tête et chute, puis rôdeur tué ; 1 dégât."
      ],
      [
        22,
        22,
        "Chute en tuant le rôdeur, choc à la tête ; 1 dégât."
      ],
      [
        23,
        23,
        "Entaille accidentelle : 1 dégât, puis 1 autre si le test de Médecine pour stopper le saignement échoue."
      ],
      [
        24,
        24,
        "Test de Mobilité pour s’éloigner : échec, chute et 1 dégât."
      ],
      [
        25,
        25,
        "Test de Force pour se dégager des cadavres : échec, inconscient D6 minutes."
      ],
      [
        26,
        26,
        "Test de Mobilité lors de la fuite : échec, choc à la tête et 2 dégâts."
      ],
      [
        31,
        31,
        "Test de Combat rapproché contre les coups de tête : échec, 2 dégâts."
      ],
      [
        32,
        32,
        "Rôdeur tué à coups de coude ; bras blessé, 2 dégâts."
      ],
      [
        33,
        33,
        "Vous le tuez en vous blessant : subissez les dégâts de votre arme."
      ],
      [
        34,
        34,
        "Lutte au sol : 1 dégât et 1 stress."
      ],
      [
        35,
        35,
        "Oreille arrachée : 2 dégâts."
      ],
      [
        36,
        36,
        "Tiré entre deux rôdeurs : 2 dégâts ; test d’Endurance ou inconscience D6 minutes."
      ],
      [
        41,
        41,
        "Blessures par objet rouillé : 2 dégâts."
      ],
      [
        42,
        42,
        "Chute et traumatisme : 2 dégâts."
      ],
      [
        43,
        43,
        "Tête heurtant le sol : 3 dégâts."
      ],
      [
        44,
        44,
        "Bras cassé : 3 dégâts."
      ],
      [
        45,
        45,
        "Morsure grave au genou : 3 dégâts ; selon les règles du jeu, amputation de la jambe gauche sous D6 × 10 minutes ou mort."
      ],
      [
        46,
        46,
        "Morsure aux oreilles : 2 dégâts ; selon les règles du jeu, ablation des oreilles sous D6 heures ou mort."
      ],
      [
        51,
        51,
        "Égratignure infectée : 2 dégâts ; selon les règles du jeu, élimination de la chair infectée sous D6 heures ou mort."
      ],
      [
        52,
        52,
        "Morsure à l’orteil : 2 dégâts ; selon les règles du jeu, amputation du pied sous D6 heures ou mort."
      ],
      [
        53,
        53,
        "Doigt mordu : 2 dégâts ; selon les règles du jeu, amputation de la main sous D6 heures ou mort."
      ],
      [
        54,
        54,
        "Morsure au ventre : fièvre, mort dans D6 jours."
      ],
      [
        55,
        55,
        "Morsure à la gorge : mort."
      ],
      [
        56,
        56,
        "Morsures au dos : mort dans D6 heures."
      ],
      [
        61,
        61,
        "Tir accidentel à la tête : mort."
      ],
      [
        62,
        62,
        "Mordu et submergé, perte de sang fatale."
      ],
      [
        63,
        63,
        "Un autre rôdeur mord par-derrière : mort."
      ],
      [
        64,
        64,
        "Encerclé, vous êtes dévoré : mort."
      ],
      [
        65,
        65,
        "Morsure au visage et perte de sang fatale."
      ],
      [
        66,
        66,
        "Submergé par les rôdeurs : mort."
      ]
    ],
    "p. 81"
  ],
  [
    "Direction de la meute",
    "direction-meute",
    "1d6",
    [
      [
        1,
        1,
        "Nord"
      ],
      [
        2,
        2,
        "Est"
      ],
      [
        3,
        3,
        "Sud"
      ],
      [
        4,
        4,
        "Ouest"
      ],
      [
        5,
        6,
        "Reste sur place"
      ]
    ],
    "chapitre 7"
  ],
  [
    "Approche des rôdeurs",
    "approche-rodeurs",
    "1d6",
    [
      [
        1,
        1,
        "Secondes"
      ],
      [
        2,
        2,
        "Minutes"
      ],
      [
        3,
        3,
        "Une heure"
      ],
      [
        4,
        4,
        "Heures"
      ],
      [
        5,
        5,
        "Jours"
      ],
      [
        6,
        6,
        "Trop éloignés pour arriver sur place"
      ]
    ],
    "chapitre 7"
  ],
  [
    "Niveau de menace aléatoire",
    "niveau-menace",
    "1d6",
    [
      [
        1,
        2,
        "Menace 0"
      ],
      [
        3,
        4,
        "Menace 1"
      ],
      [
        5,
        6,
        "Menace 2"
      ]
    ],
    "chapitre 7"
  ],
  [
    "Passés des rôdeurs (D66)",
    "passes-rodeurs",
    "1d6 * 10 + 1d6",
    [
      [
        11,
        11,
        "Prof hippie"
      ],
      [
        12,
        12,
        "Enfant avec son jouet"
      ],
      [
        13,
        13,
        "Punk"
      ],
      [
        14,
        14,
        "Vendeur de voitures"
      ],
      [
        15,
        15,
        "Instituteur de maternelle"
      ],
      [
        16,
        16,
        "Patient d’hôpital psychiatrique"
      ],
      [
        21,
        21,
        "Passionné d’informatique"
      ],
      [
        22,
        22,
        "Amateur d’OVNI"
      ],
      [
        23,
        23,
        "Grand-parent"
      ],
      [
        24,
        24,
        "Politicien"
      ],
      [
        25,
        25,
        "Policier"
      ],
      [
        26,
        26,
        "Membre de secte"
      ],
      [
        31,
        31,
        "Chasseur"
      ],
      [
        32,
        32,
        "Charpentier"
      ],
      [
        33,
        33,
        "Nounou"
      ],
      [
        34,
        34,
        "Ado goth"
      ],
      [
        35,
        35,
        "Fan de sport"
      ],
      [
        36,
        36,
        "Amateur de vin snob"
      ],
      [
        41,
        41,
        "Sans-abri"
      ],
      [
        42,
        42,
        "Vieux rockeur"
      ],
      [
        43,
        43,
        "Drogué"
      ],
      [
        44,
        44,
        "Concierge"
      ],
      [
        45,
        45,
        "Serveur"
      ],
      [
        46,
        46,
        "Prêtre"
      ],
      [
        51,
        51,
        "Livreur de pizza"
      ],
      [
        52,
        52,
        "Éboueur"
      ],
      [
        53,
        53,
        "Célébrité"
      ],
      [
        54,
        54,
        "Facteur"
      ],
      [
        55,
        55,
        "Journaliste"
      ],
      [
        56,
        56,
        "Soldat"
      ],
      [
        61,
        61,
        "Enfant avec une tiare"
      ],
      [
        62,
        62,
        "Gangster"
      ],
      [
        63,
        63,
        "Adolescent avec appareil dentaire"
      ],
      [
        64,
        64,
        "Prophète de l’Apocalypse"
      ],
      [
        65,
        65,
        "Vieille personne excentrique"
      ],
      [
        66,
        66,
        "Camionneur"
      ]
    ],
    "p. 142"
  ],
  [
    "Blessures des rôdeurs (D66)",
    "blessures-rodeurs",
    "1d6 * 10 + 1d6",
    [
      [
        11,
        11,
        "Bras arraché"
      ],
      [
        12,
        12,
        "Ventre déchiré"
      ],
      [
        13,
        13,
        "Œil dévoré par des oiseaux"
      ],
      [
        14,
        14,
        "Pied presque détaché"
      ],
      [
        15,
        15,
        "Crâne ouvert"
      ],
      [
        16,
        16,
        "Abdomen en partie dévoré"
      ],
      [
        21,
        21,
        "Gorge déchirée"
      ],
      [
        22,
        22,
        "Blessures par balle au haut du corps"
      ],
      [
        23,
        23,
        "Menottes à une main, visage lacéré"
      ],
      [
        24,
        24,
        "Blessures de lance aux jambes"
      ],
      [
        25,
        25,
        "Blessure de fusil à la poitrine"
      ],
      [
        26,
        26,
        "Nuque brisée"
      ],
      [
        31,
        31,
        "Nez et lèvres arrachés"
      ],
      [
        32,
        32,
        "Corps en putréfaction avancée"
      ],
      [
        33,
        33,
        "Corps desséché, squelette apparent"
      ],
      [
        34,
        34,
        "Plaies ouvertes"
      ],
      [
        35,
        35,
        "Corps boursouflé"
      ],
      [
        36,
        36,
        "Sans bras"
      ],
      [
        41,
        41,
        "Sans mâchoire inférieure"
      ],
      [
        42,
        42,
        "Corps presque déchiqueté"
      ],
      [
        43,
        43,
        "Flèche en travers de la gorge"
      ],
      [
        44,
        44,
        "Brûlé par électricité"
      ],
      [
        45,
        45,
        "Nombreuses blessures de couteau"
      ],
      [
        46,
        46,
        "Bandages pourris"
      ],
      [
        51,
        51,
        "Visage rongé"
      ],
      [
        52,
        52,
        "Main manquante"
      ],
      [
        53,
        53,
        "Sans cheveux ni dents, peau et os"
      ],
      [
        54,
        54,
        "Peau ébouillantée"
      ],
      [
        55,
        55,
        "Moisi, couvert d’asticots"
      ],
      [
        56,
        56,
        "À moitié brûlé"
      ],
      [
        61,
        61,
        "Lance brisée plantée dans le corps"
      ],
      [
        62,
        62,
        "Corps écrasé"
      ],
      [
        63,
        63,
        "Fraîchement noyé"
      ],
      [
        64,
        64,
        "Face normale, dos et nuque déchirés"
      ],
      [
        65,
        65,
        "Mains liées, blessure par balle au torse"
      ],
      [
        66,
        66,
        "Mort dans son lit, perfusion attachée au bras"
      ]
    ],
    "p. 143"
  ]
];
const pack=game.packs.get("world.twd-tables");
if(!pack) return ui.notifications.error("Créer d'abord le compendium Tables de tirage.");
if(pack.locked) await pack.configure({locked:false});
let folder=pack.folders.find(f=>f.name==="Rôdeurs" && !f.folder);
if(!folder) folder=await foundry.documents.Folder.implementation.create({name:"Rôdeurs",type:"RollTable",folder:null},{pack:pack.collection});
const old=await pack.getDocuments(), create=[];
for(const [i,[name,key,formula,rows,page]] of source.entries()){
 const id="TWDTableRO"+String(i+1).padStart(6,"0");
 if(old.some(t=>t.id===id && t.name!==name)) throw new Error("Collision : "+name);
 if(old.some(t=>t.id===id || t.name===name)) continue;
 const results=rows.map(([lo,hi,label])=>({type:"text",name:(lo===hi?String(lo):lo+"–"+hi)+" — "+label,description:"",range:[lo,hi],weight:hi-lo+1,drawn:false}));
 create.push({_id:id,name,folder:folder.id,description:"Livre de règles, "+page+".",formula,replacement:true,displayRoll:true,results,img:"icons/svg/d20.svg"});
}
if(create.length) await CONFIG.RollTable.documentClass.createDocuments(create,{pack:pack.collection,keepId:true});
ui.compendium.render(true);pack.render(true);
ui.notifications.info("Rôdeurs : "+create.length+" table(s) ajoutée(s).");

