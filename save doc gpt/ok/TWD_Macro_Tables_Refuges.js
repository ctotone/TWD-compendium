// TWD — Lot 04 : Refuges (4 tables).
if(!game.user.isGM || game.system.id!=="twdu") return ui.notifications.error("Réservé au MJ sous TWDU.");
const source=[
  [
    "Problèmes de refuge (D66)",
    "p. 88",
    "1d6 * 10 + 1d6",
    [
      [
        11,
        11,
        "Source de nourriture qui finira par s’épuiser"
      ],
      [
        12,
        12,
        "Dépendance aux armes à feu et munitions"
      ],
      [
        13,
        13,
        "Froid extrême en hiver"
      ],
      [
        14,
        14,
        "Eau ou nourriture potentiellement souillées"
      ],
      [
        15,
        15,
        "Visible de loin"
      ],
      [
        16,
        16,
        "Défenses difficiles à renforcer"
      ],
      [
        21,
        21,
        "Proximité de grandes meutes de rôdeurs"
      ],
      [
        22,
        22,
        "Territoire revendiqué par un autre groupe"
      ],
      [
        23,
        23,
        "Manque de place, tensions"
      ],
      [
        24,
        24,
        "Zones intérieures non sécurisées"
      ],
      [
        25,
        25,
        "Rats omniprésents"
      ],
      [
        26,
        26,
        "Lieu connu de la population"
      ],
      [
        31,
        31,
        "Terrain de chasse de loups"
      ],
      [
        32,
        32,
        "Partagé avec un autre groupe"
      ],
      [
        33,
        33,
        "Quelque chose attire régulièrement les rôdeurs"
      ],
      [
        34,
        34,
        "Entrée dangereuse"
      ],
      [
        35,
        35,
        "Sous le joug d’un PNJ"
      ],
      [
        36,
        36,
        "Habitants mous et insouciants"
      ],
      [
        41,
        41,
        "Croyances étranges parmi les survivants"
      ],
      [
        42,
        42,
        "Plusieurs PNJ dépendants aux drogues"
      ],
      [
        43,
        43,
        "Secret sombre et tabou"
      ],
      [
        44,
        44,
        "Nombreuses entrées à surveiller"
      ],
      [
        45,
        45,
        "Alentours déjà fouillés"
      ],
      [
        46,
        46,
        "Bébés à protéger et soigner"
      ],
      [
        51,
        51,
        "Manque de vêtements, matelas et couvertures"
      ],
      [
        52,
        52,
        "Évacuation inadéquate des déchets humains, odeurs et maladies"
      ],
      [
        53,
        53,
        "Aucun outil de construction ou réparation"
      ],
      [
        54,
        54,
        "Vieux et délabré"
      ],
      [
        55,
        55,
        "Risque d’incendie"
      ],
      [
        56,
        56,
        "Zones inondées"
      ],
      [
        61,
        61,
        "Impossible de cuisiner correctement"
      ],
      [
        62,
        62,
        "Entrée difficile à fortifier et garder"
      ],
      [
        63,
        63,
        "Terre infertile"
      ],
      [
        64,
        64,
        "Mines encore actives"
      ],
      [
        65,
        65,
        "Eau à récupérer en zone dangereuse"
      ],
      [
        66,
        66,
        "Conflits internes non résolus"
      ]
    ]
  ],
  [
    "Besoins du refuge",
    "p. 111",
    "1d6",
    [
      [
        1,
        1,
        "Nourriture"
      ],
      [
        2,
        2,
        "Eau"
      ],
      [
        3,
        3,
        "Médicaments"
      ],
      [
        4,
        4,
        "Outils et équipement"
      ],
      [
        5,
        5,
        "Armes et munitions"
      ],
      [
        6,
        6,
        "Consommables : carburant, vêtements, hygiène, matériaux, pièces, cultures, bétail…"
      ]
    ]
  ],
  [
    "Expéditions des PNJ",
    "p. 93",
    "1d6",
    [
      [
        1,
        1,
        "Aucune nouvelle des PNJ."
      ],
      [
        2,
        2,
        "Quelques survivants reviennent sans rien d’utile."
      ],
      [
        3,
        3,
        "Plusieurs PNJ reviennent avec quelque chose de valeur."
      ],
      [
        4,
        4,
        "Tous reviennent épuisés, blessés et terrifiés, avec quelque chose de valeur."
      ],
      [
        5,
        5,
        "Tous reviennent avec ce qu’ils cherchaient."
      ],
      [
        6,
        6,
        "Tous reviennent avec ce qu’ils cherchaient et une trouvaille inattendue de valeur."
      ]
    ]
  ],
  [
    "Événements aléatoires du refuge (D66)",
    "p. 111–112",
    "1d6 * 10 + 1d6",
    [
      [
        11,
        11,
        "Une maladie de Virulence 7 se propage dans le refuge."
      ],
      [
        12,
        12,
        "Un membre du groupe attend un enfant."
      ],
      [
        13,
        13,
        "Un enfant ou adolescent disparaît : D6, 1–2 tué par un rôdeur ; 3–4 enlevé ; 5 fugue ; 6 disparu mais en sécurité."
      ],
      [
        14,
        14,
        "Un membre du groupe tente de mettre fin à ses jours."
      ],
      [
        15,
        15,
        "Meute en approche : Taille au plus haut de deux dés."
      ],
      [
        16,
        16,
        "Un incendie menace de ravager le refuge."
      ],
      [
        21,
        21,
        "Un rôdeur pénètre dans le refuge."
      ],
      [
        22,
        22,
        "Un membre connaît une révélation religieuse ou développe une obsession délirante."
      ],
      [
        23,
        23,
        "Une note invite les survivants à bâtir une nouvelle société en un lieu précis."
      ],
      [
        24,
        24,
        "Un homme nu, inconscient, est découvert à proximité : son ancien groupe l’a puni pour ses vols et mensonges."
      ],
      [
        25,
        25,
        "Un membre revient d’expédition avec une morsure prétendument animale ; elle pourrait être humaine."
      ],
      [
        26,
        26,
        "Séisme, tornade, blizzard ou feu de forêt menace le refuge."
      ],
      [
        31,
        31,
        "Une meute de chiens sauvages, loups ou autres prédateurs s’installe à proximité."
      ],
      [
        32,
        32,
        "Meute de rôdeurs en approche : Taille au plus bas de deux dés."
      ],
      [
        33,
        33,
        "Un hélicoptère survole le refuge, repasse, stationne puis repart."
      ],
      [
        34,
        34,
        "Pollution accidentelle de l’eau : quiconque en boit tombe malade (Toxicité 6)."
      ],
      [
        35,
        35,
        "Un membre se fracture un bras ou une jambe, exigeant des soins indisponibles ou restant coincé en pleine nature."
      ],
      [
        36,
        36,
        "Éclipse solaire : des survivants inconnus approchent sous couvert des ténèbres."
      ],
      [
        41,
        41,
        "Meute de rôdeurs en approche : Taille déterminée par un dé."
      ],
      [
        42,
        42,
        "Un membre trouve un magasin de vins et spiritueux intact."
      ],
      [
        43,
        43,
        "Un chien affamé veut être adopté ; ses anciens propriétaires le cherchent."
      ],
      [
        44,
        44,
        "Un membre développe une addiction."
      ],
      [
        45,
        45,
        "Un membre tombe éperdument amoureux de la mauvaise personne."
      ],
      [
        46,
        46,
        "Un membre commence à haïr un autre."
      ],
      [
        51,
        51,
        "Objet important disparu : D6, 1–2 PNJ survivant ; 3–4 autre faction ; 5–6 survivant solitaire caché à proximité."
      ],
      [
        52,
        52,
        "Animaux de ferme découverts ; s’ils sont ramenés, maladie de Virulence 8."
      ],
      [
        53,
        53,
        "Bombe ou mine ancienne près du refuge, susceptible d’exploser et d’attirer une meute : Taille au plus haut de deux dés."
      ],
      [
        54,
        54,
        "Une dizaine de tombes récentes ; des rôdeurs tentent de sortir de terre."
      ],
      [
        55,
        55,
        "Rôdeur portant gilet pare-balles, carabine automatique et munitions : des tireurs embusqués attendent qu’on tombe dans le piège."
      ],
      [
        56,
        56,
        "Un membre est contacté par une autre faction."
      ],
      [
        61,
        61,
        "Fusillade entre deux groupes inconnus près du refuge."
      ],
      [
        62,
        62,
        "Dans une cabine de grande roue, couvertures, nourriture, eau et dessin précis du refuge avec ses points faibles."
      ],
      [
        63,
        63,
        "Un bébé en pleurs."
      ],
      [
        64,
        64,
        "Un avion à hélices affiche une bannière : Sommerville est sûre."
      ],
      [
        65,
        65,
        "Une installation essentielle tombe secrètement en panne ; possible sabotage."
      ],
      [
        66,
        66,
        "Un PNJ aléatoire souffre d’une plaie infectée et de fièvre ; sans antibiotiques adaptés, durée de survie en jours au plus bas de deux dés."
      ]
    ]
  ]
];
const pack=game.packs.get("world.twd-tables");
if(!pack) return ui.notifications.error("Créer d'abord le compendium Tables de tirage.");
if(pack.locked) await pack.configure({locked:false});
let folder=pack.folders.find(f=>f.name==="Refuges" && !f.folder);
if(!folder) folder=await foundry.documents.Folder.implementation.create({name:"Refuges",type:"RollTable",folder:null},{pack:pack.collection});
const old=await pack.getDocuments(), create=[];
for(const [i,[name,page,formula,rows]] of source.entries()){
 const id="TWDTableRF"+String(i+1).padStart(6,"0");
 if(old.some(t=>t.id===id && t.name!==name)) throw new Error("Collision : "+name);
 if(old.some(t=>t.id===id || t.name===name)) continue;
 const results=rows.map(([lo,hi,label])=>({type:"text",name:(lo===hi?String(lo):lo+"–"+hi)+" — "+label,description:"",range:[lo,hi],weight:hi-lo+1,drawn:false}));
 create.push({_id:id,name,folder:folder.id,description:"Livre de règles, "+page+".",formula,replacement:true,displayRoll:true,results,img:"icons/svg/d20.svg"});
}
if(create.length) await CONFIG.RollTable.documentClass.createDocuments(create,{pack:pack.collection,keepId:true});
ui.compendium.render(true);pack.render(true);
ui.notifications.info("Refuges : "+create.length+" table(s) ajoutée(s).");

