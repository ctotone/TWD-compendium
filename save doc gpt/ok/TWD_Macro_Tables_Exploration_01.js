// TWD — Lot 05A : Exploration et fouilles (4 tables).
if(!game.user.isGM || game.system.id!=="twdu") return ui.notifications.error("Réservé au MJ sous TWDU.");
const source=[
  [
    "Météo",
    "p. 113",
    "1d6",
    [
      [
        1,
        1,
        "Pluie/neige/brouillard."
      ],
      [
        2,
        2,
        "Nuageux."
      ],
      [
        3,
        3,
        "Plus froid que d’habitude."
      ],
      [
        4,
        4,
        "Plus chaud que d’habitude."
      ],
      [
        5,
        5,
        "Dégagé et ensoleillé."
      ],
      [
        6,
        6,
        "Venteux (relancez : un nouveau 6 signifie qu’il s’agit d’une tempête ou de températures extrêmes)."
      ]
    ]
  ],
  [
    "Ruines (D66)",
    "p. 113",
    "1d6 * 10 + 1d6",
    [
      [
        11,
        11,
        "Un refuge abandonné, du toit duquel pend un drapeau. Pour une raison inconnue, la plupart des rôdeurs qui l’occupent portent des combinaisons roses."
      ],
      [
        12,
        12,
        "Une usine de traitement des eaux usées. Les employés se sont suicidés dans l’une des tours."
      ],
      [
        13,
        13,
        "Une école. Des soldats ont jadis tenté de s’y retrancher."
      ],
      [
        14,
        14,
        "Un convoi de limousines noires submergé. Des rôdeurs armés de lunettes noires, d’oreillettes et de holsters d’épaule dissimulés. Quelqu’un qui était riche ou célèbre se cache non loin."
      ],
      [
        15,
        15,
        "Une zone résidentielle. Les piscines ressemblent à des pièges à rôdeurs : ils y tombent sans pouvoir en sortir."
      ],
      [
        16,
        16,
        "Une église vide. Les murs intérieurs sont recouverts d’écrits bombés selon lesquels Dieu nous aurait abandonnés."
      ],
      [
        21,
        21,
        "Une bibliothèque. En grande partie intacte. Les livres sur la survie et l’agriculture se trouvent au premier étage."
      ],
      [
        22,
        22,
        "Un jardin public à la végétation envahissante, doté d’une grande aire de jeux. Une meute de chiens sauvages y chasse."
      ],
      [
        23,
        23,
        "Un char d’assaut. En état de fonctionnement, il manque cependant de munitions. Un rôdeur l’occupe."
      ],
      [
        24,
        24,
        "Une foire du comté. Apparemment, plusieurs des participants s’étaient peint le visage en clown, chaton ou superhéros, le jour de l’épidémie."
      ],
      [
        25,
        25,
        "Des gratte-ciels. Les étages supérieurs sont carbonisés. On dirait de gigantesques allumettes."
      ],
      [
        26,
        26,
        "Un cinéma. Certaines des machines à boissons contiennent toujours des cannettes de sodas."
      ],
      [
        31,
        31,
        "Un camp de réfugiés abandonné. Un drapeau avec une croix rouge. Des couvertures d’urgence argentées flottent au vent."
      ],
      [
        32,
        32,
        "Un parking. À l’un des niveaux, plusieurs voitures se sont embouties."
      ],
      [
        33,
        33,
        "Un bus scolaire renversé qui bloque le passage."
      ],
      [
        34,
        34,
        "Un musée. L’exposition s’intitule « Nous nous reverrons ». Les œuvres d’art parlent de mort et de résurrection."
      ],
      [
        35,
        35,
        "Des bains. Les rôdeurs ont contaminé l’eau, mais l’établissement contient des serviettes propres et du shampoing."
      ],
      [
        36,
        36,
        "Un centre commercial. Les portes du rez-de-chaussée sont bloquées de l’intérieur, mais les rôdeurs ont réussi à entrer par le parking souterrain."
      ],
      [
        41,
        41,
        "Une ouverture dans le sol. Une entrée de métro ?"
      ],
      [
        42,
        42,
        "Un pont. En dessous, une tente de camping vide."
      ],
      [
        43,
        43,
        "Un théâtre. Une pancarte renseigne les passants : on jouait une pièce de Samuel Beckett."
      ],
      [
        44,
        44,
        "Une gare au style ancien. Un énorme complexe de briques rouges, désormais vide. Une grande communauté a de toute évidence vécu là. On y trouve un nombre remarquable de barbecues. L’odeur de viande grillée flotte encore dans l’air."
      ],
      [
        45,
        45,
        "Un commissariat. Un élan ou un cerf a trouvé le moyen d’y entrer."
      ],
      [
        46,
        46,
        "Un stade. C’était un camp de réfugiés, mais il a été envahi. Un hélicoptère écrasé."
      ],
      [
        51,
        51,
        "Une zone industrielle. Des panneaux avertissent de rester à l’écart. Un PNJ s’y cache."
      ],
      [
        52,
        52,
        "Un champ de tir. Des armes. Beaucoup d’armes."
      ],
      [
        53,
        53,
        "Un zoo. Quelqu’un a nourri les animaux pendant un temps, mais à présent, ils sont morts de faim ou sur le point de l’être."
      ],
      [
        54,
        54,
        "Un centre de recherches. « Laura, ne bouge pas » écrit sur un mur."
      ],
      [
        55,
        55,
        "Un château d’eau ou une tour de radio. De très nombreux oiseaux à l’intérieur."
      ],
      [
        56,
        56,
        "Plusieurs rôdeurs attachés à un poteau, comme des chiens en laisse."
      ],
      [
        61,
        61,
        "Une école élémentaire et ses petits rôdeurs."
      ],
      [
        62,
        62,
        "Un garage automobile. De nombreux outils, des pièces détachées et des voitures, chacune plus ou moins en état de fonctionnement."
      ],
      [
        63,
        63,
        "La rue principale d’une petite ville pittoresque. On a lourdement barricadé l’entrée avec des pics et des pièges à rôdeurs. La chaussée porte, peints en rouge, les mots « DEMI-TOUR ET VIVEZ »."
      ],
      [
        64,
        64,
        "Un monster truck abandonné, décoré d’illustrations de sumotori."
      ],
      [
        65,
        65,
        "Un restaurant avec une pancarte à la fenêtre : « Intérieur sûr ». Publicité mensongère."
      ],
      [
        66,
        66,
        "Une maison de retraite protégée par des adolescents."
      ]
    ]
  ],
  [
    "Espaces naturels (D66)",
    "p. 114",
    "1d6 * 10 + 1d6",
    [
      [
        11,
        11,
        "Une gigantesque croix récemment dressée au milieu d’un champ semble-t-il vide."
      ],
      [
        12,
        12,
        "Un cours de golf. Avec une voiturette en état de marche."
      ],
      [
        13,
        13,
        "Un marais et des rôdeurs submergés qui attaqueront d’en dessous."
      ],
      [
        14,
        14,
        "Des champs envahis de végétation, occupés par un cheval sauvage."
      ],
      [
        15,
        15,
        "Une forêt touffue, remplie d’une faune qui a survécu."
      ],
      [
        16,
        16,
        "Une base militaire. Abandonnée."
      ],
      [
        21,
        21,
        "Des collines ou des montagnes escarpées. Des pumas affamés, voire un carcajou."
      ],
      [
        22,
        22,
        "Un avion écrasé. La porte du cockpit est verrouillée, et les pilotes morts sont coincés dans leur fauteuil par leur ceinture de sécurité."
      ],
      [
        23,
        23,
        "Un champ de mines. Les pancartes d’avertissement ont disparu. Un résultat de 1 ou 2 sur un dé de chance signifie que le meneur du groupe parvient miraculeusement à guider ses camarades à travers les mines. La Puissance de ces dernières s’élève à 8."
      ],
      [
        24,
        24,
        "Des tentes abandonnées dans un bosquet. On y trouve une lettre qui semble adressée à l’un des PJ."
      ],
      [
        25,
        25,
        "Une gorge ou un trou dans lequel les rôdeurs tombent sans pouvoir remonter."
      ],
      [
        26,
        26,
        "Une magnifique prairie. Un cochon commence à hurler, dévoré par des rôdeurs."
      ],
      [
        31,
        31,
        "Un ruisseau dans les collines, que remontent quelques saumons. Un ours habite une caverne près de l’un des méandres."
      ],
      [
        32,
        32,
        "Des buissons épineux. Quelqu’un ou quelque chose s’y trouve coincé."
      ],
      [
        33,
        33,
        "Un magnifique lac, cours d’eau ou étang. Des dizaines de grenouilles."
      ],
      [
        34,
        34,
        "Un manoir délabré, avec des tours et d’étranges statuettes. Un singe habillé. Le propriétaire a été mangé."
      ],
      [
        35,
        35,
        "Une maison de retraite ou un hôpital psychiatrique désolé. Un grand-duc d’Amérique semble épier les PJ."
      ],
      [
        36,
        36,
        "Des cratères de bombe. Des asticots dans des cadavres en putréfaction."
      ],
      [
        41,
        41,
        "Une végétation très dense. Une renarde et ses renardeaux."
      ],
      [
        42,
        42,
        "Un pavillon de chasse complètement mangé par la végétation. Des lucioles partout."
      ],
      [
        43,
        43,
        "Quelqu’un a essayé d’éviter les rôdeurs en reliant les cimes des arbres avec des cordes."
      ],
      [
        44,
        44,
        "Des voitures calcinées le long de l’autoroute."
      ],
      [
        45,
        45,
        "Un rôdeur coincé dans un piège à ours."
      ],
      [
        46,
        46,
        "Un talus utilisé par des survivalistes pour s’entraîner au tir, avant l’épidémie. Ils n’ont pas survécu."
      ],
      [
        51,
        51,
        "D’énormes rochers. Soit ils bloquent le passage, soit ils ne vont pas tarder à le faire."
      ],
      [
        52,
        52,
        "Un bosquet de plantes ratatinées avec des baies, des pommes, des champignons et d’autres plantes comestibles (une ration)."
      ],
      [
        53,
        53,
        "Une équipe de journalistes télé submergée, avec son fourgon, au milieu de la forêt."
      ],
      [
        54,
        54,
        "Des sables mouvants ou une boue profonde."
      ],
      [
        55,
        55,
        "Un grand étang entouré de hautes fougères. Des alligators ou des anguilles profitent du couvert."
      ],
      [
        56,
        56,
        "Un feu de camp abandonné. Le sol à proximité a été balayé et les braises sont encore chaudes."
      ],
      [
        61,
        61,
        "Deux vélos tout-terrain en parfait état de marche posés contre un poteau de clôture."
      ],
      [
        62,
        62,
        "Une cabane dans un arbre, avec une couverture, un pistolet de détresse et une fusée."
      ],
      [
        63,
        63,
        "Des têtes décapitées plantées sur des piques le long d’une crête. Elles mordent encore l’air."
      ],
      [
        64,
        64,
        "Un massif de plantes desséchées."
      ],
      [
        65,
        65,
        "Des plantes grimpantes recouvrent tout."
      ],
      [
        66,
        66,
        "Un animal hurle de douleur, mais impossible de le trouver."
      ]
    ]
  ],
  [
    "Salles vides (D66)",
    "p. 143–144",
    "1d6 * 10 + 1d6",
    [
      [
        11,
        11,
        "Sanctuaire consacré à la mort et à la destruction."
      ],
      [
        12,
        12,
        "Plusieurs rôdeurs vaincus."
      ],
      [
        13,
        13,
        "Biens de valeur volés : montres, colliers, bagues en or, portefeuilles…"
      ],
      [
        14,
        14,
        "Gentils chatons."
      ],
      [
        15,
        15,
        "Bouilloire en train de chauffer dans une cheminée."
      ],
      [
        16,
        16,
        "Écrit sur le mur : « Le soleil les brûlera tous. Je suis le soleil. »"
      ],
      [
        21,
        21,
        "Un bébé, affamé et malade."
      ],
      [
        22,
        22,
        "Rôdeur pendu au plafond."
      ],
      [
        23,
        23,
        "Pièce cachée contenant une collection de morceaux de rôdeur préservés dans des bocaux."
      ],
      [
        24,
        24,
        "Murs couverts d’instructions de survie dessinées ou écrites."
      ],
      [
        25,
        25,
        "Dégâts des eaux au sol et sur le plafond, dangereux d’y pénétrer."
      ],
      [
        26,
        26,
        "Écrit sur le mur : « Sortez ou crevez. Dernier avertissement. »"
      ],
      [
        31,
        31,
        "Tentes vides et sacs à dos."
      ],
      [
        32,
        32,
        "Signes d’une fusillade mortelle."
      ],
      [
        33,
        33,
        "Piège de lances, rôdeur pris sur l’une d’elles."
      ],
      [
        34,
        34,
        "Berceau contenant une bouteille d’un liquide vert à moitié pleine."
      ],
      [
        35,
        35,
        "Mobilier entassé pour bloquer les rôdeurs."
      ],
      [
        36,
        36,
        "Écrit sur le mur : « Plus d’espoir, plus d’espoir, plus d’espoir. »"
      ],
      [
        41,
        41,
        "Rôdeur enchaîné à un lit, signes d’un suicide raté."
      ],
      [
        42,
        42,
        "Des rats. Des cafards. D’autres bestioles rampantes."
      ],
      [
        43,
        43,
        "Buissons poussant à l’intérieur, soleil et eau pénétrant par une fissure dans le toit."
      ],
      [
        44,
        44,
        "Tas de mégots devant une chaise. Odeur d’eau de Cologne."
      ],
      [
        45,
        45,
        "Plusieurs cartes au sol, avec des lieux marqués à l’encre de Chine."
      ],
      [
        46,
        46,
        "Écrit sur le mur : « L’infection, c’est dans votre tête : les morts que vous voyez sont vivants ! »"
      ],
      [
        51,
        51,
        "Trou d’explosion dans le mur."
      ],
      [
        52,
        52,
        "Sac à dos vide au milieu de la pièce, sang séché sur un mur."
      ],
      [
        53,
        53,
        "Entrées barricadées, échiquier sur une table. Noirs sur le point de gagner."
      ],
      [
        54,
        54,
        "Plusieurs animaux empaillés."
      ],
      [
        55,
        55,
        "Toute carbonisée, cendre noir et gris."
      ],
      [
        56,
        56,
        "Écrit sur le mur : « Retrouve-moi où tu sais. »"
      ],
      [
        61,
        61,
        "Rôdeurs morts positionnés de sorte à tracer un pentagramme sur le sol."
      ],
      [
        62,
        62,
        "Laboratoire miniature où l’on a conduit des expériences sur le sang humain."
      ],
      [
        63,
        63,
        "Journal d’un certain Mike, qui parle de l’épidémie et de tout ce qui s’est passé ensuite, jusqu’à hier."
      ],
      [
        64,
        64,
        "Alambic de fortune brisé."
      ],
      [
        65,
        65,
        "Sacs à dos cloués au mur, tâchés de sang et sales."
      ],
      [
        66,
        66,
        "Écrit sur le mur : « Venez au Nid, on assure la sécurité. Construisons un nouveau monde ! »"
      ]
    ]
  ]
];
const pack=game.packs.get("world.twd-tables");
if(!pack) return ui.notifications.error("Créer d'abord le compendium Tables de tirage.");
if(pack.locked) await pack.configure({locked:false});
let folder=pack.folders.find(f=>f.name==="Exploration et fouilles" && !f.folder);
if(!folder) folder=await foundry.documents.Folder.implementation.create({name:"Exploration et fouilles",type:"RollTable",folder:null},{pack:pack.collection});
const old=await pack.getDocuments(), create=[];
for(const [i,[name,page,formula,rows]] of source.entries()){
 const id="TWDTableEX"+String(i+1).padStart(6,"0");
 if(old.some(t=>t.id===id && t.name!==name)) throw new Error("Collision : "+name);
 if(old.some(t=>t.id===id || t.name===name)) continue;
 const results=rows.map(([lo,hi,label])=>({type:"text",name:lo+" — "+label,description:"",range:[lo,hi],weight:1,drawn:false}));
 create.push({_id:id,name,folder:folder.id,description:"Livre de règles, "+page+".",formula,replacement:true,displayRoll:true,results,img:"icons/svg/d20.svg"});
}
if(create.length) await CONFIG.RollTable.documentClass.createDocuments(create,{pack:pack.collection,keepId:true});
ui.compendium.render(true);pack.render(true);
ui.notifications.info("Exploration : "+create.length+" table(s) ajoutée(s).");

