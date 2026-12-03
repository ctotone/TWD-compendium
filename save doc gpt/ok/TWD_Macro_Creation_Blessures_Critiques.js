// TWD — 36 blessures critiques et table D66 (Foundry 14, TWDU).
if (!game.user.isGM || game.system.id !== "twdu") return ui.notifications.error("Réservé au MJ sous TWDU.");
const source = [
  [
    11,
    "Essoufflé",
    0,
    "none",
    "",
    1,
    "hours"
  ],
  [
    12,
    "Doigts cassés",
    0,
    "none",
    "",
    1,
    "hours"
  ],
  [
    13,
    "Tendons déchirés",
    0,
    "none",
    "",
    1,
    "hours"
  ],
  [
    14,
    "Lésion cutanée",
    0,
    "none",
    "",
    1,
    "hours"
  ],
  [
    15,
    "Fracture",
    0,
    "none",
    "",
    1,
    "hours"
  ],
  [
    16,
    "Entaille à l’épaule",
    0,
    "none",
    "",
    1,
    "hours"
  ],
  [
    21,
    "Blessure au genou",
    0,
    "none",
    "",
    1,
    "days"
  ],
  [
    22,
    "Dent cassée",
    0,
    "none",
    "",
    1,
    "days"
  ],
  [
    23,
    "Oreille déchirée",
    0,
    "none",
    "",
    1,
    "days"
  ],
  [
    24,
    "Nez cassé",
    0,
    "none",
    "",
    1,
    "days"
  ],
  [
    25,
    "Côtes cassées",
    0,
    "none",
    "",
    1,
    "days"
  ],
  [
    26,
    "Pied écrasé",
    0,
    "none",
    "",
    2,
    "days"
  ],
  [
    31,
    "Blessure à la gorge",
    1,
    "days",
    "B",
    2,
    "days"
  ],
  [
    32,
    "Jambe ouverte",
    1,
    "days",
    "B",
    2,
    "days"
  ],
  [
    33,
    "Profonde entaille",
    1,
    "days",
    "B",
    2,
    "days"
  ],
  [
    34,
    "Fracture du cartilage",
    1,
    "days",
    "B",
    2,
    "days"
  ],
  [
    35,
    "Fracture du crâne",
    1,
    "days",
    "B",
    2,
    "weeks"
  ],
  [
    36,
    "Poumon perforé",
    1,
    "days",
    "B",
    2,
    "weeks"
  ],
  [
    41,
    "Hémorragie interne",
    1,
    "hours",
    "B",
    2,
    "days"
  ],
  [
    42,
    "Hémorragie interne grave",
    1,
    "hours",
    "B",
    2,
    "weeks"
  ],
  [
    43,
    "Blessure sale",
    1,
    "days",
    "B",
    2,
    "days"
  ],
  [
    44,
    "Jambe écrasée",
    1,
    "hours",
    "B",
    3,
    "weeks"
  ],
  [
    45,
    "Intestins écrasés",
    1,
    "hours",
    "B",
    3,
    "weeks"
  ],
  [
    46,
    "Hémorragie grave",
    1,
    "hours",
    "A",
    3,
    "weeks"
  ],
  [
    51,
    "Œil détruit",
    1,
    "days",
    "A",
    3,
    "weeks"
  ],
  [
    52,
    "Boyaux déchirés",
    1,
    "hours",
    "A",
    3,
    "weeks"
  ],
  [
    53,
    "Foie explosé",
    1,
    "days",
    "A",
    3,
    "weeks"
  ],
  [
    54,
    "Front défoncé",
    1,
    "days",
    "A",
    4,
    "weeks"
  ],
  [
    55,
    "Colonne brisée",
    1,
    "hours",
    "A",
    4,
    "months"
  ],
  [
    56,
    "Coma",
    1,
    "days",
    "A",
    null,
    "months"
  ],
  [
    61,
    "Membre tranché",
    1,
    "hours",
    "A",
    4,
    "weeks"
  ],
  [
    62,
    "Rupture de l’aorte",
    1,
    "minutes",
    "A",
    5,
    "weeks"
  ],
  [
    63,
    "Corps écrasé",
    2,
    "none",
    "",
    null,
    "none"
  ],
  [
    64,
    "Éviscéré",
    2,
    "none",
    "",
    null,
    "none"
  ],
  [
    65,
    "Tête perforée",
    2,
    "none",
    "",
    null,
    "none"
  ],
  [
    66,
    "Cœur perforé",
    2,
    "none",
    "",
    null,
    "none"
  ]
];
const packId = "world.twd-blessures-critiques";
let pack = game.packs.get(packId);
if (!pack) pack = await foundry.documents.collections.CompendiumCollection.createCompendium({
  name:"twd-blessures-critiques", label:"Blessures critiques", type:"Item"
});
if(pack.locked) await pack.configure({locked:false});
const groups = ["Non fatales","Fatales","Mort immédiate"];
const folders = [];
for(const name of groups){
  let folder=pack.folders.find(f=>f.name===name && !f.folder);
  if(!folder) folder=await foundry.documents.Folder.implementation.create(
    {name,type:"Item",folder:null},{pack:pack.collection});
  folders.push(folder.id);
}
const units={none:"—",minutes:"minutes",hours:"heures",days:"jours",weeks:"semaines",months:"mois"};
const existing=await pack.getDocuments();
const idFor = n => "TWDInjury" + String(n).padStart(7,"0");
const create=[];
for (const [code,name,severity,time,complexity,penalty,recovery] of source){
  const id=idFor(code);
  const same=existing.find(d=>d.id===id);
  if(same && (same.name!==name || same.type!=="criticalInjury")) throw new Error("Collision : "+name);
  if(same || existing.some(d=>d.name===name && d.type==="criticalInjury")) continue;
  const description = "D66 : "+code+". "+(severity===2?"Mort immédiate.":severity===1?"Fatale sans stabilisation ; agonie : D6 "+units[time]+" ; matériel "+(complexity==="A"?"avancé":"basique")+".":"Non fatale.")+
    (severity===2?"":(penalty===null?" Ne peut plus agir.":" Malus : −"+penalty+".")+" Guérison : D6 "+units[recovery]+".");
  create.push({_id:id,name,type:"criticalInjury",folder:folders[severity],img:"icons/svg/item-bag.svg",
    system:{description,notes:"",fatal:severity!==0,timeLimit:time,complexity:complexity||"B",effect:penalty??0,recovery}
  });
}
if(create.length) await foundry.documents.Item.implementation.createDocuments(create,{pack:pack.collection,keepId:true});
const docs=await pack.getDocuments();
const results=source.map(([code,name])=>{
  const item=docs.find(d=>d.id===idFor(code))||docs.find(d=>d.name===name && d.type==="criticalInjury");
  if(!item) throw new Error("Blessure introuvable : "+name);
  return {type:"document",name:item.name,img:item.img,documentUuid:item.uuid,weight:1,range:[code,code],drawn:false};
});
const tableName="Blessures critiques (D66)";
let table=game.tables.find(t=>t.name===tableName);
if(!table) table=await CONFIG.RollTable.documentClass.create({
  name:tableName,description:"Livre de règles, p. 69. Deux D6 : dizaines et unités.",
  formula:"1d6 * 10 + 1d6",replacement:true,displayRoll:true,results
});
else ui.notifications.warn("Table existante conservée, sans modification.");
ui.notifications.info("Blessures critiques : "+create.length+" créé(s). Table D66 : "+table.results.size+" résultats.");
ui.compendium.render(true);
pack.render(true);

