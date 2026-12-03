// TWD — attribution des 11 icônes de véhicules.
const pack = game.packs.get("world.twd-vehicules");
const root = "worlds/the-walking-dead/assets/icons/vehicules";
if (!game.user.isGM || !pack || pack.locked) {
  return ui.notifications.error("Compendium Véhicules introuvable ou verrouillé.");
}
const icons = {
  "Voiture": "voiture",
  "Vélo": "velo",
  "Cheval": "cheval",
  "Moto": "moto",
  "Char d'assaut": "char-assaut",
  "Jeep": "jeep",
  "Voiture de livraison de pizzas": "voiture-livraison-pizzas",
  "Scooter": "scooter",
  "Limousine blindée": "limousine-blindee",
  "Montgolfière": "montgolfiere",
  "Deltaplane": "deltaplane"
};
const items = await pack.getDocuments();
const updates = [];
const unmatched = [];
let matched = 0;
for (const item of items) {
  if (item.type !== "vehicle") continue;
  const key = icons[item.name.replace(/’/g,"'")];
  if (!key) { unmatched.push(item.name); continue; }
  matched++;
  const img = root + "/" + key + ".webp";
  if (item.img !== img) updates.push({_id:item.id,img});
}
if (updates.length) {
  await foundry.documents.Item.implementation.updateDocuments(updates,{pack:pack.collection});
}
if (unmatched.length) console.warn("Véhicules non associés :",unmatched);
ui.notifications.info("Véhicules : "+matched+" associés, "+updates.length+" icônes mises à jour, "+unmatched.length+" non associés.");
pack.render(true);

