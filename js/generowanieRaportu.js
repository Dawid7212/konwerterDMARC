import { magazyn } from "./magazyn.js";
import {AgregacjaRaportowPolityka , AgregacjaRekordow} from './obslugaDanych.js';
import { dropZONE } from './main.js';


let daneRaportow =magazyn.daneRaportow;
let daneRekordow =magazyn.daneRekordow;
let wykresDomeny = null;
let wykresWynikDMARC = null;
let wykresDKIM = null;
let wykresSPF = null;
let wykresDNI = null;
export function WyswietlanieRaportuGraficznego(){
    const menu = document.getElementById('menuNawigacji');
    const li = document.createElement('li');
    const przyciskResetu = document.createElement('button');
    przyciskResetu.textContent = "Generuj nowy raport";
    przyciskResetu.onclick= function(){
        stronaRaportu.classList.add('hidden');
        stronaStartowa.classList.remove('hidden');
        //stronaRaportu.style.display = 'none';
        //stronaStartowa.style.display = 'block';
        menu.removeChild(li);
        dropZONE.removeAllFiles(true);
    };
    li.appendChild(przyciskResetu);
    menu.appendChild(li);
    stronaStartowa.classList.add('hidden');
    stronaRaportu.classList.remove('hidden');
    //stronaStartowa.style.display = 'none';
    //stronaRaportu.style.display = 'block';


    const poleTestowe = document.getElementById("poleTestowe");
/////////////////////////////////////////////////////////////////////////////////////////////////
///////Wykres zaleznosci domeny do dni
    let sortowaniePoDomenie = {};
    daneRekordow.forEach(rekord =>{
        if(rekord.liczbaWyslanychWiadomosci>0){
            if(!sortowaniePoDomenie[rekord.nazwaDomeny]){
            sortowaniePoDomenie[rekord.nazwaDomeny] =0;
        }
        sortowaniePoDomenie[rekord.nazwaDomeny] += parseInt(rekord.liczbaWyslanychWiadomosci,10);
        }
        
    });

    let etykietki = Object.keys(sortowaniePoDomenie);
    let dane = Object.values(sortowaniePoDomenie);

    let wykres1 = {
        labels: etykietki,
        datasets:[
            {
                label: "LIczba wiadomości wysyłanych wg nazwy domeny",
                data: dane
            }
        ]
    }

    const config1 = {
        type: "bar",
        data: wykres1,
        options:{
            responsive: true,
            plugins:{
                legend:{position: "top"},
                title:{
                    display: true,
                    text:"Liczba wysłanych wiadomości wg domeny"
                }
            }
        }
    };

    const wyk1 = document.getElementById("Wykres1").getContext("2d");
    if(wykresDomeny){
        wykresDomeny.destroy();
    }
    wykresDomeny = new Chart(wyk1, config1);
    
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//WYkres wyniku DMARC

    let sortowaniePoWYnikuDMARC = {};
    daneRekordow.forEach(rekord =>{
        if(rekord.wynikDMARC != ""){
            const wynik = rekord.wynikDMARC;
            if(!sortowaniePoWYnikuDMARC[wynik]){
                sortowaniePoWYnikuDMARC[wynik] =0;
            }
            sortowaniePoWYnikuDMARC[wynik] += parseInt(rekord.liczbaWyslanychWiadomosci, 10);
        }
    });
    let etykietkiWynikDMARC = Object.keys(sortowaniePoWYnikuDMARC);
    let daneWynikDMARC = Object.values(sortowaniePoWYnikuDMARC);

    let wykres2WynikDMARC = {
        labels: etykietkiWynikDMARC,
        datasets:[
            {
                label: "",
                data: daneWynikDMARC
            }
        ]
    }

    const configWYnikDMARC = {
        type: "doughnut",
        data: wykres2WynikDMARC,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                datalabels: {
                    formatter: (value, context) => {
                    let dane = context.chart.data.datasets[0].data;
                        let suma = dane.reduce((a, b) => a + b, 0);
                        let procentowo = (value * 100 / suma).toFixed(0) + "%";
                        return procentowo;
                    },
                    color: "#000",
                    font: {
                        weight: "bold",
                        size: 16
                    }
                },
                legend: { position: "top" },
                title: { display: true, text: "Autoryzacja DMARC" }
            }
        },
    };

    const wykWynikDMARC = document.getElementById("Wykres2").getContext("2d");
    
    if(wykresWynikDMARC){
        wykresWynikDMARC.destroy();
    }
    wykresWynikDMARC = new Chart(wykWynikDMARC, configWYnikDMARC);
    
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//WYkres wyniku DKIM
    let sortowaniePoWYnikuDKIM = {};
    daneRekordow.forEach(rekord =>{
        if(rekord.dkim != ""){
            const wynik = rekord.dkim;
            if(!sortowaniePoWYnikuDKIM[wynik]){
                sortowaniePoWYnikuDKIM[wynik] =0;
            }
            sortowaniePoWYnikuDKIM[wynik] += parseInt(rekord.liczbaWyslanychWiadomosci, 10);
        }
    });
    let etykietkiDKIM = Object.keys(sortowaniePoWYnikuDKIM);
    let daneDKIM = Object.values(sortowaniePoWYnikuDKIM);

    let wykres3DKIM = {
        labels: etykietkiDKIM,
        datasets:[
            {
                label: "",
                data: daneDKIM
            }
        ]
    }

    const configDKIM = {
        type: "doughnut",
        data: wykres3DKIM,
        options:{
            responsive: true,
            maintainAspectRatio: false,
            plugins:{
                datalabels: {
                    formatter: (value, context) => {
                    let dane = context.chart.data.datasets[0].data;
                        let suma = dane.reduce((a, b) => a + b, 0);
                        let procentowo = (value * 100 / suma).toFixed(0) + "%";
                        return procentowo;
                    },
                    color: "#000",
                    font: {
                        weight: "bold",
                        size: 16
                    }
                },
                legend:{position: "top"},
                title:{
                    display: true,
                    text:"Wynik DKIM"
                }
            }
        }
    };

    const wykDKIM = document.getElementById("Wykres3").getContext("2d");
    if(wykresDKIM){
        wykresDKIM.destroy();
    }
    wykresDKIM = new Chart(wykDKIM, configDKIM);
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//WYkres wyniku SPF
    let sortowaniePoWYnikuSPF = {};
    daneRekordow.forEach(rekord =>{
        if(rekord.spf !=""){
            const wynik = rekord.spf;
            if(!sortowaniePoWYnikuSPF[wynik]){
                sortowaniePoWYnikuSPF[wynik] =0;
            }
            sortowaniePoWYnikuSPF[wynik] += parseInt(rekord.liczbaWyslanychWiadomosci, 10);
        }
    });
    let etykietkiSPF = Object.keys(sortowaniePoWYnikuSPF);
    let daneSPF = Object.values(sortowaniePoWYnikuSPF);

    let wykres4SPF = {
        labels: etykietkiSPF,
        datasets:[
            {
                label: "",
                data: daneSPF
            }
        ]
    }

    const configSPF = {
        type: "doughnut",
        data: wykres4SPF,
        options:{
            responsive: true,
            maintainAspectRatio: false,
            plugins:{
                datalabels: {
                    formatter: (value, context) => {
                    let dane = context.chart.data.datasets[0].data;
                        let suma = dane.reduce((a, b) => a + b, 0);
                        let procentowo = (value * 100 / suma).toFixed(0) + "%";
                        return procentowo;
                    },
                    color: "#000",
                    font: {
                        weight: "bold",
                        size: 16
                    }
                },
                legend:{position: "top"},
                title:{
                    display: true,
                    text:"Wynik SPF"
                }
            }
        }
    };

    const wykSPF = document.getElementById("Wykres4").getContext("2d");
    if(wykresSPF){
        wykresSPF.destroy();
    }
    wykresSPF = new Chart(wykSPF, configSPF);
//////////////////////////////////////////////////////////////////////////////////////////////////////////////
//Wykres dni 
    let sumaWiadomosci = {};      // {data: liczba wszystkich wiadomości}
    let sumaAutoryzowanych = {};  // {data: liczba autoryzowanych wiadomości}

    // Przypisz każdemu rekordowi datę z raportu na podstawie numeru raportu
    daneRekordow.forEach(rekord => {
        if(rekord.liczbaWyslanychWiadomosci>0){
            let raport = daneRaportow.find(r => r.numerRaportu === rekord.numerRaportu);
            if (!raport){
                return;
            }
            let data = raport.dataPoczatek +" - "+raport.dataKoniec; 
            let liczba = parseInt(rekord.liczbaWyslanychWiadomosci, 10);

            sumaWiadomosci[data] = (sumaWiadomosci[data] || 0) + liczba;

            if (rekord.wynikDMARC === "none") {
                sumaAutoryzowanych[data] = (sumaAutoryzowanych[data] || 0) + liczba;
            }
        }
    });
    let etykietkiDni = Object.keys(sumaWiadomosci).sort();

    // Przygotuj dane do wykresu
    let daneWszystkie = etykietkiDni.map(data => sumaWiadomosci[data]);
    let daneAutoryzowane = etykietkiDni.map(data => sumaAutoryzowanych[data] || 0);

    let wykres5dni = {
        labels: etykietkiDni,
        datasets:[
            {
                label: "Wszystkie wiadomosci",
                data: daneWszystkie
            },
            {
                label: "Wiadomosci autoryzowane",
                data: daneAutoryzowane
            }
        ]
    }

    const configdni = {
        type: "bar",
        data: wykres5dni,
        options:{
            responsive: true,
            maintainAspectRatio: false,
            plugins:{
                legend:{position: "top"},
                title:{
                    display: true,
                    text:"Liczba wiadomości na przestrzeni dni"
                }
            }
        }
    };

    const wykDNI = document.getElementById("Wykres5").getContext("2d");
    if(wykresDNI){
        wykresDNI.destroy();
    }
    wykresDNI = new Chart(wykDNI, configdni);

/////////////////////////////////////////////////////////////////////////////////////
/////Zastosowana konfiguracja DMARC
    const politykaZagregowana = AgregacjaRaportowPolityka();
    document.getElementById("ZastosowanaPolityka").innerHTML = "";
    document.getElementById("ZastosowanaPolityka").innerHTML+="<h3>Obecna konfiguracja polityki DMARC:</h3>";
    for(let i = 0;i<politykaZagregowana.length; i++){
        let wiersz = politykaZagregowana[i];
        document.getElementById("ZastosowanaPolityka").innerHTML += "Nazwa domeny : "+wiersz.nazwaDomeny+"<br/>";
        document.getElementById("ZastosowanaPolityka").innerHTML += "Główna polityka : "+wiersz.politykaDomenyG+"<br/>";
        document.getElementById("ZastosowanaPolityka").innerHTML += "Polityka subdomeny : "+wiersz.politykaDomenyS+"<br/>";
        document.getElementById("ZastosowanaPolityka").innerHTML += "DKIM : "+wiersz.adkim+"<br/>";
        document.getElementById("ZastosowanaPolityka").innerHTML += "SPF : "+wiersz.spf+"<br/>";
        document.getElementById("ZastosowanaPolityka").innerHTML += "Stosuj dla : "+wiersz.procent + "% wiadomości<br/>";
        document.getElementById("ZastosowanaPolityka").innerHTML += "Polityka nieistniejących domen : "+wiersz.np+"<br/>";
        document.getElementById("ZastosowanaPolityka").innerHTML += "Ilość raportow o tej samej polityce : "+wiersz.ilosc+"<br/><hr/>";
    }
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////Tabelka ogolna
    const rekordyPoAgregacji = AgregacjaRekordow();
    let tabelkaGlowna = "<table class=' border border-gray-300 rounded-lg shadow'><tr><th>Adres IP</th><th>Nazwa domeny</th><th>DMARC</th><th>DKIM</th><th>SPF</th><th>Ilosc</th></tr>";
    rekordyPoAgregacji.forEach(rekord =>{   
        if(rekord.liczbaWyslanychWiadomosci == 0){
            return;
        }
        tabelkaGlowna +=`<tr><td>${rekord.adresIP}</td><td>${rekord.nazwaDomeny}</td><td>${rekord.wynikDMARC}</td><td>${rekord.dkim}</td><td>${rekord.spf}</td><td>${rekord.liczbaWyslanychWiadomosci}</td></tr>`;
    });
    tabelkaGlowna +="</table>";
    document.getElementById("Tabelka1").innerHTML = tabelkaGlowna;
////////////////////////////////////////////////////////////////////////////////////////////////////////
////////Adresy poprawne i nie poprawne
    document.getElementById("MaleTabelki").innerHTML = "<hr/>";
    let tabelkaZgodnosci1 = "<table><tr><th>Adresy IP zgodne z DMARC</th></tr>";
    let tabelkaZgodnosci2 = "<table><tr><th>Adresy IP niezgodne z DMARC</th></tr>";
    let tabelkaZgodnosci3 = "<table><tr><th>Nazwy domen niezgodne z DMARC</th></tr>";
    rekordyPoAgregacji.forEach(rekord =>{
        if(rekord.wynikDMARC === "none"){
            tabelkaZgodnosci1 +=`<tr><td>${rekord.adresIP}</td></tr>`;
        }
        else if(rekord.wynikDMARC === "quarantine"){
            tabelkaZgodnosci2 +=`<tr><td>${rekord.adresIP}</td></tr>`;
            tabelkaZgodnosci3 +=`<tr><td>${rekord.nazwaDomeny}</td></tr>`;
        }
    });
    tabelkaZgodnosci1 +="</table>";
    tabelkaZgodnosci2 +="</table>";
    tabelkaZgodnosci3 +="</table>";
    document.getElementById("MaleTabelki").innerHTML += "Tabele zgodności:";
    document.getElementById("MaleTabelki").innerHTML += tabelkaZgodnosci1;
    document.getElementById("MaleTabelki").innerHTML += tabelkaZgodnosci2;
    document.getElementById("MaleTabelki").innerHTML += tabelkaZgodnosci3;
///////////Lista raportów
    document.getElementById("ListaRaportow").innerHTML = "<br/>Lista dostarczonych raportów : <br/>";
    daneRaportow.forEach(raport => { 
        const a = document.createElement("a");
        a.href = "#";
        a.textContent = raport.nazwaPliku;
        a.addEventListener("click", function(uruchom){
            uruchom.preventDefault();
            WyswietlanieTekstowe([raport]);
        });
        document.getElementById("ListaRaportow").appendChild(a);
        document.getElementById("ListaRaportow").appendChild(document.createElement("br"));
    });
    const guzik = document.createElement("button");
    guzik.textContent = "Kliknik";
    guzik.onclick = function(){
        WyswietlanieTekstowe(daneRaportow);
        document.getElementById('ListaRaportow').removeChild(liscik);
        document.getElementById('ListaRaportow').removeChild(guzik);
        const guzikReset = document.createElement("button");
        guzikReset.textContent = "UkryjDane";
        guzikReset.onclick = function(){
            document.getElementById("poleTestowe").innerHTML = "";
            document.getElementById('ListaRaportow').removeChild(liscik2);
            document.getElementById("ListaRaportow").removeChild(guzikReset);
            document.getElementById('ListaRaportow').appendChild(liscik);
            document.getElementById('ListaRaportow').appendChild(guzik);
        }
        const liscik2 = document.createTextNode("Wyczyść dane raportow -> ");
        document.getElementById('ListaRaportow').appendChild(liscik2);
        document.getElementById("ListaRaportow").appendChild(guzikReset);
    };
    const liscik = document.createTextNode("Chcesz dobaczyć dane wszystkich raportów? -> ");
    document.getElementById('ListaRaportow').appendChild(liscik);
    document.getElementById('ListaRaportow').appendChild(guzik);

/////////////////Zapis do PDF
    document.getElementById('ZapisDoPDF').innerHTML = "";
    const tegoNie = document.getElementById('ZapisDoPDF');
    const zapiszDoPDF = document.createElement("button");
    zapiszDoPDF.textContent = "Zapisz raport do PDF";
    zapiszDoPDF.classList.add("bg-white", "border", "hover:bg-gray-300", "transition");
    tegoNie.appendChild(zapiszDoPDF);

    zapiszDoPDF.addEventListener('click', () =>{
        const raportWydrukowany = document.getElementById('stronaRaportu');
        window.domtoimage.toPng(raportWydrukowany)
        .then((dataUrl) => {
            const pdf = new window.jsPDF.jsPDF({
                orientation: 'portrait',
                unit: 'px',
                format: [raportWydrukowany.clientWidth, raportWydrukowany.clientHeight]
            });
            pdf.addImage(dataUrl, 'PNG', 0, 0, raportWydrukowany.clientWidth, raportWydrukowany.clientHeight);
            pdf.save('raport.pdf');
        })
        .catch((error) => {
            console.error('Błąd generowania PDF:', error);
        });
    });
    



    window.addEventListener('resize', () => {
        wykresDNI.resize();
        wykresDomeny.resize();
        wykresWynikDMARC.resize();
        wykresDKIM.resize();
        wykresSPF.resize();
    });
}

function WyswietlanieTekstowe(daneRaporty){
    const poleTestowe = document.getElementById('poleTestowe');
    poleTestowe.innerHTML = "";
    poleTestowe.innerHTML += "Liczba raportów: " + daneRaporty.length + "<br/><br/>";


    for(let i = 0;i<daneRaporty.length; i++){
        let daneRaport = daneRaporty[i];
        poleTestowe.innerHTML += "Nazwa: "+ daneRaport.nazwaPliku +"<br/>";
        poleTestowe.innerHTML += "NumerRaportu: "+ daneRaport.numerRaportu +"<br/>";
        poleTestowe.innerHTML += "Liczba rekordów raportu: " + daneRaport.liczbaRekodrow+"<br/>";
        poleTestowe.innerHTML += "Data rozpoczęcia raportu : "+daneRaport.dataPoczatek+"<br/>";
        poleTestowe.innerHTML += "Data zakończenia raportu : "+daneRaport.dataKoniec+"<br/><br/>";

        poleTestowe.innerHTML += "Polityka DMARC:<br/>";
        poleTestowe.innerHTML += "Nazwa domeny: "+ daneRaport.nazwaDomeny+"<br/>";
        poleTestowe.innerHTML += "Tryb dopasowania dkim: "+ daneRaport.adkim+"<br/>";
        poleTestowe.innerHTML += "Tryb dopasowania spf: "+ daneRaport.aspf+"<br/>";
        poleTestowe.innerHTML += "Polityka głównej domeny: "+daneRaport.politykaDomenyG +"<br/>";
        poleTestowe.innerHTML += "Polityka subdomeny: "+ daneRaport.politykaDomenyS+"<br/>";
        poleTestowe.innerHTML += "Procent wiadomości objętych polityką: "+ daneRaport.procent+"<br/>";
        poleTestowe.innerHTML += "Polityka nieistniejących domen: "+ daneRaport.np +"<br/><br/>";

        let nrWyswietlonegoRekordu = 0;
        for(let record = 0; record< daneRekordow.length; record ++){
            const rekord = daneRekordow[record];
            if(daneRaport.numerRaportu == rekord.numerRaportu){      
                poleTestowe.innerHTML += "Dane rekordu nr:"+nrWyswietlonegoRekordu+"<br/>";
                poleTestowe.innerHTML += "Adres z którego nadawano:"+rekord.adresIP+"<br/>";
                poleTestowe.innerHTML += "Nazwa domeny z której nadawano:"+rekord.nazwaDomeny+"<br/>";
                poleTestowe.innerHTML += "Liczba wysłanych wiadomości:"+rekord.liczbaWyslanychWiadomosci+"<br/>";
                poleTestowe.innerHTML += "Wynik autoryzacji spf:"+rekord.spf+"<br/>";
                poleTestowe.innerHTML += "Wynik autoryzacji dkim:"+rekord.dkim+"<br/>";
                poleTestowe.innerHTML += "Wynik DMARC:"+rekord.wynikDMARC+"<br/><br/>";
                nrWyswietlonegoRekordu++;
            } else{
                continue;
            }
            
        }
        poleTestowe.innerHTML += "<br/><hr/>";
    }
}