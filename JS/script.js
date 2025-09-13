/*Il programma dovrà chiedere all'utente il numero di chilometri che vuole percorrere e l'età del passeggero.
Sulla base di queste informazioni dovrà calcolare il prezzo totale del viaggio, secondo queste regole:
il prezzo del biglietto è definito in base ai km (0.21 € al km) 
va applicato uno sconto del 20% per i minorenni
va applicato uno sconto del 40% per gli over 65.
L'output del prezzo finale va stampato in forma umana (con massimo due decimali, per indicare centesimi sul prezzo). 
Questo richiederà un minimo di ricerca.

Prima di scrivere il codice impostate il ragionamento nei commenti!

Bonus:
Applicare de controlli sull'input dell'utente */

/* prompt utente */
const numeroKmStr = prompt("Dammi il numero dei Km");
const etaStr = prompt("Dimmi la tua età");

if (isNaN(numeroKmStr) || isNaN(etaStr)) {
    console.log("Inserisci un numero! Ricarica la pagina!");
} else {
    const numeroKm = parseInt(numeroKmStr);
    const eta = parseInt(etaStr);

    /*scope */
    let message = ""


    /*dati*/
    const costoKm = 0.21
    const scontoMin = 20
    const scontoOver = 40
    let prezzoFinale

    /*calcolo prezzo biglietto*/
    const prezzoBiglietto = numeroKm * costoKm

    /*condizionale*/
    if (eta < 18) {
        prezzoFinale = prezzoBiglietto - (prezzoBiglietto * scontoMin / 100);
    } else if (eta >= 65) {
        prezzoFinale = prezzoBiglietto - (prezzoBiglietto * scontoOver / 100);
    } else if (eta > 18 && eta < 65) {
        prezzoFinale = prezzoBiglietto;
    }

    /*prezzo con decimali*/
    const prezzoFinaleCorretto = prezzoFinale.toFixed(2);

    /*output*/
    message = `Il prezzo del Biglietto è di ${prezzoFinaleCorretto}€`;
    console.log(message);
}