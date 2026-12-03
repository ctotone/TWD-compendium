// TWD — Lieux aléatoires, D66 puis D6.
if(!game.user.isGM || game.system.id!=="twdu") return ui.notifications.error("Réservé au MJ.");
const source=[
  [
    "11",
    "Hôpital",
    "Rôdeurs partout ; survivants au dernier étage, matériel médical fonctionnel.",
    "Matériel médical abondant et nombreux rôdeurs.",
    "Lieu pillé ; hélicoptère sur le toit, presque sans carburant."
  ],
  [
    "12",
    "École",
    "30 rations au sous-sol ; un rôdeur.",
    "Ancien orchestre d’adolescents devenu meute.",
    "Enfants cachés dans les conduits, enseignants morts-vivants."
  ],
  [
    "13",
    "Salle de sport",
    "Ancien laboratoire clandestin détruit, cinq rôdeurs tués.",
    "Jeune enfant caché au dernier étage.",
    "Rôdeurs culturistes."
  ],
  [
    "14",
    "Bâtiment décrépi",
    "Gang au deuxième étage, policiers rôdeurs enchaînés au rez-de-chaussée.",
    "Traces d’une grande bataille, les vivants ont perdu.",
    "Secte au dernier étage, symbole d’œil peint dans le quartier."
  ],
  [
    "15",
    "Château d’eau",
    "Réserve secrète de carburant.",
    "Survivante solitaire mourante de maladie.",
    "Émetteur radio solaire et livre de codes."
  ],
  [
    "16",
    "Parc aquatique",
    "Conserves dans les stands, rôdeurs partout.",
    "Camp abandonné au sommet d’un toboggan.",
    "Rôdeurs emprisonnés dans les piscines."
  ],
  [
    "21",
    "Épicerie",
    "Meute de chiens sauvages.",
    "Provisions restantes, traces de pneus récentes.",
    "Propriétaire cannibale caché au-dessus, attaque les pillards."
  ],
  [
    "22",
    "Usine",
    "Ouvriers rôdeurs ; superviseur barricadé, dissimule sa morsure.",
    "Usine calme, ouvriers morts dans une pièce.",
    "Soldats morts-vivants, armes, grenades et alcool."
  ],
  [
    "23",
    "Station de bus",
    "Lance-grenades caché dans un bus marqué d’un X rouge, entouré de rôdeurs.",
    "Femme et enfant enfermés, accès par une trappe.",
    "Bus fonctionnel verrouillé, clés sur le conducteur rôdeur."
  ],
  [
    "24",
    "Immeuble de bureaux",
    "Incendie partiel, ancien camp au quatrième étage, sacs d’urgence cachés.",
    "Fête de lancement d’un jeu vidéo interrompue par l’épidémie.",
    "Atelier clandestin de napalm ; son occupant reviendra bientôt en Jeep fonctionnelle."
  ],
  [
    "25",
    "Pavillon familial de banlieue",
    "Familles cachées, à court de nourriture.",
    "Rats chassés par les morts.",
    "Musique attirant les rôdeurs, éolienne fonctionnelle sur le toit."
  ],
  [
    "26",
    "Hôtel",
    "Grande réserve au sous-sol, rez-de-chaussée infesté.",
    "Bombardement partiel, animaux et plantes partout.",
    "Mariage interrompu par l’épidémie ; certains invités ont survécu."
  ],
  [
    "31",
    "Prison",
    "Bâtiment fortifié mais endommagé, prisonniers rôdeurs.",
    "Détenus au pouvoir : nouvelle faction.",
    "Bus bloqués au portail, condamnés morts attachés."
  ],
  [
    "32",
    "Ferme",
    "Base fonctionnelle, deux adolescents cachés.",
    "Lieu attaqué et ravagé, insultes peintes.",
    "Provisions, porte piégée par grenade, deux chevaux affamés."
  ],
  [
    "33",
    "Commissariat de police",
    "Concierge vivante, en uniforme et lourdement armée.",
    "Lieu pillé, survivant affamé enfermé.",
    "Rôdeurs et matériel ; générateur, deux mois de mazout et douches."
  ],
  [
    "34",
    "Église",
    "Lieu de commerce mensuel entre groupes.",
    "Rôdeurs léthargiques sur les bancs, prêtre rôdeur.",
    "Survivants récemment exécutés ; sacs potentiellement remplis."
  ],
  [
    "35",
    "Studio de tatouage",
    "Travailleurs forcés marqués par une enclave.",
    "Rôdeur solitaire tatoué.",
    "20 rations, matériel médical basique, cinq fusils et munitions cachés."
  ],
  [
    "36",
    "Centre commercial",
    "Traces d’une grande communauté, nombreux cadavres.",
    "Gang motorisé, deuxième étage partiellement sécurisé.",
    "Vendeuse survivante, arc et flèches, pille discrètement."
  ],
  [
    "41",
    "Serre",
    "Rôdeur pris dans les plantes, nombreux plants de pommes de terre.",
    "Grandes réserves de pesticide.",
    "Plantes et graines variées."
  ],
  [
    "42",
    "Club de karaté",
    "Membres submergés par les morts.",
    "Fermé depuis l’épidémie.",
    "Rôdeurs mutilés rampant au sol."
  ],
  [
    "43",
    "Gare",
    "Locomotive diesel fonctionnelle, réservoir plein.",
    "Défense militaire échouée ; armes et grenades sur les rôdeurs.",
    "Train de fret : carburant, matériaux, rôdeurs, revendiqué par la Meute de Loups."
  ],
  [
    "44",
    "Stade",
    "Récoltes prêtes, eau et lits, personne.",
    "Satellite écrasé ; composants électroniques récupérables.",
    "Athlètes rôdeurs, barres protéinées, boissons et matériel médical basique."
  ],
  [
    "45",
    "Club de rock",
    "Fans ayant dévoré le groupe.",
    "40 cocktails Molotov alignés sur le bar.",
    "Moto personnalisée fonctionnelle suspendue au plafond, musiciens rôdeurs."
  ],
  [
    "46",
    "Gratte-ciel",
    "Survivants utilisent cordes et balançoires pour éviter les étages infestés.",
    "Centaines de morts enfermés ; fausse rumeur de trésor.",
    "Deux tireurs embusqués, complice récupérant le butin au sol."
  ],
  [
    "51",
    "Maternelle",
    "Les enfants sont en très mauvais état.",
    "Institutrice et enfants, chasse aux rats et oiseaux, cultures sur le toit.",
    "Adolescents protégeant les plus jeunes, devenus voleurs et meurtriers."
  ],
  [
    "52",
    "Installation scientifique",
    "Technologie, radio, générateur, mazout pour le plus bas de deux dés en mois, douches, conserves, nombreux rôdeurs.",
    "Scientifique cherchant à empêcher la réanimation ; besoins en outils, électricité et laboratoire.",
    "Laboratoire secret de guerre biologique, scientifique paranoïaque encore vivante."
  ],
  [
    "53",
    "Abri antinucléaire",
    "Conserves, deux revolvers, tête de rôdeur dans un aquarium.",
    "Rôdeurs, indications pour rejoindre une zone sûre.",
    "Matériel médical avancé installé."
  ],
  [
    "54",
    "Cimetière",
    "Morts sortant des tombes.",
    "Autel du dieu de la mort, offrandes de vivres, essence, armes, eau ; les Anges de la Mort les défendent.",
    "Homme nu obsédé par l’élimination et l’enterrement des rôdeurs."
  ],
  [
    "55",
    "Station de radio",
    "Transmissions d’un prétendu refuge sûr.",
    "Rock à plein volume, foule de rôdeurs, personne à l’intérieur, matériel technique.",
    "Deux femmes maintiennent la station active, manquent de tout."
  ],
  [
    "56",
    "Maison de retraite",
    "Rôdeurs partout, réserve de nourriture intacte.",
    "Personnel soigne les pensionnaires, certains mourants attachés.",
    "Seul survivant prétendant avoir causé l’apocalypse."
  ],
  [
    "61",
    "Cinéma",
    "Panneaux solaires fonctionnels, rôdeurs récents.",
    "Archives d’informations sur l’épidémie, scientifiques et journalistes.",
    "Garçon attendant sa famille dans la salle du projecteur."
  ],
  [
    "62",
    "Entrepôt",
    "Animal sauvage à l’intérieur.",
    "Matériel utile et rôdeurs.",
    "Faction hostile, alarme et piège libérant des rôdeurs."
  ],
  [
    "63",
    "Station essence",
    "Explosion ayant tout détruit.",
    "Voitures avec un peu d’essence, jeune rôdeuse avec peluche.",
    "Provisions sur un toit fragilisé, boutique infestée."
  ],
  [
    "64",
    "Pont",
    "Accès bloqués par gravier, camp occupé par rôdeurs.",
    "Ancien avant-poste militaire, mitrailleuse fonctionnelle.",
    "Hélicoptère écrasé, pont fragile ; traverser un par un, une meute le ferait tomber."
  ],
  [
    "65",
    "Bibliothèque",
    "Collection de livres utiles abandonnée.",
    "Bibliothécaires devenus rôdeurs.",
    "Drapeaux blancs, pièges à lances déclenchés, rôdeurs empalés."
  ],
  [
    "66",
    "Musée",
    "Matériel utile, centaine de rôdeurs au sous-sol, escaliers sans portes.",
    "Exposition sur la mort, momies et cultes.",
    "Notes prônant la reconstruction collective, rendez-vous précis pour un contact."
  ]
];
const pack=game.packs.get("world.twd-tables");
if(!pack) throw new Error("Compendium absent.");
if(pack.locked) await pack.configure({locked:false});
let parent=pack.folders.find(f=>f.name==="Exploration et fouilles"&&!f.folder);
if(!parent) parent=await foundry.documents.Folder.implementation.create({name:"Exploration et fouilles",type:"RollTable",folder:null},{pack:pack.collection});
let sub=pack.folders.find(f=>f.name==="Contenus des lieux"&&f.folder?.id===parent.id);
if(!sub) sub=await foundry.documents.Folder.implementation.create({name:"Contenus des lieux",type:"RollTable",folder:parent.id},{pack:pack.collection});
const id=code=>"TWDPlace"+code.padStart(8,"0");
const old=await pack.getDocuments();
const data=source.filter(([code])=>!old.some(t=>t.id===id(code))).map(([code,name,...variants])=>({_id:id(code),name:code+" — "+name,folder:sub.id,formula:"1d6",replacement:true,displayRoll:true,img:"icons/svg/d20.svg",results:variants.map((s,i)=>({type:"text",name:(i*2+1)+"–"+(i*2+2)+" — "+s,description:"",range:[i*2+1,i*2+2],weight:2,drawn:false}))}));
if(data.length) await CONFIG.RollTable.documentClass.createDocuments(data,{pack:pack.collection,keepId:true});
const docs=await pack.getDocuments();
const main="Lieux aléatoires (D66)";
if(!docs.some(t=>t.name===main)){
 const results=source.map(([code,name])=>{const t=docs.find(d=>d.id===id(code));if(!t)throw new Error("Lieu manquant : "+name);return {type:"document",name:t.name,documentUuid:t.uuid,img:t.img,range:[+code,+code],weight:1,drawn:false};});
 await CONFIG.RollTable.documentClass.create({_id:"TWDTableEX000005",name:main,folder:parent.id,formula:"1d6 * 10 + 1d6",description:"Livre p. 144–148. Tirage D66, puis D6 dans le lieu.",replacement:true,displayRoll:true,results},{pack:pack.collection,keepId:true});
}
ui.compendium.render(true);pack.render(true);
ui.notifications.info("Lieux aléatoires : 36 tables secondaires et une table principale.");

