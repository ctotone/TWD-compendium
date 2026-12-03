// TWD — attribution des icônes des talents (59 fichiers vérifiés).
const pack = game.packs.get("world.twd-talents");
const root = "worlds/the-walking-dead/assets/icons/talents";
if (!game.user.isGM || !pack || pack.locked) {
  return ui.notifications.error("Compendium Talents introuvable ou verrouillé.");
}
const files = new Set([
  "posture-menacante",
  "marchandeur",
  "coups-bas",
  "pisteur",
  "dur-a-cuire",
  "la-terre-nourrit",
  "mains-fermes",
  "attentif",
  "sens-moral",
  "combat-au-couteau",
  "tetu",
  "un-enfant-de-ce-monde",
  "fondu-de-vitesse",
  "timide",
  "chasseur-cueilleur",
  "medecine-d-urgence",
  "hierarchie-patient-docteur",
  "blase",
  "visage-innocent",
  "dos-au-mur",
  "plutot-mort-que-brise",
  "plus-d-un-tour-dans-son-sac",
  "recuperateur",
  "loup-solitaire",
  "recruteur",
  "baratineur",
  "le-bon-mot-au-bon-moment",
  "berger",
  "protege-par-une-puissance-superieure",
  "precheur",
  "intuitif",
  "technoblabla",
  "bricolo",
  "desenchante",
  "les-yeux-sur-la-cible",
  "tir-de-suppression",
  "briseur-de-cranes",
  "chirurgien",
  "chuchoteur",
  "compagnon-animal",
  "confiant-en-l-avenir",
  "empathique",
  "en-parfaite-sante",
  "expert-en-arts-martiaux",
  "herboriste",
  "impossible-a-briser",
  "impossible-a-mordre",
  "mule",
  "neuf-vies",
  "obsessionnel",
  "oeil-de-l-ouragan",
  "pet-sitter",
  "psychopathe",
  "regard-d-aigle",
  "regard-intense",
  "sang-froid",
  "specialiste",
  "sprinter",
  "tireur-d-elite"
]);
const slug = name => name.replace(/Œ/g,"Oe").replace(/œ/g,"oe")
  .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
  .toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const items = await pack.getDocuments();
const updates = [];
const unmatched = [];
let matched = 0;
for (const item of items) {
  if (item.type !== "talent") continue;
  const key = slug(item.name);
  if (!files.has(key)) { unmatched.push(item.name); continue; }
  matched++;
  const img = root + "/" + key + ".webp";
  if (item.img !== img) updates.push({_id:item.id,img});
}
if (updates.length) {
  await foundry.documents.Item.implementation.updateDocuments(updates,{pack:pack.collection});
}
if (unmatched.length) console.warn("Talents sans icône associée :",unmatched);
ui.notifications.info("Talents : "+matched+" associés, "+updates.length+" icônes mises à jour, "+unmatched.length+" non associés.");
pack.render(true);

