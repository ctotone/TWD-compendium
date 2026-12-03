// TWD — 17 projets de refuge, chapitre 6, p. 89–90.
if(!game.user.isGM || game.system.id!=="twdu") return ui.notifications.error("Réservé au MJ sous TWDU.");
const source=[
  [
    "Capacité",
    "Ruches",
    "ruches",
    "capacity",
    2,
    "D6 mois",
    "3–4",
    3
  ],
  [
    "Capacité",
    "Champ de pommes de terre",
    "champ-pommes-terre",
    "capacity",
    3,
    "D6 mois",
    "10",
    2
  ],
  [
    "Capacité",
    "Enclos à cochons",
    "enclos-cochons",
    "capacity",
    3,
    "D6 mois",
    "10",
    3
  ],
  [
    "Capacité",
    "Route commerciale",
    "route-commerciale",
    "capacity",
    5,
    "D6 semaines",
    "20–30",
    1
  ],
  [
    "Défenses",
    "Système d’alarme simple",
    "systeme-alarme-simple",
    "defense",
    1,
    "1 jour",
    "2–3",
    1
  ],
  [
    "Défenses",
    "Barricades",
    "barricades",
    "defense",
    2,
    "2 jours",
    "5",
    1
  ],
  [
    "Défenses",
    "Renforcer des murs en pierre",
    "renforcer-murs-pierre",
    "defense",
    4,
    "1 mois",
    "50",
    4
  ],
  [
    "Défenses",
    "Production de munitions",
    "production-munitions",
    "defense",
    4,
    "1 mois",
    "5",
    5
  ],
  [
    "Fabrication et réparation",
    "Fabriquer plusieurs haches",
    "fabriquer-haches",
    "capacity",
    0,
    "D6 semaines",
    "1",
    2
  ],
  [
    "Fabrication et réparation",
    "Fabriquer une protection individuelle simple",
    "fabriquer-protection-simple",
    "capacity",
    0,
    "D6 jours",
    "1",
    2
  ],
  [
    "Fabrication et réparation",
    "Fabriquer des cocktails Molotov",
    "fabriquer-cocktails-molotov",
    "capacity",
    0,
    "D6 minutes",
    "1",
    1
  ],
  [
    "Fabrication et réparation",
    "Fabriquer un fusil de fortune",
    "fabriquer-fusil-fortune",
    "capacity",
    0,
    "D6 semaines",
    "5",
    3
  ],
  [
    "Fabrication et réparation",
    "Réparer une radio",
    "reparer-radio",
    "capacity",
    0,
    "D6 jours",
    "1",
    4
  ],
  [
    "Fabrication et réparation",
    "Réparer des vêtements",
    "reparer-vetements",
    "capacity",
    0,
    "D6 heures",
    "1",
    1
  ],
  [
    "Fabrication et réparation",
    "Réparer un fusil",
    "reparer-fusil",
    "capacity",
    0,
    "D6 jours",
    "1",
    3
  ],
  [
    "Formation",
    "Former un survivant",
    "former-survivant",
    "capacity",
    0,
    "1 mois",
    "1 enseignant + 1–5 élèves",
    null
  ],
  [
    "Formation",
    "Former un expert",
    "former-expert",
    "capacity",
    0,
    "6 mois",
    "1 enseignant + 1 élève",
    null
  ]
];
let pack=game.packs.get("world.twd-projets");
if(!pack) pack=await foundry.documents.collections.CompendiumCollection.createCompendium({name:"twd-projets",label:"Projets",type:"Item"});
if(pack.locked) await pack.configure({locked:false});
const folders={};
for(const name of [...new Set(source.map(x=>x[0]))]){
  let f=pack.folders.find(f=>f.name===name && !f.folder);
  if(!f) f=await foundry.documents.Folder.implementation.create({name,type:"Item",folder:null},{pack:pack.collection});
  folders[name]=f.id;
}
const old=await pack.getDocuments();
const data=[];
for(const [i,[group,name,key,type,value,duration,workforce,tech,requirements]] of source.entries()){
  const id="TWDProject"+String(i+1).padStart(6,"0");
  const same=old.find(d=>d.id===id);
  if(same && same.name!==name) throw new Error("Collision : "+name);
  if(same || old.some(d=>d.name===name && d.type==="project")) continue;
  let description="Durée : "+duration+". ";
  if(value) description+="Niveau cible : "+(type==="capacity"?"Capacité ":"Défenses ")+value+". Ne pas additionner cette valeur au niveau actuel.";
  else description+="Aucun effet direct sur Capacité ou Défenses.";
  if(name==="Former un survivant") description+=" Les élèves non entraînés deviennent formés (+1 dé). Enseignant et élèves ne participent pas à d'autres projets pendant la formation ; reprise possible après interruption.";
  if(name==="Former un expert") description+=" L'élève formé devient expert (+3 dés supplémentaires). Enseignant et élève peuvent mener d'autres activités pendant la formation.";
  data.push({_id:id,name,type:"project",folder:folders[group],img:"icons/svg/item-bag.svg",system:{
    description, effect:{type,value:0}, workforce, finishDate:"",
    requirements:{tech:tech??"",workforce,items:requirements}
  }});
}
if(data.length) await foundry.documents.Item.implementation.createDocuments(data,{pack:pack.collection,keepId:true});
ui.notifications.info("Projets : "+data.length+" créé(s), "+(source.length-data.length)+" déjà présent(s).");
ui.compendium.render(true);
pack.render(true);

