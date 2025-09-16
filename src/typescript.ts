


type GenereVideogioco = "azione" | "avventura" | "rpg" | "gacha" | "sportivo";


interface videogioco {
    id: number,
    titolo: string,
    genere: GenereVideogioco, 
    status: boolean,
}

let videogiochi: videogioco[] = [];


const inputNuovoGioco = document.getElementById("inputNuovoGioco") as HTMLInputElement;
const inputGenere = document.getElementById("inputGenere") as HTMLSelectElement;
const inputStatus = document.getElementById("inputStatus") as HTMLSelectElement;


const aggiungiGioco = document.getElementById("aggiungiGioco") as HTMLButtonElement;
const rimuoviGame = document.querySelectorAll<HTMLButtonElement>(".rimuoviGiocoBtn");


const tastoRicerca = document.getElementById("tastoRicerca") as HTMLButtonElement;



const tBody = document.createElement("tbody");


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

        videogiochi.push(newGame); 

        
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
       
    }
}

rimuoviGame.forEach((btn) => {
    btn.addEventListener("click", () => {
        
        const id = Number(btn.dataset.id);

       
        const trovaID = videogiochi.findIndex(gioco => gioco.id === id);

        if (trovaID !== -1) {
            videogiochi.splice(trovaID, 1); 

            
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

        
        const rimuoviTasto = document.createElement("button");
        rimuoviTasto.innerText = "rimuovi";
        rimuoviTasto.addEventListener("click", () => {
            rimuoviGioco(gioco.id);
        });

        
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
            cancellaTutto(); 
            aggiornaTabella(); 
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
        

        
        riga.appendChild(cellaIndice);
        riga.appendChild(cellaTitolo);
        riga.appendChild(cellaGenere);
        riga.appendChild(cellaStatus);
        riga.appendChild(rimuoviTasto);
        riga.appendChild(cellaCambiaStatus);
        cellaCambiaStatus.appendChild(cambiaStatus);


        
        tBody.appendChild(riga);
    }

   
    const tabellaDOM = document.getElementById("tabella") as HTMLTableElement;
    tabellaDOM.innerHTML = "";
    tabellaDOM.appendChild(tBody);
}

// ===================== TOKEN =====================
function creaToken(): string {
    
    const token = Math.floor(Math.random() * 900000) + 100000;
    return token.toString();
}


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


const inputRicerca = document.getElementById("inputRicerca") as HTMLInputElement;

tastoRicerca.addEventListener("click", () => {
    const testoRicerca = inputRicerca.value.toLowerCase(); 
    const token = creaToken(); 

    console.log("Token ricerca:", token); 

    const risultati: videogioco[] = [];

    for (let i = 0; i < videogiochi.length; i++) {
    const gioco = videogiochi[i];
    if (!gioco) continue; 

    if (gioco.titolo.toLowerCase().includes(testoRicerca)) {
        risultati.push(gioco);
    }
}

    
    aggiornaTabellaConArray(risultati);
});
