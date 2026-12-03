// TWD — Tables de tirage, lot 01 : Combat et santé.
if(!game.user.isGM || game.system.id!=="twdu") return ui.notifications.error("Réservé au MJ sous TWDU.");
const source=[
  [
    "Submergé par la peur",
    "submerge-par-la-peur",
    "1d6",
    [
      [
        1,
        2,
        "Perte de Motivation"
      ],
      [
        3,
        5,
        "Le personnage devient Dévasté"
      ],
      [
        6,
        6,
        "Changer de Problème ou en développer un autre"
      ]
    ],
    "p. 27"
  ],
  [
    "Merder en combat",
    "merder-en-combat",
    "1d6",
    [
      [
        1,
        1,
        "Plus de munitions ou arme brisée"
      ],
      [
        2,
        2,
        "Se blesse et subit 1 point de dégâts"
      ],
      [
        3,
        3,
        "Touche un allié déterminé par un dé d’aléa ; dégâts de l’arme"
      ],
      [
        4,
        4,
        "Attire les rôdeurs : Menace +1 ou attaque isolée"
      ],
      [
        5,
        5,
        "La situation générale empire"
      ],
      [
        6,
        6,
        "Mauvais positionnement : l’ennemi gagne une réussite excédentaire à son prochain test"
      ]
    ],
    "p. 64"
  ],
  [
    "Merder pendant une stabilisation — test réussi",
    "stabilisation-reussie",
    "1d6",
    [
      [
        1,
        4,
        "Matériel médical cassé ou épuisé"
      ],
      [
        5,
        5,
        "Temps de guérison doublé"
      ],
      [
        6,
        6,
        "Malus supplémentaire de −1"
      ]
    ],
    "p. 68"
  ],
  [
    "Merder pendant une stabilisation — test raté",
    "stabilisation-ratee",
    "1d6",
    [
      [
        1,
        4,
        "Matériel médical cassé ou épuisé"
      ],
      [
        5,
        5,
        "Durée d’agonie divisée par deux"
      ],
      [
        6,
        6,
        "Malus permanent pour une compétence"
      ]
    ],
    "p. 68"
  ]
];
let pack=game.packs.get("world.twd-tables");
if(!pack) pack=await foundry.documents.collections.CompendiumCollection.createCompendium({name:"twd-tables",label:"Tables de tirage",type:"RollTable"});
if(pack.documentName!=="RollTable") throw new Error("Type de compendium incorrect.");
if(pack.locked) await pack.configure({locked:false});
let folder=pack.folders.find(f=>f.name==="Combat et santé" && !f.folder);
if(!folder) folder=await foundry.documents.Folder.implementation.create({name:"Combat et santé",type:"RollTable",folder:null},{pack:pack.collection});
const old=await pack.getDocuments();
const create=[];
for(const [i,[name,key,formula,rows,page]] of source.entries()){
  const id="TWDTableCS"+String(i+1).padStart(6,"0");
  const same=old.find(t=>t.id===id);
  if(same && same.name!==name) throw new Error("Collision : "+name);
  if(same || old.some(t=>t.name===name)) continue;
  const results=rows.map(([lo,hi,label])=>({type:"text",name:(lo===hi?String(lo):lo+"–"+hi)+" — "+label,description:label,range:[lo,hi],weight:hi-lo+1,drawn:false}));
  create.push({_id:id,name,folder:folder.id,description:"Livre de règles, "+page+".",formula,replacement:true,displayRoll:true,results,img:"icons/svg/d20.svg"});
}
const injuryName="Blessures critiques (D66)";
if(!old.some(t=>t.name===injuryName)){
  const original=game.tables.find(t=>t.name===injuryName);
  if(original && original.results.size===36){
    const data=original.toObject();
    delete data._stats;
    data._id="TWDTableCS000005";
    data.folder=folder.id;
    data.results=data.results.map(r=>({...r,drawn:false}));
    create.push(data);
  } else {
    ui.notifications.warn("Table D66 existante introuvable ou incomplète : elle n'a pas été copiée.");
  }
}
if(create.length) await CONFIG.RollTable.documentClass.createDocuments(create,{pack:pack.collection,keepId:true});
ui.compendium.render(true);
pack.render(true);
ui.notifications.info("Combat et santé : "+create.length+" table(s) ajoutée(s). L'originale D66 du monde est conservée.");

