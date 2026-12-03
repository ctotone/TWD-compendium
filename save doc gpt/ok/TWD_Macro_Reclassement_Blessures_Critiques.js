// TWD — Reclasser les blessures critiques et la table D66 sans recréer les Items.
const pack = game.packs.get("world.twd-blessures-critiques");
if (!game.user.isGM || !pack) return ui.notifications.error("Compendium introuvable ou accès refusé.");
if (pack.locked) await pack.configure({locked:false});
const docs = await pack.getDocuments();
const updates = [];
const byCode = new Map();
for (const item of docs) {
  if (item.type !== "criticalInjury") continue;
  const raw = item.id.match(/^TWDInjury0*(\d{2})$/)?.[1] ??
    item.system.description?.match(/D66\s*:\s*(\d{2})/)?.[1] ??
    item.name.match(/^(\d{2})\s*[—–-]/)?.[1];
  if (!raw || !/^[1-6]{2}$/.test(raw) || byCode.has(Number(raw))) {
    throw new Error("Code D66 absent ou en double : "+item.name);
  }
  const name = raw+" — "+item.name.replace(/^\d{2}\s*[—–-]\s*/,"");
  byCode.set(Number(raw),{item,name});
  if (item.name!==name || item.folder) updates.push({_id:item.id,name,folder:null});
}
if (byCode.size!==36) throw new Error("36 blessures attendues, "+byCode.size+" trouvées. Aucune modification effectuée.");
if(updates.length) await foundry.documents.Item.implementation.updateDocuments(updates,{pack:pack.collection});
const table = game.tables.find(t=>t.name==="Blessures critiques (D66)");
let tableUpdates = [];
if(table){
  for(const result of table.results){
    const entry=byCode.get(result.range[0]);
    if(!entry || result.range[0]!==result.range[1]) continue;
    if(result.name!==entry.name) tableUpdates.push({_id:result.id,name:entry.name});
  }
  if(tableUpdates.length) await table.updateEmbeddedDocuments("TableResult",tableUpdates);
} else ui.notifications.warn("Table D66 introuvable : seuls les Items ont été reclassés.");
// Supprimer seulement les trois anciens dossiers s'ils sont réellement vides.
const fresh = await pack.getDocuments();
for(const folder of [...pack.folders]){
  if(!["Non fatales","Fatales","Mort immédiate"].includes(folder.name) || folder.folder) continue;
  if(fresh.some(i=>i.folder?.id===folder.id) || pack.folders.some(f=>f.folder?.id===folder.id)) continue;
  await folder.delete({pack:pack.collection});
}
pack.render(true);
table?.sheet?.render(false);
ui.notifications.info("Blessures : "+updates.length+" reclassées ; table : "+tableUpdates.length+" libellés mis à jour.");

