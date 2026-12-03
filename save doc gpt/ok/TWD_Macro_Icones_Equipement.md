# TWD — Attribution des icônes du compendium Équipement

Macro Foundry 14 / TWDU 5.0. Exécuter en tant que MJ, avec le compendium déverrouillé. Les 78 fichiers ont été vérifiés dans le dossier des objets. La bannière est déjà déclarée dans le manifeste du monde.

```javascript
const ROOT = "worlds/the-walking-dead/assets/icons/objets";
const pack = game.packs.get("world.twd-equipement");
if (!game.user.isGM || !pack || pack.locked) {
  return ui.notifications.error("Compendium introuvable ou verrouillé.");
}

const icons = [
  "appareil-photo", "boite-outils", "boussole", "bouteille-alcool",
  "corde", "cuisine-campagne", "equipement-medical-avance",
  "equipement-medical-basique", "guitare", "jumelles",
  "chewing-gum-cigarettes", "pied-de-biche", "ration-nourriture",
  "recueil-cartes", "rossignol", "sac-couchage", "talkies-walkies",
  "tente", "reserve-drogues-medicaments", "materiel-survie",
  "insigne", "poele-frire", "canne-peche", "medicaments-traitements",
  "journal-intime", "pelle", "herbes-medicinales", "antalgiques",
  "menottes", "radio-manivelle", "notes-manuscrites", "bible",
  "croix-fer", "vin-hosties", "lampe-torche", "rechaud",
  "brosse-dents", "bougies", "montre", "piles", "feux-artifice",
  "couverts", "bottes", "epices", "serviettes", "vetements-ordinaires",
  "chaussettes", "parapluie", "vetements-chauds", "ouvre-boite",
  "pierre-aiguiser", "bonbonne-gaz", "briquets", "fusees-detresse",
  "allumettes", "vetements-pluie", "bache", "savon", "essence-briquet",
  "panneau-solaire", "tenue-camouflage", "marteau", "lampe-manivelle",
  "antimoustiques", "creme-solaire", "moustiquaire", "radio-amateur",
  "pastilles-purification-eau", "fusees-eclairantes", "camera",
  "tronconneuse", "filet-peche", "livres-survivalisme", "megaphone",
  "robe-peau-rodeur", "bombe-peinture", "graines", "plants-pommes-terre"
];

const items = await pack.getDocuments();
const updates = [];
const unmatched = [];

for (const item of items) {
  const match = item.id.match(/^TWDGear(\d{8})[GAF]$/);
  if (!match || item.type !== "gear") {
    unmatched.push(item.name);
    continue;
  }
  const icon = icons[Number(match[1]) - 1];
  if (!icon) {
    unmatched.push(item.name);
    continue;
  }
  const img = `${ROOT}/${icon}.webp`;
  if (item.img !== img) updates.push({ _id: item.id, img });
}

if (updates.length) {
  await foundry.documents.Item.implementation.updateDocuments(
    updates, { pack: pack.collection }
  );
}

if (unmatched.length) console.warn("Objets non associés :", unmatched);
ui.notifications.info(`${updates.length} icône(s) mise(s) à jour.`);
pack.render(true);
```

Seul le champ `img` est modifié. Les caractéristiques, dossiers et identifiants sont conservés. La macro est réexécutable.

