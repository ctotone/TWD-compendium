// TWD — icônes des 17 projets.
const pack=game.packs.get("world.twd-projets");
const root="worlds/the-walking-dead/assets/icons/projets";
if(!game.user.isGM || !pack || pack.locked) return ui.notifications.error("Compendium Projets introuvable ou verrouillé.");
const icons=["ruches","champ-pommes-terre","enclos-cochons","route-commerciale","systeme-alarme-simple","barricades","renforcer-murs-pierre","production-munitions","fabriquer-haches","fabriquer-protection-simple","fabriquer-cocktails-molotov","fabriquer-fusil-fortune","reparer-radio","reparer-vetements","reparer-fusil","former-survivant","former-expert"];
const docs=await pack.getDocuments();
const changes=[], unmatched=[];
let matched=0;
for(const item of docs){
  if(item.type!=="project") continue;
  const m=item.id.match(/^TWDProject(\d{6})$/);
  const key=m && icons[Number(m[1])-1];
  if(!key){unmatched.push(item.name);continue;}
  matched++;
  const img=root+"/"+key+".webp";
  if(item.img!==img) changes.push({_id:item.id,img});
}
if(changes.length) await foundry.documents.Item.implementation.updateDocuments(changes,{pack:pack.collection});
if(unmatched.length) console.warn("Projets non associés :",unmatched);
ui.notifications.info("Projets : "+matched+" associés, "+changes.length+" icônes mises à jour, "+unmatched.length+" non associés.");
pack.render(true);

