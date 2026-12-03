// TWD — portraits des 7 refuges.
const pack=game.packs.get("world.twd-refuges");
const root="worlds/the-walking-dead/assets/portraits/refuges";
if(!game.user.isGM || !pack || pack.locked) return ui.notifications.error("Compendium Refuges introuvable ou verrouillé.");
const icons=["bus-colline","usine","villa","vieille-ecole","penthouse","centre-commercial","campement-temporaire"];
const docs=await pack.getDocuments();
const updates=[], unmatched=[];
let matched=0;
for(const actor of docs){
  if(actor.type!=="haven") continue;
  const m=actor.id.match(/^TWDHaven(\d{8})$/);
  const key=m && icons[Number(m[1])-1];
  if(!key){unmatched.push(actor.name);continue;}
  matched++;
  const img=root+"/"+key+".webp";
  if(actor.img!==img) updates.push({_id:actor.id,img});
}
if(updates.length) await foundry.documents.Actor.implementation.updateDocuments(updates,{pack:pack.collection});
if(unmatched.length) console.warn("Refuges non associés :",unmatched);
ui.notifications.info("Refuges : "+matched+" associés, "+updates.length+" portraits mis à jour, "+unmatched.length+" non associés.");
pack.render(true);

