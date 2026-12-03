// TWD — 6 refuges du livre et 1 modèle de campement.
if(!game.user.isGM || game.system.id!=="twdu") return ui.notifications.error("Réservé au MJ sous TWDU.");
const source=[
  [
    "Le bus sur la colline",
    "bus-colline",
    2,
    1,
    "Camp de tentes autour d’un bus immobilisé.",
    "Bus et tentes ; sentinelle sur le toit.",
    "Versant dégagé, forêt proche, éloigné des grandes routes.",
    "Conserves abandonnées, chasse possible, ruisseau forestier.",
    [
      "Réserves alimentaires épuisables",
      "Eau douce dans un ruisseau forestier",
      "Les anciens propriétaires des vivres pourraient revenir",
      "Visible de loin"
    ]
  ],
  [
    "L’usine",
    "usine",
    1,
    2,
    "Ancienne usine dont les accès ont été verrouillés.",
    "Portails fermés, grandes salles, machines, balcons.",
    "Zones résidentielles dangereuses à proximité.",
    "Ravitaillement par expéditions.",
    [
      "Dépend des expéditions de ravitaillement",
      "Brèches potentielles dans les murs",
      "Pas d’eau",
      "De nombreuses cachettes"
    ]
  ],
  [
    "La villa",
    "villa",
    2,
    1,
    "Maison bourgeoise à deux étages, partiellement fortifiée.",
    "Clôture réparée, alarme improvisée, fenêtres occultées.",
    "Quartier résidentiel.",
    "Vivres au sous-sol, puits extérieur.",
    [
      "Réserves alimentaires épuisables",
      "Cible pour les pillards",
      "Multiples points d’entrée"
    ]
  ],
  [
    "La vieille école",
    "vieille-ecole",
    2,
    2,
    "École en bois rouge adaptée à la survie.",
    "Fenêtres barricadées, porte sécurisée, guet sur le toit.",
    "Pelouse, clôture en bois et cours d’eau.",
    "Poissons et ruches entretenues.",
    [
      "Pas d’eau courante à l’intérieur",
      "Réserves alimentaires limitées aux consommables trouvés sur place"
    ]
  ],
  [
    "Le penthouse",
    "penthouse",
    1,
    3,
    "Appartement au sommet d’un immeuble de dix étages.",
    "Accès condamnés ; cordes entre les toits.",
    "Centre-ville.",
    "Stock de conserves et matériel de survie.",
    [
      "Dépend de l’eau courante du bâtiment",
      "Risque d’être piégé",
      "Réserves alimentaires épuisables"
    ]
  ],
  [
    "Le centre commercial",
    "centre-commercial",
    3,
    3,
    "Centre commercial abandonné, sombre, entouré de rôdeurs.",
    "Entrées autrefois sécurisées par l’armée ; zones internes non sécurisées.",
    "Environnement urbain infesté.",
    "Non précisé dans l’exemple.",
    [
      "Entouré de rôdeurs",
      "Lieu bien connu",
      "Nombreuses entrées à surveiller",
      "Certaines zones intérieures non sécurisées",
      "Dirigé par des anciens agents de sécurité autoritaires"
    ]
  ],
  [
    "Campement temporaire",
    "campement-temporaire",
    0,
    1,
    "Modèle de campement en pleine nature après un test de Survie réussi.",
    "Campement improvisé.",
    "À définir selon le secteur.",
    "Aucune source de nourriture garantie ; consommer des rations ou chercher des vivres.",
    []
  ]
];
let pack=game.packs.get("world.twd-refuges");
if(!pack) pack=await foundry.documents.collections.CompendiumCollection.createCompendium({name:"twd-refuges",label:"Refuges",type:"Actor"});
if(pack.locked) await pack.configure({locked:false});
const old=await pack.getDocuments();
const data=[];
for(const [i,[name,key,capacity,defense,overall,structures,surroundings,food,issues]] of source.entries()){
  const id="TWDHaven"+String(i+1).padStart(8,"0");
  const same=old.find(d=>d.id===id);
  if(same && (same.name!==name || same.type!=="haven")) throw new Error("Collision : "+name);
  if(same || old.some(d=>d.name===name && d.type==="haven")) continue;
  data.push({_id:id,name,type:"haven",img:"icons/svg/mystery-man.svg",system:{
    capacity:{value:capacity,max:6,label:"capacity"},
    defense:{value:defense,max:6,label:"defense"},
    description:{overall,structures,surroundings,food,storedGear:""},
    notes:{value:key==="campement-temporaire"?"En cas d'échec du test de Survie, Défenses 0.":"Exemple du livre de règles."},
    survivors:{npcs:[],population:0,maxInhabitants:0}
  },items:issues.map(n=>({name:n,type:"issue",img:"icons/svg/hazard.svg",system:{description:"",notes:"",source:"Livre de règles",isSecret:false}}))});
}
if(data.length) await foundry.documents.Actor.implementation.createDocuments(data,{pack:pack.collection,keepId:true});
ui.notifications.info("Refuges : "+data.length+" créé(s), "+(source.length-data.length)+" déjà présent(s).");
ui.compendium.render(true);
pack.render(true);

