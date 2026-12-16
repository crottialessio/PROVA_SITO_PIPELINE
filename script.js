// Legge i dati da data.js e disegna sondaggio e guestbook.
function mostraVoti() {
  var totale = DATI.voti[0] + DATI.voti[1] + DATI.voti[2];
  var html = "";
  for (var i = 0; i < 3; i++) {
    var perc = Math.round(DATI.voti[i] * 100 / totale);
    html += "<p>" + DATI.nomi[i] + ": " + perc + "% (" + DATI.voti[i] + " voti)</p>" +
      '<div class="barra"><div style="width:' + perc + "%;background:" + DATI.colori[i] + '"></div></div>';
  }
  document.getElementById("risultati").innerHTML = html;
}

function vota() {
  var scelta = document.querySelector("input[name=voto]:checked");
  if (!scelta) { alert("Scegli un’opzione!"); return; }
  DATI.voti[scelta.value]++;
  mostraVoti();
}

function mostraCommenti() {
  var box = document.getElementById("commenti");
  box.innerHTML = "";
  DATI.commenti.forEach(function (c) {
    var div = document.createElement("div");
    div.className = "commento " + c.tipo;
    div.innerHTML = "<b></b>";
    div.firstChild.textContent = c.nome + " (" + c.citta + ")";
    div.appendChild(document.createTextNode(c.testo));
    box.appendChild(div);
  });
}

function scrivi() {
  var nome = document.getElementById("nome").value;
  var msg = document.getElementById("msg").value;
  if (nome == "" || msg == "") { alert("Scrivi nickname e messaggio!"); return; }
  DATI.commenti.push({
    tipo: document.getElementById("pos").value,
    nome: nome,
    citta: document.getElementById("citta").value || "Internet",
    testo: msg
  });
  document.getElementById("msg").value = "";
  mostraCommenti();
}

mostraVoti();
mostraCommenti();
