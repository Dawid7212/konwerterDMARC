import {Parsowanie} from './obslugaDanych.js';
import {WyswietlanieRaportuGraficznego} from './generowanieRaportu.js';
import { magazyn } from './magazyn.js';


Chart.register(ChartDataLabels);

Dropzone.autoDiscover = false;
export let dropZONE = new Dropzone("#my-form",{
    dictDefaultMessage: "⊕ <br/> Przeciągnij i upuść pliki lub kliknij aby przeglądać",
    url: "/target",
    autoProcessQueue: false,
    acceptedFiles:  ".xml,.zip",
    addRemoveLinks: true,
    dictRemoveFile: "Usuń",
    maxFilesize: 256
});
//document.getElementById('Pliki').addEventListener('change', async function(event) {
document.getElementById('przeslijPliki').addEventListener('click', async ()=>{
    const files = dropZONE.getAcceptedFiles();
    if(files.length < 1){
        alert('Najpierw dodaj pliki!');
        return;
    }
    magazyn.daneRaportow.length = 0;
    magazyn.daneRekordow.length = 0;
    document.getElementById('poleTestowe').innerHTML = "";
    let numerPliku =1;
    let testArchiwum =0;
    //let wszystkiePliki = Array.from(event.target.files);

    //files.forEach( file => {
    const plikiPrzetworzone = files.map(file =>{
        const nazwaPliku=file.name.toLowerCase();
            if (nazwaPliku.endsWith('.xml')){
                    return new Promise(resolve => {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const zawartoscPliku = e.target.result; 
                        Parsowanie(zawartoscPliku, nazwaPliku, numerPliku);
                        numerPliku++;
                        resolve();
                    };
                    reader.readAsText(file); 
                });
            }
            else if (nazwaPliku.endsWith('.zip')){
                return new Promise(resolve => {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        JSZip.loadAsync(e.target.result).then(function(zip) {
                            const poczekalniaPromisowZIP = [];
                            zip.forEach(function (sciezka, wypakowanyPlik) {
                                if (wypakowanyPlik.name.toLowerCase().endsWith('.xml')) {
                                    testArchiwum++;
                                    poczekalniaPromisowZIP.push(
                                        wypakowanyPlik.async('string').then(function(zawartoscPliku2) {
                                            Parsowanie(zawartoscPliku2, wypakowanyPlik.name, numerPliku);
                                            numerPliku++;
                                        })
                                    );
                                }
                            });
                            Promise.all(poczekalniaPromisowZIP).then(resolve);
                        });
                    };
                    reader.readAsArrayBuffer(file);
                });
            }
            else{
                tekstNaStronie = document.getElementById("poleTestowe");
                tekstNaStronie.innerHTML +="napotkano plik o nieprawidłowym rozszerzeniu : "+nazwaPliku+"<br/>";
                return Promise.resolve();
            }                    
        });
        await Promise.all(plikiPrzetworzone );
        if(magazyn.daneRaportow.length > 0){
            //WyswietlanieTekstowe();
            WyswietlanieRaportuGraficznego();
            //WyswietlanieTekstowe([daneRaportow[0]]);
        }
        //else if(numerPliku > 1 && !czypliktoXML){
        //    alert("Wprowadzono plik xml inny niż raport DMARC!");
        //}
        else{
            alert("Wprowadzono pliki niezawierające raportów dmarc !");
        }
        
});





//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
