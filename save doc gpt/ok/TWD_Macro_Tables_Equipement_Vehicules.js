// TWD — Lot 03 : Équipement et véhicules (5 tables).
if(!game.user.isGM || game.system.id!=="twdu") return ui.notifications.error("Réservé au MJ sous TWDU.");
const source=[
  [
    "Qualité d’objet",
    "p. 73",
    [
      [
        1,
        1,
        "Cassé / inutile"
      ],
      [
        2,
        4,
        "Mauvaise qualité"
      ],
      [
        5,
        5,
        "Bonne qualité"
      ],
      [
        6,
        6,
        "Bonne qualité ; relancer le D6 : sur un nouveau 6, très bonne qualité."
      ]
    ]
  ],
  [
    "État du véhicule",
    "p. 75",
    [
      [
        1,
        1,
        "En panne, irréparable."
      ],
      [
        2,
        2,
        "En panne, nécessite de lourdes réparations."
      ],
      [
        3,
        3,
        "En panne, nécessite des réparations."
      ],
      [
        4,
        4,
        "En état de marche ; sans réparation, panne après D6 secteurs."
      ],
      [
        5,
        5,
        "En état de marche ; sans réparation, panne après D6 jours de conduite."
      ],
      [
        6,
        6,
        "En état de marche."
      ]
    ]
  ],
  [
    "Carburant du véhicule",
    "p. 75",
    [
      [
        1,
        3,
        "Réservoir vide"
      ],
      [
        4,
        4,
        "Sur la réserve"
      ],
      [
        5,
        5,
        "À moitié plein"
      ],
      [
        6,
        6,
        "Plein"
      ]
    ]
  ],
  [
    "Accidents",
    "p. 76",
    [
      [
        1,
        1,
        "Obstacle souple (botte de foin) — 2 dés d’accident, Solidité 1."
      ],
      [
        2,
        2,
        "Construction fragile — 3 dés d’accident, Solidité 2."
      ],
      [
        3,
        3,
        "Autre voiture — 4 dés d’accident, Solidité égale à sa Coque."
      ],
      [
        4,
        4,
        "Maison en bois — 6 dés d’accident, Solidité 3."
      ],
      [
        5,
        5,
        "Mur de briques — 8 dés d’accident, Solidité 4."
      ],
      [
        6,
        6,
        "Mur de béton renforcé — 10 dés d’accident, Solidité 5."
      ]
    ]
  ],
  [
    "Dégâts critiques sur véhicule",
    "p. 77",
    [
      [
        1,
        1,
        "Un passager désigné au hasard subit 3 dégâts."
      ],
      [
        2,
        2,
        "Le conducteur subit 2 dégâts."
      ],
      [
        3,
        3,
        "Le réservoir est percé et fuit."
      ],
      [
        4,
        4,
        "Pare-brise et plusieurs vitres éclatent."
      ],
      [
        5,
        5,
        "Le conducteur perd le contrôle et percute un obstacle. Consulter Accidents ; les dégâts sont subis par le conducteur, pas le véhicule."
      ],
      [
        6,
        6,
        "Le véhicule prend feu ; tous les passagers subissent un feu d’Intensité 6. Explosion de Puissance 8 après D6 minutes."
      ]
    ]
  ]
];
const pack=game.packs.get("world.twd-tables");
if(!pack) return ui.notifications.error("Créer d'abord le compendium Tables de tirage.");
if(pack.locked) await pack.configure({locked:false});
let folder=pack.folders.find(f=>f.name==="Équipement et véhicules" && !f.folder);
if(!folder) folder=await foundry.documents.Folder.implementation.create({name:"Équipement et véhicules",type:"RollTable",folder:null},{pack:pack.collection});
const old=await pack.getDocuments(), create=[];
for(const [i,[name,page,rows]] of source.entries()){
 const id="TWDTableEV"+String(i+1).padStart(6,"0");
 if(old.some(t=>t.id===id && t.name!==name)) throw new Error("Collision : "+name);
 if(old.some(t=>t.id===id || t.name===name)) continue;
 const results=rows.map(([lo,hi,label])=>({type:"text",name:(lo===hi?String(lo):lo+"–"+hi)+" — "+label,description:"",range:[lo,hi],weight:hi-lo+1,drawn:false}));
 create.push({_id:id,name,folder:folder.id,description:"Livre de règles, "+page+".",formula:"1d6",replacement:true,displayRoll:true,results,img:"icons/svg/d20.svg"});
}
if(create.length) await CONFIG.RollTable.documentClass.createDocuments(create,{pack:pack.collection,keepId:true});
ui.compendium.render(true);pack.render(true);
ui.notifications.info("Équipement et véhicules : "+create.length+" table(s) ajoutée(s).");

