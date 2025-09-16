document.addEventListener("DOMContentLoaded", function() {
    const arrayContainer = document.getElementById("arrayContainer");
    const switchArrayMode = document.getElementById("switchArrayMode");

    let videogiochi = [];
    let arrayModeVisible = false;


    // Carico subito i dati salvati
    caricaVideogiochi();

    switchArrayMode.addEventListener("click", function () {
        arrayModeVisible = !arrayModeVisible;
        if (arrayModeVisible) {
            mostraArrayMode();
            arrayContainer.style.display = "block"; // mostra container
        } else {
            arrayContainer.innerHTML = "";
            arrayContainer.style.display = "none";  // nascondi container
        }
    });

    function mostraArrayMode() {
        arrayContainer.innerHTML = `
            <div class="controls">
                <input type="text" id="inputNuovoGioco" placeholder="Inserisci nuovo gioco">
                <select id="inputGenere">
                    <option value="azione">Azione</option>
                    <option value="avventura">Avventura</option>
                    <option value="rpg">RPG</option>
                    <option value="gacha">Gacha</option>
                    <option value="sportivo">Sportivo</option>
                </select>
                <select id="inputStatus">
                    <option value="true">Giocato</option>
                    <option value="false">Non giocato</option>
                </select>
                <button id="aggiungiGioco">Aggiungi Gioco</button>
                <button id="cancellaTuttoBtn">Cancella Tutto</button>
                <button id="aggiungiFake">Aggiungi Fake Todo</button>
                <button id="tuttoCompletatoBtn">Set Tutto Completato</button>
                <input type="text" id="inputRicerca" placeholder="Cerca per titolo">
                <button id="tastoRicerca">Cerca</button>
            </div>
            <table id="tabella"></table>
        `;

        const aggiungiGioco = document.getElementById("aggiungiGioco");
        const cancellaTuttoBtn = document.getElementById("cancellaTuttoBtn");
        const tuttoCompletatoBtn = document.getElementById("tuttoCompletatoBtn");
        const tastoRicerca = document.getElementById("tastoRicerca");
        const inputRicerca = document.getElementById("inputRicerca");
        const aggiungiFakeBtn = document.getElementById("aggiungiFake");

        aggiungiGioco.addEventListener("click", function() {
            aggiungiVideogioco();
            aggiornaTabella();
        });

        cancellaTuttoBtn.addEventListener("click", function() {
            cancellaTutto();
            aggiornaTabella();
        });

        tuttoCompletatoBtn.addEventListener("click", function() {
            tuttoCompletato();
            aggiornaTabella();
        });

        tastoRicerca.addEventListener("click", function() {
            const testoRicerca = inputRicerca.value.toLowerCase();
            const risultati = videogiochi.filter(gioco =>
                gioco.titolo.toLowerCase().includes(testoRicerca) ||
                gioco.genere.toLowerCase().includes(testoRicerca)
            );
            aggiornaTabellaConArray(risultati);
        });

        // Ricarico tabella con i dati già salvati
        aggiornaTabella();


        aggiungiFakeBtn.addEventListener("click", function () {
            aggiungiFakeTodo(); // qui si usa la Promise
        });
    }

    function salvaVideogiochi() {
        localStorage.setItem("datiSalvati", JSON.stringify(videogiochi));
    }

    function caricaVideogiochi() {
        const dati = localStorage.getItem("datiSalvati");
        if (dati) {
            videogiochi = JSON.parse(dati);
        }
    }

    function aggiungiVideogioco() {
        const titolo = document.getElementById("inputNuovoGioco").value;
        const genere = document.getElementById("inputGenere").value;
        const status = document.getElementById("inputStatus").value === "true";

        videogiochi.push({
            id: Date.now(),
            titolo: titolo,
            genere: genere,
            status: status
        });

        salvaVideogiochi();
    }

    function cancellaTutto() {
        videogiochi = [];
        salvaVideogiochi();
    }

    function tuttoCompletato() {
        videogiochi.forEach(gioco => gioco.status = true);
        salvaVideogiochi();
    }

    function aggiornaTabella() {
        aggiornaTabellaConArray(videogiochi);
    }


    //function aggiorna tabella

    function aggiornaTabellaConArray(array) {
    const tabellaDOM = document.getElementById("tabella");
    tabellaDOM.innerHTML = "";

    // Intestazione
    const tHead = document.createElement("thead");
    tHead.innerHTML = `
        <tr>
            <th>ID</th>
            <th>Titolo</th>
            <th>Genere</th>
            <th>Status</th>
            <th>Azioni</th>
        </tr>
    `;

    const tBody = document.createElement("tbody");

    for (let gioco of array) {
        const riga = document.createElement("tr");

        // Status con pallino
        const statusHtml = gioco.status
            ? `<div class="status-dot status-completato"><span></span>Completato</div>`
            : `<div class="status-dot status-noncompletato"><span></span>Non completato</div>`;

        riga.innerHTML = `
            <td>${gioco.id}</td>
            <td>${gioco.titolo}</td>
            <td>${gioco.genere}</td>
            <td>${statusHtml}</td>
            <td class="action-buttons">
                <button class="toggle-btn">Toggle Status</button>
                <button class="delete-btn">Elimina</button>
            </td>
        `;

        // Event listener dei bottoni
        const toggleBtn = riga.querySelector(".toggle-btn");
        const deleteBtn = riga.querySelector(".delete-btn");

        toggleBtn.addEventListener("click", () => {
            gioco.status = !gioco.status;
            salvaVideogiochi();
            aggiornaTabella();
        });

        deleteBtn.addEventListener("click", () => {
            videogiochi = videogiochi.filter(g => g.id !== gioco.id);
            salvaVideogiochi();
            aggiornaTabella();
        });

        tBody.appendChild(riga);
    }

    tabellaDOM.appendChild(tHead);
    tabellaDOM.appendChild(tBody);
}

        function aggiungiFakeTodo() {
            return fetch('https://jsonplaceholder.typicode.com/todos?_limit=1') // prendiamo solo un todo
                .then(response => {
                    if (!response.ok) throw new Error("Errore nella richiesta");
                    return response.json();
                })
                .then(data => {
                    // data è un array di oggetti
                    const todo = data[0];

                    // aggiungiamo il todo come "gioco" nel nostro array
                    videogiochi.push({
                        id: Date.now(),
                        titolo: todo.title,
                        genere: "fake",
                        status: todo.completed
                    });

                    salvaVideogiochi();
                    aggiornaTabella();
                })
                .catch(error => console.error("Errore nel fetch:", error));
        }



  }




);

