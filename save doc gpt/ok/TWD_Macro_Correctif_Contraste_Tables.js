// TWD — Correctif de contraste des tables de tirage (session courante).
const id="twd-rolltable-contrast";
let style=document.getElementById(id);
if(!style){
  style=document.createElement("style");
  style.id=id;
  document.head.appendChild(style);
}
style.textContent=`
.roll-table-sheet table[data-results] > tbody > tr > td.details,
.roll-table-sheet table[data-results] > tbody > tr > td.details > strong.name,
.roll-table-sheet table[data-results] > tbody > tr > td.details > .description,
.roll-table-sheet table[data-results] > tbody > tr > td.details > .description p {
  color: #29252b !important;
  -webkit-text-fill-color: #29252b !important;
}
.roll-table-sheet table[data-results] > tbody > tr > td.details a {
  color: #802d3b !important;
  -webkit-text-fill-color: #802d3b !important;
}
`;
ui.notifications.info("Contraste des tables de tirage corrigé pour cette session.");

