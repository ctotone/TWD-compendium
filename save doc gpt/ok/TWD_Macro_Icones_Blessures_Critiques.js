// TWD — synchronisation des 36 icônes de blessures et de la table D66.
const pack=game.packs.get("world.twd-blessures-critiques");
const table=game.tables.find(t=>t.name==="Blessures critiques (D66)");
const root="worlds/the-walking-dead/assets/icons/blessures-critiques";
if(!game.user.isGM || !pack || !table || pack.locked)
  return ui.notifications.error("Compendium ou table D66 introuvable, ou compendium verrouillé.");
const files={
  "11": "essouffle.webp",
  "12": "doigts-casses.webp",
  "13": "tendons-dechires.webp",
  "14": "lesion-cutanee.webp",
  "15": "fracture.webp",
  "16": "entaille-a-l-epaule.webp",
  "21": "blessure-au-genou.webp",
  "22": "dent-cassee.webp",
  "23": "oreille-dechiree.webp",
  "24": "nez-casse.webp",
  "25": "cotes-cassees.webp",
  "26": "pied-ecrase.webp",
  "31": "blessure-a-la-gorge.webp",
  "32": "jambe-ouverte.webp",
  "33": "profonde-entaille.webp",
  "34": "fracture-du-cartilage.webp",
  "35": "fracture-du-crane.webp",
  "36": "poumon-perfore.webp",
  "41": "hemorragie-interne.webp",
  "42": "hemorragie-interne-grave.webp",
  "43": "blessure-sale.webp",
  "44": "jambe-ecrasee.webp",
  "45": "intestins-ecrases.webp",
  "46": "hemorragie-grave.webp",
  "51": "oeil-detruit.webp",
  "52": "boyaux-dechires.webp",
  "53": "foie-explose.webp",
  "54": "front-defonce.webp",
  "55": "colonne-brisee.webp",
  "56": "coma.webp",
  "61": "membre-tranche.webp",
  "62": "rupture-de-l-aorte.webp",
  "63": "corps-ecrase.webp",
  "64": "eviscere.webp",
  "65": "tete-perforee.webp",
  "66": "coeur-perfore.webp"
};
const docs=await pack.getDocuments();
const byCode=new Map();
const changes=[];
for(const item of docs){
  if(item.type!=="criticalInjury") continue;
  const code=item.name.match(/^(\d{2})\s*[—–-]/)?.[1] ??
    item.id.match(/^TWDInjury0*(\d{2})$/)?.[1] ??
    item.system.description?.match(/D66\s*:\s*(\d{2})/)?.[1];
  if(!code || !files[code] || byCode.has(code)) throw new Error("Code D66 invalide ou dupliqué : "+item.name);
  const img=root+"/"+files[code];
  byCode.set(code,{item,img});
  if(item.img!==img) changes.push({_id:item.id,img});
}
if(byCode.size!==36) throw new Error("36 blessures attendues, "+byCode.size+" trouvées.");
const resultChanges=[];
const seen=new Set();
for(const result of table.results){
  const code=String(result.range[0]);
  const entry=byCode.get(code);
  if(!entry || result.range[0]!==result.range[1] || seen.has(code))
    throw new Error("Résultat D66 inattendu : "+result.name);
  if(result.documentUuid!==entry.item.uuid) throw new Error("Lien D66 incorrect : "+result.name);
  seen.add(code);
  if(result.img!==entry.img) resultChanges.push({_id:result.id,img:entry.img});
}
if(seen.size!==36) throw new Error("36 résultats D66 attendus, "+seen.size+" trouvés.");
if(changes.length) await foundry.documents.Item.implementation.updateDocuments(changes,{pack:pack.collection});
if(resultChanges.length) await table.updateEmbeddedDocuments("TableResult",resultChanges);
pack.render(true);
table.sheet.render(false);
ui.notifications.info("Blessures critiques : "+changes.length+" icône(s) Item et "+resultChanges.length+" icône(s) de table mises à jour.");

