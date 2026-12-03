// TWD — aperçu des bannières des 7 compendiums du monde.
// Modification en mémoire pour la session courante, non persistante.
if(!game.user.isGM) return ui.notifications.error("Réservé au MJ.");
const root="worlds/the-walking-dead/assets/banners";
const banners={
  "world.twd-armes-protections":"banner_armes.webp",
  "world.twd-equipement":"banner_equipements.webp",
  "world.twd-talents":"banner_talents.webp",
  "world.twd-vehicules":"banner_vehicules.webp",
  "world.twd-blessures-critiques":"banner_blessures_critiques.webp",
  "world.twd-projets":"banner_projets.webp",
  "world.twd-refuges":"banner_refuges.webp"
};
let count=0;
const missing=[];
for(const [id,file] of Object.entries(banners)){
  const pack=game.packs.get(id);
  if(!pack){missing.push(id);continue;}
  pack.metadata.banner=root+"/"+file;
  count++;
}
ui.compendium.render(true);
if(missing.length) console.warn("Compendiums introuvables :",missing);
ui.notifications.info(count+" bannière(s) appliquée(s) pour la session actuelle.");

