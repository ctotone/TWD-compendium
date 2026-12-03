// TWD — Fouilles D666 : 216 entrées et association des icônes existantes.
if(!game.user.isGM || game.system.id!=="twdu") return ui.notifications.error("Réservé au MJ.");
const source=[
  [
    111,
    "Brosse à dents à peine utilisée.",
    "brosse-dents"
  ],
  [
    112,
    "Album photos. Un ancien président figure sur l’un des clichés.",
    null
  ],
  [
    113,
    "Autographe de célébrité.",
    null
  ],
  [
    114,
    "Journal intime en espagnol, d’une certaine Leticia qui rêve vraiment de panocha.",
    "journal-intime"
  ],
  [
    115,
    "Petit soldat.",
    null
  ],
  [
    116,
    "Plusieurs livres sur le soulèvement de Varsovie en 1944.",
    null
  ],
  [
    121,
    "Paquet de bougies.",
    "bougies"
  ],
  [
    122,
    "CD, le best of d’une vedette à succès unique.",
    null
  ],
  [
    123,
    "Un rapport d’Amnesty sur le harcèlement d’une minorité ethnique, imprimé sur des feuilles volantes.",
    null
  ],
  [
    124,
    "Sac rempli d’or et de bijoux.",
    null
  ],
  [
    125,
    "Chapeau fantaisiste.",
    null
  ],
  [
    126,
    "Réplique d’OVNI faite main.",
    null
  ],
  [
    131,
    "Très joli crucifix.",
    "croix-fer"
  ],
  [
    132,
    "Montre en état de marche.",
    "montre"
  ],
  [
    133,
    "Plusieurs hijabs de diverses couleurs.",
    null
  ],
  [
    134,
    "Dix plants de pommes de terre, nécessitant un arrosage.",
    "plants-pommes-terre"
  ],
  [
    135,
    "Sceau de diverses piles.",
    "piles"
  ],
  [
    136,
    "Accordéon.",
    null
  ],
  [
    141,
    "Perroquet du nom de James (qui voudrait vraiment un biscuit).",
    null
  ],
  [
    142,
    "Caisse de feux d’artifice.",
    "feux-artifice"
  ],
  [
    143,
    "Appareil photo.",
    "appareil-photo"
  ],
  [
    144,
    "Jumelles.",
    "jumelles"
  ],
  [
    145,
    "Chiot effrayé.",
    null
  ],
  [
    146,
    "Couverts gravés de l’œil des Illuminati.",
    "couverts"
  ],
  [
    151,
    "De grandes bottes.",
    "bottes"
  ],
  [
    152,
    "Harmonica.",
    null
  ],
  [
    153,
    "Sac de couchage.",
    "sac-couchage"
  ],
  [
    154,
    "Brûleur à alcool.",
    "rechaud"
  ],
  [
    155,
    "Ensemble d’une vingtaine d’épices différentes.",
    "epices"
  ],
  [
    156,
    "Serviettes propres.",
    "serviettes"
  ],
  [
    161,
    "Chemises et pantalons.",
    "vetements-ordinaires"
  ],
  [
    162,
    "Chaussettes propres et sèches.",
    "chaussettes"
  ],
  [
    163,
    "Parapluie.",
    "parapluie"
  ],
  [
    164,
    "Vêtements chauds.",
    "vetements-chauds"
  ],
  [
    165,
    "Pelle.",
    "pelle"
  ],
  [
    166,
    "Lampe-torche.",
    "lampe-torche"
  ],
  [
    211,
    "Conserves, haricots blancs à la tomate (1 ration).",
    "ration-nourriture"
  ],
  [
    212,
    "Bonbons et soda à l’orange (1 ration).",
    "ration-nourriture"
  ],
  [
    213,
    "Hamster grillé (1 ration).",
    "ration-nourriture"
  ],
  [
    214,
    "Conserves, tomates douces et poivrons verts (1 ration).",
    "ration-nourriture"
  ],
  [
    215,
    "Conserves, ragoût de poulet (1 ration).",
    "ration-nourriture"
  ],
  [
    216,
    "Conserves, poivrons dans de l’huile (1 ration).",
    "ration-nourriture"
  ],
  [
    221,
    "Conserves, spaghettis et boulettes de viande (1 ration).",
    "ration-nourriture"
  ],
  [
    222,
    "Ouvre-boîte.",
    "ouvre-boite"
  ],
  [
    223,
    "Conserves, porc et haricots (1 ration).",
    "ration-nourriture"
  ],
  [
    224,
    "Conserves, bœuf et haricots (1 ration).",
    "ration-nourriture"
  ],
  [
    225,
    "Conserves, thon à l’eau (1 ration).",
    "ration-nourriture"
  ],
  [
    226,
    "Conserves, thon à l’huile (1 ration).",
    "ration-nourriture"
  ],
  [
    231,
    "Conserves, raviolis (1 ration).",
    "ration-nourriture"
  ],
  [
    232,
    "Pierre à aiguiser.",
    "pierre-aiguiser"
  ],
  [
    233,
    "Bouteille de ketchup (1 ration).",
    "ration-nourriture"
  ],
  [
    234,
    "Conserves, soupe de poulet (1 ration).",
    "ration-nourriture"
  ],
  [
    235,
    "Conserves, soupe à la tomate (1 ration).",
    "ration-nourriture"
  ],
  [
    236,
    "Conserves, nouilles au poulet (1 ration).",
    "ration-nourriture"
  ],
  [
    241,
    "Cornichons (1 ration).",
    "ration-nourriture"
  ],
  [
    242,
    "Tomates vertes grillées (1 ration).",
    "ration-nourriture"
  ],
  [
    243,
    "Haricots cuisinés (1 ration).",
    "ration-nourriture"
  ],
  [
    244,
    "Œufs au vinaigre (1 ration).",
    "ration-nourriture"
  ],
  [
    245,
    "Piments jalapeños marinés (1 ration).",
    "ration-nourriture"
  ],
  [
    246,
    "Petit sac de noix (1 ration).",
    "ration-nourriture"
  ],
  [
    251,
    "Bouteille d’eau et deux biscottes (1 ration).",
    "ration-nourriture"
  ],
  [
    252,
    "Viande séchée (1 ration).",
    "ration-nourriture"
  ],
  [
    253,
    "Sac de pop-corn aromatisé, crème aigre et oignon (1 ration).",
    "ration-nourriture"
  ],
  [
    254,
    "Conserves, haricots rouges (1 ration).",
    "ration-nourriture"
  ],
  [
    255,
    "Sac de raisins et bouteille de cola (1 ration).",
    "ration-nourriture"
  ],
  [
    256,
    "Bocal avec de la nourriture pour bébé, risotto de dinde aux légumes (1 ration).",
    "ration-nourriture"
  ],
  [
    261,
    "Nourriture pour chien, poulet et orge (1 ration).",
    "ration-nourriture"
  ],
  [
    262,
    "Nourriture pour chat, saumon en gelée (1 ration).",
    "ration-nourriture"
  ],
  [
    263,
    "Sandwiches moisis, beurre de cacahuète et confiture de framboises (1 ration).",
    "ration-nourriture"
  ],
  [
    264,
    "Bouteille de porridge (1 ration).",
    "ration-nourriture"
  ],
  [
    265,
    "Poudre alimentaire, pommes de terre écrasées (1 ration).",
    "ration-nourriture"
  ],
  [
    266,
    "Bananes séchées et noix (1 ration).",
    "ration-nourriture"
  ],
  [
    311,
    "Cachette de bonbons (1 ration).",
    "ration-nourriture"
  ],
  [
    312,
    "Brochette de chaton (1 ration).",
    "ration-nourriture"
  ],
  [
    313,
    "Sac de riz et cruches d’eau (10 rations).",
    "ration-nourriture"
  ],
  [
    314,
    "Fausse moustache.",
    null
  ],
  [
    315,
    "Porridge pour bébé (1 ration).",
    "ration-nourriture"
  ],
  [
    316,
    "Poisson rouge dans son bocal (1 ration).",
    "ration-nourriture"
  ],
  [
    321,
    "Boîte de vingt sachets de chips, sel de mer et vinaigre (4 rations).",
    "ration-nourriture"
  ],
  [
    322,
    "Viande séchée, rat (1 ration).",
    "ration-nourriture"
  ],
  [
    323,
    "Sac d’oiseaux morts (1 ration).",
    "ration-nourriture"
  ],
  [
    324,
    "Riz et noix (2 rations).",
    "ration-nourriture"
  ],
  [
    325,
    "Tomates, concombres et paprika (1 ration).",
    "ration-nourriture"
  ],
  [
    326,
    "Vers vivants dans un sac de terre (1 ration).",
    "ration-nourriture"
  ],
  [
    331,
    "Serpent fumé (2 rations).",
    "ration-nourriture"
  ],
  [
    332,
    "Fusil d’assaut.",
    "fusil-assaut"
  ],
  [
    333,
    "Grande boîte de céréales (1 ration).",
    "ration-nourriture"
  ],
  [
    334,
    "Fruits séchés et six canettes de cidre (2 rations).",
    "ration-nourriture"
  ],
  [
    335,
    "Bouteille de whisky et soupe de taco lyophilisée (2 rations).",
    "ration-nourriture"
  ],
  [
    336,
    "Bœuf lyophilisé et pâtes à la marinara (2 rations).",
    "ration-nourriture"
  ],
  [
    341,
    "Hamburgers lyophilisés et bouteilles de cola (2 rations).",
    "ration-nourriture"
  ],
  [
    342,
    "Fromage (1 ration).",
    "ration-nourriture"
  ],
  [
    343,
    "Riz au curry (2 rations).",
    "ration-nourriture"
  ],
  [
    344,
    "Pommes de terre et eau (3 rations).",
    "ration-nourriture"
  ],
  [
    345,
    "Pâtes et café froid (1 ration).",
    "ration-nourriture"
  ],
  [
    346,
    "Diverses racines comestibles (2 rations).",
    "ration-nourriture"
  ],
  [
    351,
    "Dix fusées de feu d’artifice.",
    "feux-artifice"
  ],
  [
    352,
    "Riz et cookies (2 rations).",
    "ration-nourriture"
  ],
  [
    353,
    "Pâtes et eau gazeuse (1 ration).",
    "ration-nourriture"
  ],
  [
    354,
    "Carotte, tête de bouc et bouteilles de bière (2 rations).",
    "ration-nourriture"
  ],
  [
    355,
    "Œuf et jambon (1 ration).",
    "ration-nourriture"
  ],
  [
    356,
    "Revolver.",
    "pistolet-revolver"
  ],
  [
    361,
    "Sac de riz et eau (3 rations).",
    "ration-nourriture"
  ],
  [
    362,
    "Biscuits et sauce (1 ration).",
    "ration-nourriture"
  ],
  [
    363,
    "Macaronis au fromage dans une boîte en plastique, drôle d’odeur (1 ration).",
    "ration-nourriture"
  ],
  [
    364,
    "Feuilles de chou et bacon grillé (1 ration).",
    "ration-nourriture"
  ],
  [
    365,
    "Pudding de maïs (1 ration).",
    "ration-nourriture"
  ],
  [
    366,
    "Barres protéinées et bouteille de vin (1 ration).",
    "ration-nourriture"
  ],
  [
    411,
    "Sac de sport plein de pommes de terre et de carottes (3 rations).",
    "ration-nourriture"
  ],
  [
    412,
    "Boîte à outils.",
    "boite-outils"
  ],
  [
    413,
    "Lance.",
    "lance"
  ],
  [
    414,
    "Viande séchée, porc (2 rations).",
    "ration-nourriture"
  ],
  [
    415,
    "Viande fumée, élan (10 rations).",
    "ration-nourriture"
  ],
  [
    416,
    "Viande fumée, castor (3 rations).",
    "ration-nourriture"
  ],
  [
    421,
    "Viande salée, porc (2 rations).",
    "ration-nourriture"
  ],
  [
    422,
    "Viande salée, vache (3 rations).",
    "ration-nourriture"
  ],
  [
    423,
    "Viande et légumes lyophilisés et bouteille de rhum (2 rations).",
    "ration-nourriture"
  ],
  [
    424,
    "Lait en poudre (1 ration).",
    "ration-nourriture"
  ],
  [
    425,
    "Œufs en poudre (1 ration).",
    "ration-nourriture"
  ],
  [
    426,
    "Grand pot de miel (1 ration).",
    "ration-nourriture"
  ],
  [
    431,
    "Sauce au citron vert (1 ration).",
    "ration-nourriture"
  ],
  [
    432,
    "Paquet de couscous et jambon fumé (2 rations).",
    "ration-nourriture"
  ],
  [
    433,
    "Couteau.",
    "couteau"
  ],
  [
    434,
    "Sacs en plastique remplis de pain rassis (2 rations).",
    "ration-nourriture"
  ],
  [
    435,
    "Paquets de nouilles instantanées et bouteilles d’eau (2 rations).",
    "ration-nourriture"
  ],
  [
    436,
    "Père Noël en chocolat et thermos de vin chaud refroidi (1 ration).",
    "ration-nourriture"
  ],
  [
    441,
    "Thé glacé et pain au maïs (1 ration).",
    "ration-nourriture"
  ],
  [
    442,
    "Sac de morceaux de viande et bouteille d’alcool frelaté (2 rations).",
    "ration-nourriture"
  ],
  [
    443,
    "Deux colombes mortes et bouteille d’eau (1 ration).",
    "ration-nourriture"
  ],
  [
    444,
    "Tarte à la pomme et bouteille de lait (1 ration).",
    "ration-nourriture"
  ],
  [
    445,
    "Chili et bouteille d’eau (1 ration).",
    "ration-nourriture"
  ],
  [
    446,
    "Pommes de terre frites et bouteille de limonade (1 ration).",
    "ration-nourriture"
  ],
  [
    451,
    "Sac de fruits (2 rations).",
    "ration-nourriture"
  ],
  [
    452,
    "Fromage et lait de chèvre (2 rations).",
    "ration-nourriture"
  ],
  [
    453,
    "Gombo et cruche d’eau (3 rations).",
    "ration-nourriture"
  ],
  [
    454,
    "Gruau de maïs dans un sac en plastique (2 rations).",
    "ration-nourriture"
  ],
  [
    455,
    "Racines comestibles et bouteille de jus de raisin (2 rations).",
    "ration-nourriture"
  ],
  [
    456,
    "Pistolet.",
    "pistolet-revolver"
  ],
  [
    461,
    "Viande d’oiseau séchée (1 ration).",
    "ration-nourriture"
  ],
  [
    462,
    "Oie fraîchement tuée (6 rations).",
    "ration-nourriture"
  ],
  [
    463,
    "Tranches de viande fumée au drôle de goût (1 ration).",
    "ration-nourriture"
  ],
  [
    464,
    "Viande de renard dans un bocal en plastique (2 rations).",
    "ration-nourriture"
  ],
  [
    465,
    "Assortiment de grenouilles, serpents et lézards (1 ration).",
    "ration-nourriture"
  ],
  [
    466,
    "Demi-cheval fumé (14 rations).",
    "ration-nourriture"
  ],
  [
    511,
    "Fusil de chasse.",
    "fusil-chasse"
  ],
  [
    512,
    "Fusil.",
    "fusil"
  ],
  [
    513,
    "Conserves, nouilles au poulet (1 ration).",
    "ration-nourriture"
  ],
  [
    514,
    "Équipement médical basique.",
    "equipement-medical-basique"
  ],
  [
    515,
    "Tente.",
    "tente"
  ],
  [
    516,
    "Bombonne de gaz pleine.",
    "bonbonne-gaz"
  ],
  [
    521,
    "Mitraillette.",
    "mitraillette"
  ],
  [
    522,
    "Conserves (4 rations).",
    "ration-nourriture"
  ],
  [
    523,
    "Batte de base-ball enroulée de fil barbelé.",
    "batte-base-ball"
  ],
  [
    524,
    "Vélo.",
    "velo"
  ],
  [
    525,
    "Œuf et lait (1 ration).",
    "ration-nourriture"
  ],
  [
    526,
    "Cocktail Molotov.",
    "cocktail-molotov"
  ],
  [
    531,
    "Viande de serpent fumée et bière (1 ration).",
    "ration-nourriture"
  ],
  [
    532,
    "Arc et flèches.",
    "arc"
  ],
  [
    533,
    "Talkies-walkies avec batteries.",
    "talkies-walkies"
  ],
  [
    534,
    "Grenade.",
    "grenade"
  ],
  [
    535,
    "Couteau de lancer.",
    "couteau-lancer"
  ],
  [
    536,
    "Viande d’écureuil et eau (1 ration).",
    "ration-nourriture"
  ],
  [
    541,
    "Sabre.",
    "sabre"
  ],
  [
    542,
    "Sac de briquets.",
    "briquets"
  ],
  [
    543,
    "Cinq fusées de détresse.",
    "fusees-detresse"
  ],
  [
    544,
    "Équipement médical basique.",
    "equipement-medical-basique"
  ],
  [
    545,
    "Vêtements chauds.",
    "vetements-chauds"
  ],
  [
    546,
    "Masse.",
    "masse"
  ],
  [
    551,
    "Pichet de soupe (2 rations).",
    "ration-nourriture"
  ],
  [
    552,
    "Grande hache.",
    "hache"
  ],
  [
    553,
    "Paquet d’allumettes.",
    "allumettes"
  ],
  [
    554,
    "Vêtements de pluie.",
    "vetements-pluie"
  ],
  [
    555,
    "Grande bâche et corde.",
    "bache"
  ],
  [
    556,
    "Savon.",
    "savon"
  ],
  [
    561,
    "Bouteille d’essence à briquet.",
    "essence-briquet"
  ],
  [
    562,
    "Bottes.",
    "bottes"
  ],
  [
    563,
    "Gentil chien.",
    null
  ],
  [
    564,
    "Boussole.",
    "boussole"
  ],
  [
    565,
    "Pain et eau (2 rations).",
    "ration-nourriture"
  ],
  [
    566,
    "Pied-de-biche.",
    "pied-de-biche"
  ],
  [
    611,
    "Petit panneau solaire.",
    "panneau-solaire"
  ],
  [
    612,
    "Tenue de camouflage.",
    "tenue-camouflage"
  ],
  [
    613,
    "Matériel de hockey.",
    null
  ],
  [
    614,
    "Marteau.",
    "marteau"
  ],
  [
    615,
    "Lampe de poche à manivelle.",
    "lampe-manivelle"
  ],
  [
    616,
    "Antimoustiques.",
    "antimoustiques"
  ],
  [
    621,
    "Crème solaire.",
    "creme-solaire"
  ],
  [
    622,
    "Poisson (2 rations).",
    "ration-nourriture"
  ],
  [
    623,
    "Moustiquaire.",
    "moustiquaire"
  ],
  [
    624,
    "Radio à manivelle.",
    "radio-manivelle"
  ],
  [
    625,
    "Équipement de radio amateur.",
    "radio-amateur"
  ],
  [
    626,
    "Montgolfière.",
    "montgolfiere"
  ],
  [
    631,
    "Pastilles de purification d’eau.",
    "pastilles-purification-eau"
  ],
  [
    632,
    "Réserve de médicaments.",
    "medicaments-traitements"
  ],
  [
    633,
    "Fusées éclairantes.",
    "fusees-eclairantes"
  ],
  [
    634,
    "Revolver.",
    "pistolet-revolver"
  ],
  [
    635,
    "Caméra avec batterie.",
    "camera"
  ],
  [
    636,
    "Tronçonneuse.",
    "tronconneuse"
  ],
  [
    641,
    "Deltaplane.",
    "deltaplane"
  ],
  [
    642,
    "Filet de pêche.",
    "filet-peche"
  ],
  [
    643,
    "Pommes de terre (3 rations).",
    "ration-nourriture"
  ],
  [
    644,
    "Livres sur le survivalisme.",
    "livres-survivalisme"
  ],
  [
    645,
    "Mégaphone.",
    "megaphone"
  ],
  [
    646,
    "Robe en peau de rôdeur.",
    "robe-peau-rodeur"
  ],
  [
    651,
    "Bombe de peinture.",
    "bombe-peinture"
  ],
  [
    652,
    "Poignard.",
    "couteau"
  ],
  [
    653,
    "Grenades fumigènes.",
    null
  ],
  [
    654,
    "Gilet pare-balles.",
    "gilet-pare-balles"
  ],
  [
    655,
    "Menottes.",
    "menottes"
  ],
  [
    656,
    "Viande de cerf fumée (10 rations).",
    "ration-nourriture"
  ],
  [
    661,
    "Arbalète.",
    "arbalete"
  ],
  [
    662,
    "Assortiment de graines.",
    "graines"
  ],
  [
    663,
    "Armure en métal.",
    "armure-metal"
  ],
  [
    664,
    "Fusil de précision.",
    "fusil-precision"
  ],
  [
    665,
    "Équipement médical avancé.",
    "equipement-medical-avance"
  ],
  [
    666,
    "Indications pour trouver un entrepôt rempli de vivres en conserve (est-ce un piège ?).",
    null
  ]
];
const pack=game.packs.get("world.twd-tables");
if(!pack) throw new Error("Compendium Tables de tirage absent.");
if(pack.locked) await pack.configure({locked:false});
let folder=pack.folders.find(f=>f.name==="Exploration et fouilles"&&!f.folder);
if(!folder) folder=await foundry.documents.Folder.implementation.create({name:"Exploration et fouilles",type:"RollTable",folder:null},{pack:pack.collection});
const index=new Map();
for(const id of ["world.twd-equipement","world.twd-armes-protections","world.twd-vehicules"]){
  const p=game.packs.get(id);
  if(!p) continue;
  for(const item of await p.getDocuments()){
    const key=item.img?.split("/").pop()?.replace(/\.webp$/i,"");
    if(key&&!index.has(key)) index.set(key,item);
  }
}
const fallback="icons/svg/item-bag.svg";
const missing=new Set();
const results=source.map(([code,label,key])=>{
  const item=key?index.get(key):null;
  if(key&&!item) missing.add(key);
  return {type:"text",name:code+" — "+label,description:item?"@UUID["+item.uuid+"]{"+item.name+"}":"",img:item?.img??fallback,range:[code,code],weight:1,drawn:false};
});
if(results.length!==216 || new Set(results.map(r=>r.range[0])).size!==216) throw new Error("D666 incomplet.");
const old=await pack.getDocuments();
if(old.some(t=>t.name==="Fouilles (D666)")) return ui.notifications.warn("Table Fouilles déjà présente, aucune modification.");
await CONFIG.RollTable.documentClass.create({_id:"TWDTableEX000006",name:"Fouilles (D666)",folder:folder.id,description:"Livre de règles, p. 151–153. Les quantités restent indiquées dans le résultat ; aucun ajout automatique à l’inventaire.",formula:"1d6 * 100 + 1d6 * 10 + 1d6",replacement:true,displayRoll:true,results,img:"icons/svg/d20.svg"},{pack:pack.collection,keepId:true});
if(missing.size) console.warn("Associations non trouvées :",[...missing]);
ui.compendium.render(true);pack.render(true);
ui.notifications.info("Fouilles : 216 résultats ; "+results.filter(r=>r.img!==fallback).length+" icônes associées.");

