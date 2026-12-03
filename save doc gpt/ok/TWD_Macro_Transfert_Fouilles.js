// TWD — transférer la table Fouilles D666 dans un compendium dédié.
if(!game.user.isGM || game.system.id!=="twdu") return ui.notifications.error("Réservé au MJ.");
const source=game.packs.get("world.twd-tables");
if(!source) throw new Error("Compendium Tables de tirage absent.");
const orig=(await source.getDocuments()).find(t=>t.name==="Fouilles (D666)");
if(!orig) return ui.notifications.warn("Table Fouilles absente du compendium source.");
if(orig.results.size!==216) throw new Error("Table source incomplète.");
let target=game.packs.get("world.twd-fouilles");
if(!target) target=await foundry.documents.collections.CompendiumCollection.createCompendium({name:"twd-fouilles",label:"Fouilles",type:"RollTable",banner:"worlds/the-walking-dead/assets/banners/banner_fouilles.webp"});
if(target.documentName!=="RollTable") throw new Error("Type de compendium incorrect.");
if(target.locked) await target.configure({locked:false});
let copied=(await target.getDocuments()).find(t=>t.name===orig.name);
if(!copied){
 const data=orig.toObject();
 delete data._stats;
 data.folder=null;
 copied=await CONFIG.RollTable.documentClass.create(data,{pack:target.collection,keepId:true});
}
const signature=t=>JSON.stringify({formula:t.formula,replacement:t.replacement,displayRoll:t.displayRoll,results:t.results.contents.map(r=>({name:r.name,description:r.description,img:r.img,type:r.type,uuid:r.documentUuid,range:r.range,weight:r.weight,drawn:r.drawn})).sort((a,b)=>a.range[0]-b.range[0])});
if(copied.results.size!==216 || signature(orig)!==signature(copied)) throw new Error("La copie diffère de la source : original conservé.");
if(source.locked) await source.configure({locked:false});
await orig.delete({pack:source.collection});
ui.compendium.render(true);
target.render(true);
ui.notifications.info("Fouilles : transfert des 216 résultats vérifié. Compendium dédié créé.");

