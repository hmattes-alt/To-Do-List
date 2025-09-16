
function ArrayMode() {
  
  //bottone che rimane anche dopo averlo premuto
  const content = document.getElementById("arrayContainer");

  // sostituisco il bottone con form + tabella
  content.innerHTML = `
    <div id="arrayModeContainer">

      <div class="taccquino">

        <div class="clip-graffetta_sinistra">
          <img src="paperclip.svg" class="graffetta">
        </div>

          <div class="clip-graffetta_destra">
            <img src="paperclip.svg" class="graffetta">
           </div>

             <div class="legno">

              <input type="text" placeholer="inserisci gioco/genere" id="barraRicercaGiocoArray">
              <button id="ricercaGiocoArray"> cerca gioco o genere </button>

            

                <h3>Inserisci i dati:</h3>
                <input type="text" placeholder="Titolo" id="inserire_Gioco">

                <div class="radio-group">
                  <label><input type="radio" name="genere" value="Azione"> Azione</label>
                  <label><input type="radio" name="genere" value="GDR occidentale"> GDR occidentale</label>
                  <label><input type="radio" name="genere" value="JRPG"> JRPG</label>
                  <label><input type="radio" name="genere" value="Sportivo"> Sportivo</label>
                  <label><input type="radio" name="genere" value="Gacha"> Gacha</label>
                </div>

                <div class="status-group">
                  <label><input type="radio" name="status" value="giocato"> Giocato</label>
                  <label><input type="radio" name="status" value="non giocato"> Non giocato</label>
                </div>

                <button id="btnAddGame">Salva Gioco</button>

      </div>
      <table>
        <thead>
          <tr>
            <th>Index</th>
            <th>Titolo</th>
            <th>Genere</th>
            <th>Status</th>
            <th>Azioni</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
      </div>
    </div>
  `;

  // Array dei giochi
  let videogiochi = [];
  let generiAdded = [];
  let statusAdded = [];

  // riferimenti DOM
  const aggiugiGiocoArray = document.getElementById("btnAddGame");
  const input = document.getElementById("inserire_Gioco");
  const tbody = document.querySelector("table tbody");
  const casellaRicerca = document.getElementById("barraRicercaGiocoArray");
  const bottonecerca = document.getElementById("ricercaGiocoArray");

  // Caricamento da localStorage
  const datiSalvati = localStorage.getItem("DatiSalvati");
  if (datiSalvati) {
    const data = JSON.parse(datiSalvati);
    videogiochi = data.videogiochi || [];
    generiAdded = data.generiAdded || [];
    statusAdded = data.statusAdded || [];
  }

  function salvaSuStorage() {
    localStorage.setItem(
      "DatiSalvati",
      JSON.stringify({ videogiochi, generiAdded, statusAdded })
    );
  }

  function aggiornaTabellaArray() {
    tbody.innerHTML = "";
    if (videogiochi.length === 0) {
      const riga = document.createElement("tr");
      const cella = document.createElement("td");
      cella.setAttribute("colspan", "5");
      cella.textContent = "Nessun gioco disponibile";
      riga.appendChild(cella);
      tbody.appendChild(riga);
      return;
    }

    videogiochi.forEach((gioco, i) => {
      const riga = document.createElement("tr");
      riga.innerHTML = `
        <td>${i}</td>
        <td>${gioco}</td>
        <td>${generiAdded[i]}</td>
        <td>${statusAdded[i]}</td>
        <td>
          <button class="statusBtn">Cambia</button>
          <button class="removeBtn">X</button>
        </td>
      `;
      tbody.appendChild(riga);

      // bottone cambia status
      riga.querySelector(".statusBtn").addEventListener("click", () => {
        statusAdded[i] =
          statusAdded[i] === "giocato" ? "non giocato" : "giocato";
        salvaSuStorage();
        aggiornaTabellaArray();
      });

      // bottone elimina
      riga.querySelector(".removeBtn").addEventListener("click", () => {
        if (confirm("Sei sicuro di voler rimuovere il gioco?")) {
          videogiochi.splice(i, 1);
          generiAdded.splice(i, 1);
          statusAdded.splice(i, 1);
          salvaSuStorage();
          aggiornaTabellaArray();
        }
      });
    });
  }

  // stampa iniziale
  aggiornaTabellaArray();

  // aggiunta gioco
  aggiugiGiocoArray.addEventListener("click", () => {
    const titolo = input.value.trim();
    const genere = document.querySelector('input[name="genere"]:checked')?.value;
    const status = document.querySelector('input[name="status"]:checked')?.value;

    if (!titolo || !genere || !status) {
      alert("Compila tutti i campi!");
      return;
    }

    videogiochi.push(titolo);
    generiAdded.push(genere);
    statusAdded.push(status);

    salvaSuStorage();
    aggiornaTabellaArray();

    input.value = "";
    document.querySelector('input[name="genere"]:checked').checked = false;
    document.querySelector('input[name="status"]:checked').checked = false;
  });

  bottonecerca.addEventListener("click", () => {
    const query = casellaRicerca.value.trim().toLowerCase();
    if (!query) return;

    tbody.innerHTML = "";

    // Creiamo un array con gli indici dei giochi che corrispondono alla ricerca
    const risultati = videogiochi
      .map((gioco, i) => {
        // Per ogni gioco, controlliamo se il titolo o il genere contiene la query
        if (
          gioco.toLowerCase().includes(query) ||       // titolo corrisponde
          generiAdded[i].toLowerCase().includes(query) // genere corrisponde
        ) {
          return i;   // se corrisponde, restituiamo l'indice del gioco
        } else {
          return -1;  // se non corrisponde, restituiamo -1
        }
      })
      .filter(i => i !== -1); // rimuoviamo tutti i -1 per avere solo gli indici validi


    if (risultati.length === 0) {
      const riga = document.createElement("tr");
      const cella = document.createElement("td");
      cella.setAttribute("colspan", "5");
      cella.textContent = "Nessun gioco trovato";
      riga.appendChild(cella);
      tbody.appendChild(riga);
      return;
    }

    risultati.forEach((i) => {
      const riga = document.createElement("tr");
      riga.innerHTML = `
        <td>${i}</td>
        <td>${videogiochi[i]}</td>
        <td>${generiAdded[i]}</td>
        <td>${statusAdded[i]}</td>
        <td>
          <button class="statusBtn">Cambia</button>
          <button class="removeBtn">X</button>
        </td>
      `;
      tbody.appendChild(riga);

      riga.querySelector(".statusBtn").addEventListener("click", () => {
        statusAdded[i] =
          statusAdded[i] === "giocato" ? "non giocato" : "giocato";
        salvaSuStorage();
        aggiornaTabellaArray();
      });

      riga.querySelector(".removeBtn").addEventListener("click", () => {
        videogiochi.splice(i, 1);
        generiAdded.splice(i, 1);
        statusAdded.splice(i, 1);
        salvaSuStorage();
        aggiornaTabellaArray();
      });
    });
  });




}

let mostraArray = false;

document.getElementById("switchArrayMode").addEventListener("click", () => {
    const container = document.getElementById("arrayContainer");

    if (mostraArray) {
        container.innerHTML = "";
        mostraArray = false;
    } else {
        ArrayMode();  // qui chiami la funzione manualmente
        mostraArray = true;
    }
});
