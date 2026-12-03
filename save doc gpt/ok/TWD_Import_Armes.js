// Foundry VTT 14 / TWDU 5.0.0 — génération des armes.
// Créer un compendium d'objets de monde nommé TWD — Armes, puis le déverrouiller.
// Ce script autonome ne modifie aucun document existant.
// Pour les icônes, définir ICON_ROOT plus tard, uniquement après installation effective.
const ICON_ROOT = "";
const PACK_LABEL = "TWD — Armes";
const SOURCE = [
  {
    "_id": "TWDWeapon0000001",
    "name": "Pied ou poing",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 0,
      "bonus": 0,
      "skill": "closeCombat",
      "damage": 1,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "pied-poing.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000002",
    "name": "Arme improvisée",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 0.5,
      "bonus": 1,
      "skill": "closeCombat",
      "damage": 1,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "arme-improvisee.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000003",
    "name": "Coup-de-poing",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 0.5,
      "bonus": 1,
      "skill": "closeCombat",
      "damage": 1,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "coup-de-poing.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000004",
    "name": "Coup de crosse",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 1,
      "skill": "closeCombat",
      "damage": 1,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "coup-de-crosse.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000005",
    "name": "Couteau",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 0.5,
      "bonus": 2,
      "skill": "closeCombat",
      "damage": 1,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "couteau.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000006",
    "name": "Hachette",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 0.5,
      "bonus": 2,
      "skill": "closeCombat",
      "damage": 1,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "hachette.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000007",
    "name": "Bâton",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 3,
      "skill": "closeCombat",
      "damage": 1,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "baton.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000008",
    "name": "Pied-de-biche",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 1,
      "skill": "closeCombat",
      "damage": 2,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "pied-de-biche.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000009",
    "name": "Batte de base-ball",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 1,
      "skill": "closeCombat",
      "damage": 2,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "batte-base-ball.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000010",
    "name": "Lance",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 2,
      "skill": "closeCombat",
      "damage": 2,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "lance.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000011",
    "name": "Sabre",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 2,
      "skill": "closeCombat",
      "damage": 2,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "sabre.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000012",
    "name": "Hache",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 2,
      "skill": "closeCombat",
      "damage": 2,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "hache.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000013",
    "name": "Masse",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 2,
      "bonus": 0,
      "skill": "closeCombat",
      "damage": 3,
      "range": "none",
      "isExplosive": false
    },
    "iconFile": "masse.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000014",
    "name": "Couteau de lancer",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 0.5,
      "bonus": 1,
      "skill": "rangedCombat",
      "damage": 1,
      "range": "short",
      "isExplosive": false
    },
    "iconFile": "couteau-lancer.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000015",
    "name": "Arc",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 2,
      "skill": "rangedCombat",
      "damage": 1,
      "range": "long",
      "isExplosive": false
    },
    "iconFile": "arc.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000016",
    "name": "Arbalète",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 2,
      "skill": "rangedCombat",
      "damage": 2,
      "range": "short",
      "isExplosive": false
    },
    "iconFile": "arbalete.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000017",
    "name": "Pistolet ou revolver",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 2,
      "skill": "rangedCombat",
      "damage": 2,
      "range": "short",
      "isExplosive": false
    },
    "iconFile": "pistolet-revolver.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000018",
    "name": "Arme de fortune",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 1,
      "skill": "rangedCombat",
      "damage": 2,
      "range": "short",
      "isExplosive": false
    },
    "iconFile": "arme-fortune.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000019",
    "name": "Fusil",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 3,
      "skill": "rangedCombat",
      "damage": 2,
      "range": "short",
      "isExplosive": false
    },
    "iconFile": "fusil.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000020",
    "name": "Fusil de chasse",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 2,
      "skill": "rangedCombat",
      "damage": 2,
      "range": "long",
      "isExplosive": false
    },
    "iconFile": "fusil-chasse.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000021",
    "name": "Fusil de précision",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 2,
      "bonus": 2,
      "skill": "rangedCombat",
      "damage": 2,
      "range": "extreme",
      "isExplosive": false
    },
    "iconFile": "fusil-precision.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000022",
    "name": "Mitraillette",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 3,
      "skill": "rangedCombat",
      "damage": 2,
      "range": "short",
      "isExplosive": false
    },
    "iconFile": "mitraillette.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000023",
    "name": "Fusil d'assaut",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 1,
      "bonus": 3,
      "skill": "rangedCombat",
      "damage": 2,
      "range": "long",
      "isExplosive": false
    },
    "iconFile": "fusil-assaut.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000024",
    "name": "Mitrailleuse lourde",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 3,
      "bonus": 3,
      "skill": "rangedCombat",
      "damage": 3,
      "range": "extreme",
      "isExplosive": false
    },
    "iconFile": "mitrailleuse-lourde.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000025",
    "name": "Cocktail Molotov",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 0.5,
      "bonus": 0,
      "skill": "rangedCombat",
      "damage": 6,
      "range": "short",
      "isExplosive": true
    },
    "iconFile": "cocktail-molotov.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000026",
    "name": "Grenade",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 0.5,
      "bonus": 1,
      "skill": "rangedCombat",
      "damage": 8,
      "range": "short",
      "isExplosive": true
    },
    "iconFile": "grenade.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000027",
    "name": "Lance-roquettes",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "",
      "notes": "",
      "weight": 2,
      "bonus": 2,
      "skill": "rangedCombat",
      "damage": 10,
      "range": "long",
      "isExplosive": true
    },
    "iconFile": "lance-roquettes.webp",
    "status": "ready"
  },
  {
    "_id": "TWDWeapon0000028",
    "name": "Canon de char",
    "type": "weapon",
    "img": "icons/svg/item-bag.svg",
    "system": {
      "isEquipped": false,
      "description": "Encombrement : X (canon de char, non transportable comme un objet ordinaire).",
      "notes": "",
      "weight": null,
      "bonus": 3,
      "skill": "rangedCombat",
      "damage": 12,
      "range": "extreme",
      "isExplosive": true
    },
    "iconFile": "canon-char.webp",
    "status": "pending"
  }
];
if (!game.user.isGM || game.system.id !== "twdu" || game.system.version !== "5.0.0" || game.release.generation !== 14) {
  throw new Error("Exécution réservée au MJ sous Foundry 14 / TWDU 5.0.0.");
}
const candidates = Array.from(game.packs.values()).filter(p => p.metadata.label === PACK_LABEL && p.documentName === "Item" && p.metadata.packageType === "world");
if (candidates.length !== 1) throw new Error("Créer un unique compendium d'objets de monde nommé " + PACK_LABEL);
const pack = candidates[0];
if (pack.locked) throw new Error("Déverrouiller le compendium avant exécution.");
const existing = await pack.getDocuments();
const ready = SOURCE.filter(s => s.status === "ready");
const create = [];
for (const {iconFile,status,...data} of ready) {
  const byId = existing.find(d => d.id === data._id);
  const byName = existing.find(d => d.name === data.name);
  if (byId) {
    if (byId.name !== data.name || byId.type !== data.type) throw new Error("Collision d'identifiant : "+data.name);
    continue;
  }
  if (byName) throw new Error("Nom déjà présent avec un autre identifiant : "+data.name);
  if (ICON_ROOT) data.img = ICON_ROOT.replace(/\/$/,"")+"/"+iconFile;
  create.push(data);
}
const created = create.length ? await foundry.documents.Item.implementation.createDocuments(create,{pack:pack.collection,keepId:true}) : [];
const docs = await pack.getDocuments();
const missing = ready.filter(s => !docs.some(d => d.id === s._id && d.name === s.name));
if (missing.length) throw new Error("Contrôle après import : identifiants manquants : "+missing.map(s=>s.name).join(", "));
ui.notifications.info("TWD : "+created.length+" arme(s) créée(s), "+(ready.length-create.length)+" déjà présente(s). Canon de char différé.");
console.table(ready.map(s=>({name:s.name,id:s._id})));
