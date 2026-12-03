// Correctif : 22 talents génériques manquants.
const pack = game.packs.get("world.twd-talents");
if (!game.user.isGM || !pack) {
  return ui.notifications.error("Compendium Talents introuvable ou accès refusé.");
}
if (pack.locked) await pack.configure({locked:false});
let folder = pack.folders.find(f => f.name === "Talents génériques" && !f.folder);
if (!folder) {
  folder = await foundry.documents.Folder.implementation.create(
    {name:"Talents génériques", type:"Item", folder:null}, {pack:pack.collection}
  );
}
const source = [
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
];
const existing = await pack.getDocuments();
const data = [];
for (const [index, row] of source.entries()) {
  const [name, description, prerequisite, kind, skill="none", bonus=0] = row;
  const id = "TWDTalent" + String(index+38).padStart(7,"0");
  if (existing.some(i => i.type==="talent" && i.name===name)) continue;
  if (existing.some(i=>i.id===id)) throw new Error("Collision d'identifiant : "+name);
  data.push({
    _id:id, name, type:"talent", folder:folder.id, img:"icons/svg/item-bag.svg",
    system:{description, prerequisite, notes:"", archetype:"",
      hasBonus:Boolean(kind), bonusType:kind?"twdu."+kind:"twdu.none", skill, bonus}
  });
}
if (data.length) {
  await foundry.documents.Item.implementation.createDocuments(data,{pack:pack.collection,keepId:true});
}
const docs = await pack.getDocuments();
const total = docs.filter(i=>i.folder?.id===folder.id && i.type==="talent").length;
ui.notifications.info("Talents génériques : "+data.length+" ajouté(s), "+total+" au total.");
console.log("Talents génériques après correction", docs.filter(i=>i.folder?.id===folder.id).map(i=>i.name));
pack.render(true);

