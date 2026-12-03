// TWD — Compendium Véhicules (11 entrées).
if (!game.user.isGM || game.system.id !== "twdu") {
  return ui.notifications.error("Réservé au MJ sous TWDU.");
}
const source = [
  [
    "Voiture",
    "voiture",
    2,
    2,
    4,
    4,
    "Tombera en panne sèche.",
    "Profil officiel, p. 76."
  ],
  [
    "Vélo",
    "velo",
    2,
    0,
    2,
    0,
    "Crève facilement un pneu.",
    "Profil officiel, p. 76."
  ],
  [
    "Cheval",
    "cheval",
    2,
    1,
    4,
    0,
    "Doit être nourri, facilement effrayé.",
    "Profil officiel, p. 76."
  ],
  [
    "Moto",
    "moto",
    3,
    2,
    3,
    2,
    "Tombera en panne sèche.",
    "Profil officiel, p. 76."
  ],
  [
    "Char d’assaut",
    "char-assaut",
    1,
    4,
    10,
    8,
    "Tombera en panne sèche, bruyant.",
    "Profil officiel, p. 76. Dégâts hors armement."
  ],
  [
    "Jeep",
    "jeep",
    2,
    2,
    4,
    4,
    "Tombera en panne sèche.",
    "Variante d’archétype, profil Voiture repris par convention."
  ],
  [
    "Voiture de livraison de pizzas",
    "voiture-livraison-pizzas",
    2,
    2,
    4,
    4,
    "Tombera en panne sèche.",
    "Variante d’archétype, profil Voiture repris par convention."
  ],
  [
    "Scooter",
    "scooter",
    3,
    2,
    3,
    2,
    "Tombera en panne sèche.",
    "Variante d’archétype, profil Moto repris par convention."
  ],
  [
    "Limousine blindée",
    "limousine-blindee",
    2,
    2,
    4,
    6,
    "Tombera en panne sèche.",
    "Profil Voiture, Protection +2 selon l’équipement du Politicien."
  ],
  [
    "Montgolfière",
    "montgolfiere",
    null,
    null,
    null,
    null,
    "À déterminer par le MJ.",
    "Trouvaille p. 153, aucune caractéristique officielle fournie."
  ],
  [
    "Deltaplane",
    "deltaplane",
    null,
    null,
    null,
    null,
    "À déterminer par le MJ.",
    "Trouvaille p. 153, aucune caractéristique officielle fournie."
  ]
];
let pack = game.packs.get("world.twd-vehicules");
if (!pack) {
  pack = await foundry.documents.collections.CompendiumCollection.createCompendium({
    name:"twd-vehicules",label:"Véhicules",type:"Item"
  });
}
if (pack.locked) await pack.configure({locked:false});
const existing = await pack.getDocuments();
const data = [];
for (const [i, row] of source.entries()) {
  const [name,key,maneuverability,damage,hull,armor,issue,description] = row;
  const id = "TWDVehicle" + String(i+1).padStart(6,"0");
  const old = existing.find(d=>d.id===id);
  if (old && old.name!==name) throw new Error("Collision : "+name);
  if (old || existing.some(d=>d.name===name && d.type==="vehicle")) continue;
  data.push({_id:id,name,type:"vehicle",img:"icons/svg/item-bag.svg",system:{
    description,notes:"",maneuverability:maneuverability??"",damage:damage??"",
    hull:hull??"",armor:armor??"",issue
  }});
}
if (data.length) await foundry.documents.Item.implementation.createDocuments(data,{pack:pack.collection,keepId:true});
ui.notifications.info("Véhicules : "+data.length+" créé(s), "+(source.length-data.length)+" déjà présent(s).");
ui.compendium.render(true);
pack.render(true);

