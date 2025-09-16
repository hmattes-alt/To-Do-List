function mapMode() {

    const container = document.getElementById("mapContainer");

    
    container.innerHTML = `
        <div class="Mappa_container">
            <input type="text" id="barraMap" placeholder="Cerca gioco/genere">
            <button id="btnCercaMap">Cerca</button>

            <h3>Inserisci Gioco</h3>
            <input type="text" id="inserireGiocoMap" placeholder=" inserisci Titolo o genere">
            <select id="genereSelectMap">
                <option value="Azione">Azione</option>
                <option value="GDR occidentale">GDR occidentale</option>
                <option value="JRPG">JRPG</option>
                <option value="Sportivo">Sportivo</option>
                <option value="Gacha">Gacha</option>
            </select>
            <button id="btnAddGameMap">Aggiungi Gioco</button>
        </div> 
        
            <div id="tableContainerMap"></div>
        
    `;

    const videogiochi = new Map();

    
    const barraMap = container.querySelector("#barraMap");
    const btnCercaMap = container.querySelector("#btnCercaMap");
    const input = container.querySelector("#inserireGiocoMap");
    const selectGenere = container.querySelector("#genereSelectMap");
    const btnAdd = container.querySelector("#btnAddGameMap");

    
    function ricercaMap() {
        const testoScritto = barraMap.value.trim();
        if (!testoScritto) return;

        
        const risultati = Array.from(videogiochi.values()).filter(gioco =>
            gioco.titolo.toLowerCase().includes(testoScritto.toLowerCase()) ||
            gioco.genere.toLowerCase().includes(testoScritto.toLowerCase())
        );

        // Svuota il container della tabella
        const tableContainer = container.querySelector("#tableContainerMap");
        tableContainer.innerHTML = "";

        const table = document.createElement("table");

        
        const header = document.createElement("tr");
        ["ID", "Titolo", "Genere", "Completato", "Azioni"].forEach(h => {
            const th = document.createElement("th");
            th.textContent = h;
            header.appendChild(th);
        });
        table.appendChild(header);

        
        risultati.forEach(gioco => {
            const riga = document.createElement("tr");
            riga.innerHTML = `
                <td>${gioco.id}</td>
                <td>${gioco.titolo}</td>
                <td>${gioco.genere}</td>
                <td>${gioco.completato ? "✔" : "✖"}</td>
                <td></td>
            `;
            table.appendChild(riga);
        });

        tableContainer.appendChild(table);
    }

    
    const datiSalvati = localStorage.getItem('DatiSalvatiMap');
    if (datiSalvati) {
        const parsed = JSON.parse(datiSalvati);
        parsed.forEach(item => videogiochi.set(item.id, item));
    }

    
    const salvaSuStorage = () => {
        localStorage.setItem('DatiSalvatiMap', JSON.stringify([...videogiochi.values()]));
    };

    
    function aggiungiVideogiocoMap(titolo, genere) {
        if (!titolo) return;
        const id = Date.now().toString() + Math.floor(Math.random() * 1000);
        videogiochi.set(id, { id, titolo, genere, completato: false });
        salvaSuStorage();
        renderTable();
    }

    function rimuoviGioco(id) {
        videogiochi.delete(id);
        salvaSuStorage();
        renderTable();
    }

    function toggleCompletato(id) {
        const gioco = videogiochi.get(id);
        if (!gioco) return;
        gioco.completato = !gioco.completato;
        salvaSuStorage();
        renderTable();
    }

    
    function renderTable() {
        const tableContainer = container.querySelector("#tableContainerMap");
        tableContainer.innerHTML = "";

        
        const controls = document.createElement("div");
        ["cancella tutto", "segna come completato", "non completato", "Rimuovi"].forEach(txt => {
            const btn = document.createElement("button");
            btn.textContent = txt;

            if (txt === "cancella tutto")
                btn.onclick = () => { videogiochi.clear(); salvaSuStorage(); renderTable(); };
            if (txt === "segna come completato")
                btn.onclick = () => { for (const g of videogiochi.values()) g.completato = true; salvaSuStorage(); renderTable(); };
            if (txt === "non completato")
                btn.onclick = () => { for (const g of videogiochi.values()) g.completato = false; salvaSuStorage(); renderTable(); };
            if (txt === "rimuovi")
                btn.onclick = () => {
                    for (const [id, g] of [...videogiochi])
                        if (g.completato) videogiochi.delete(id);
                    salvaSuStorage();
                    renderTable();
                };

            controls.appendChild(btn);
        });
        tableContainer.appendChild(controls);

        
        const table = document.createElement("table");

        
        const header = document.createElement("tr");
        ["ID", "Titolo", "Genere", "Completato", "Azioni"].forEach(h => {
            const th = document.createElement("th");
            th.textContent = h;
            header.appendChild(th);
        });
        table.appendChild(header);

        
        for (const [id, gioco] of videogiochi) {
            const riga = document.createElement("tr");
            riga.innerHTML = `
                <td>${id}</td>
                <td>${gioco.titolo}</td>
                <td>${gioco.genere}</td>
                <td><button class="toggleBtn">${gioco.completato ? "✔" : "✖"}</button></td>
                <td><button class="removeBtn">X</button></td>
            `;

            riga.querySelector(".toggleBtn").onclick = () => toggleCompletato(id);
            riga.querySelector(".removeBtn").onclick = () => rimuoviGioco(id);

            table.appendChild(riga);
        }

        tableContainer.appendChild(table);
    }

    
    btnAdd.onclick = () => {
        const titolo = input.value.trim();
        const genere = selectGenere.value;

        if (!titolo) return alert("Inserisci un titolo valido!");
        aggiungiVideogiocoMap(titolo, genere);
        input.value = "";
    };

    btnCercaMap.onclick = ricercaMap;

    
    renderTable();
}


let mapModeVisible = false;

document.getElementById("switchMapMode").addEventListener("click", () => {
    const container = document.getElementById("mapContainer");

    if (mapModeVisible) {
        container.innerHTML = "";
        mapModeVisible = false;
        container.style.display = "none"; 
    } else {
        mapMode();  
        mapModeVisible = true;
        container.style.display = "block"; 
    }
});
