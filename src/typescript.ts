//ricreare le logiche della to-do-list creata con l'array

//type union , creazione di oggetto di stringhe
type GenereVideogioco = "azione" | "avventura" | "rpg" | "gacha" | "sportivo";

//creazione interfaccia
interface videogioco {
    id: number,
    titolo: string,
    genere: GenereVideogioco, //variabile che consente di poter avere più attirbuti
    status: boolean,
}

let videogiochi: videogioco[] = [];

//input
const inputNuovoGioco = document.getElementById("inputNuovoGioco") as HTMLInputElement;
const inputGenere = document.getElementById("inputGenere") as HTMLSelectElement;
const inputStatus = document.getElementById("inputStatus") as HTMLSelectElement;

//bottoni
const aggiungiGioco = document.getElementById("aggiungiGioco") as HTMLButtonElement;
const rimuoviGame = document.querySelectorAll<HTMLButtonElement>(".rimuoviGiocoBtn"); // Se vuoi creare un bottone “Elimina” per ogni riga della tabella, devi usare una classe, non un ID.

//da definire
const tastoRicerca = document.getElementById("tastoRicerca") as HTMLButtonElement;


//
const tBody = document.createElement("tbody");

//function  bottoni e tasto cerca event listeners e creazione token, 

function aggiungiVideogioco(): void {

    const valore = inputNuovoGioco.value;
    const genere = inputGenere.value;
    const status = inputStatus.value === "true";

    if (
        genere === "azione" ||
        genere === "avventura" ||
        genere === "rpg" ||
        genere === "gacha" ||
        genere === "sportivo"
    ) {
        const newGame: videogioco = {
            id: videogiochi.length + 1,
            titolo: valore,
            genere: genere as GenereVideogioco,
            status: status
        };

        videogiochi.push(newGame); //aggiunta dell'oggetto all'array videogiochi

        // aggiornaTabella();
    }
}


aggiungiGioco.addEventListener("click", () => {

    aggiungiVideogioco();
})

function rimuoviGioco(id: number): void {
    const trovaID = videogiochi.findIndex(gioco => gioco.id === id);
    if (trovaID !== -1) {
        videogiochi.splice(trovaID, 1);
        console.log("Gioco rimosso:", id);
        // aggiornaTabella();
    }
}

rimuoviGame.forEach((btn) => {
    btn.addEventListener("click", () => {
        // Recupera l'id dal bottone
        const id = Number(btn.dataset.id);

        // Trova l'indice del gioco nell'array
        const trovaID = videogiochi.findIndex(gioco => gioco.id === id);

        if (trovaID !== -1) {
            videogiochi.splice(trovaID, 1); // rimuove il gioco

            // aggiornaTabella();
        }
    });
});

function cancellaTutto(): void {

    videogiochi.slice(0, videogiochi.length) //cancella ogni indice dell'array partendo dallo 0

}


function aggiornaTabella(): void {
    tBody.innerHTML = "";

    for (let i = 0; i < videogiochi.length; i++) {
        const gioco = videogiochi[i];
        if (!gioco) continue; // sicurezza TS

        const riga = document.createElement("tr");

        const cellaIndice = document.createElement("td");
        cellaIndice.textContent = String(gioco.id);

        const cellaTitolo = document.createElement("td");
        cellaTitolo.textContent = gioco.titolo;

        const cellaGenere = document.createElement("td");
        cellaGenere.textContent = gioco.genere;

        const cellaStatus = document.createElement("td");
        cellaStatus.textContent = gioco.status ? "giocato" : "non giocato";

        // Bottone Rimuovi
        const rimuoviTasto = document.createElement("button");
        rimuoviTasto.innerText = "rimuovi";
        rimuoviTasto.addEventListener("click", () => {
            rimuoviGioco(gioco.id);
        });

        // Bottone Cambia Status
        const cellaCambiaStatus = document.createElement("td");
        const cambiaStatus = document.createElement("button");
        cambiaStatus.innerText = "cambia Status";
        cambiaStatus.addEventListener("click", () => {
            gioco.status = !gioco.status;
            aggiornaTabella();
        });


        // Bottone Cancella Tutto
        const cancellaTuttoBtn = document.createElement("button");
        cancellaTuttoBtn.innerText = "Cancella Tutto";
        cancellaTuttoBtn.addEventListener("click", () => {
            cancellaTutto(); // richiama la funzione già definita
            aggiornaTabella(); // aggiorna la tabella vuota
        });

        const BottoneCompletato = document.createElement("button");
        BottoneCompletato.innerText = "set tutto come completato";
        BottoneCompletato.addEventListener("click" , () => {

            for (let i=0 ; i<videogiochi.length ; i++ ) {

                if(!gioco.status) {

                    gioco.status = true; 
                }
            }
            aggiornaTabella();
        })
        

        // Appendo le celle alla riga
        riga.appendChild(cellaIndice);
        riga.appendChild(cellaTitolo);
        riga.appendChild(cellaGenere);
        riga.appendChild(cellaStatus);
        riga.appendChild(rimuoviTasto);
        riga.appendChild(cellaCambiaStatus);
        cellaCambiaStatus.appendChild(cambiaStatus);


        // Appendo la riga al tbody
        tBody.appendChild(riga);
    }

    // Inserisce il tbody nella tabella esistente nel DOM
    const tabellaDOM = document.getElementById("tabella") as HTMLTableElement;
    tabellaDOM.innerHTML = "";
    tabellaDOM.appendChild(tBody);
}

// ===================== TOKEN =====================
function creaToken(): string {
    // genera un numero casuale tra 100000 e 999999 come token
    const token = Math.floor(Math.random() * 900000) + 100000;
    return token.toString();
}

// ===================== FUNZIONE AGGIORNA TAB CON ARRAY FILTRATO =====================
function aggiornaTabellaConArray(arrayDaMostrare: videogioco[]): void {
    tBody.innerHTML = "";

    for (let i = 0; i < arrayDaMostrare.length; i++) {
        const gioco = arrayDaMostrare[i];
        if (!gioco) continue;

        const riga = document.createElement("tr");

        const cellaIndice = document.createElement("td");
        cellaIndice.textContent = String(gioco.id);

        const cellaTitolo = document.createElement("td");
        cellaTitolo.textContent = gioco.titolo;

        const cellaGenere = document.createElement("td");
        cellaGenere.textContent = gioco.genere;

        const cellaStatus = document.createElement("td");
        cellaStatus.textContent = gioco.status ? "giocato" : "non giocato";

        riga.appendChild(cellaIndice);
        riga.appendChild(cellaTitolo);
        riga.appendChild(cellaGenere);
        riga.appendChild(cellaStatus);

        tBody.appendChild(riga);
    }

    const tabellaDOM = document.getElementById("tabella") as HTMLTableElement;
    tabellaDOM.innerHTML = "";
    tabellaDOM.appendChild(tBody);
}

// ===================== EVENT LISTENER TASTO RICERCA =====================
const inputRicerca = document.getElementById("inputRicerca") as HTMLInputElement;

tastoRicerca.addEventListener("click", () => {
    const testoRicerca = inputRicerca.value.toLowerCase(); // prendi il testo e rendilo minuscolo
    const token = creaToken(); // creo il token ogni volta che si clicca

    console.log("Token ricerca:", token); // log del token per debug

    const risultati: videogioco[] = [];

    for (let i = 0; i < videogiochi.length; i++) {
    const gioco = videogiochi[i];
    if (!gioco) continue; // sicurezza TS, salta se undefined o null

    if (gioco.titolo.toLowerCase().includes(testoRicerca)) {
        risultati.push(gioco);
    }
}

    // Aggiorna la tabella con i risultati
    aggiornaTabellaConArray(risultati);
});
