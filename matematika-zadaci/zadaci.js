// Baza zadataka za "Zekinu matematičku igraonicu".
// Ovaj fajl se postepeno širi kako se ubacuju nove strane iz zbirke.
// Svaki zadatak ima: id, kategorija, tezina (1=lako, 2=srednje, 3=teško),
// tekst, opcije (ponuđeni odgovori), odgovor (tačan odgovor iz opcije),
// objasnjenje (kratko, za posle odgovora) i izvor (radi praćenja porekla).

const ZADACI_DB = {
  kategorije: [
    { id: "sabiranje-oduzimanje", naziv: "Sabiranje i oduzimanje", ikonica: "➕", boja: "#FF9F1C" },
    { id: "nizovi-i-obrasci", naziv: "Nizovi i obrasci", ikonica: "🔢", boja: "#2EC4B6" },
    { id: "logicke-zagonetke", naziv: "Logičke zagonetke", ikonica: "🧩", boja: "#E71D73" },
    { id: "nizovi-slova", naziv: "Slovne zagonetke (bonus)", ikonica: "🔤", boja: "#7B61FF" },
    { id: "slikovne-zagonetke", naziv: "Zagonetke sa slikom", ikonica: "", boja: "#3A86FF" }
  ],

  zadaci: [
    {
      id: 1,
      kategorija: "nizovi-i-obrasci",
      tezina: 2,
      tekst: "Dobro pogledaj ove brojeve: 1, 9, 11, 10, 7, 5, 4, 2, 8, 6, 0, 9, 3. Koliko je tu napisano brojeva koji su manji od 6?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "6",
      objasnjenje: "Brojevi manji od 6 su: 1, 5, 4, 2, 3, 0 — ima ih 6.",
      izvor: "zadatak 54, str. 20"
    },
    {
      id: 2,
      kategorija: "nizovi-i-obrasci",
      tezina: 2,
      tekst: "Dobro pogledaj ove brojeve: 1, 9, 11, 10, 7, 5, 4, 2, 8, 6, 0, 9, 3. Koliko je tu napisano brojeva koji su veći od 7?",
      opcije: ["1", "2", "3", "5", "6"],
      odgovor: "5",
      objasnjenje: "Brojevi veći od 7 su: 9, 11, 10, 8, 9 — ima ih 5.",
      izvor: "zadatak 55, str. 20"
    },
    {
      id: 3,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Koji je to broj koji, bilo da ga dodaš, bilo da ga oduzmeš, ništa ne promeniš?",
      opcije: ["0", "1", "2", "3", "10"],
      odgovor: "0",
      objasnjenje: "Ako broju dodaš 0 ili oduzmeš 0, broj ostaje isti. Na primer: 5+0=5, 5−0=5.",
      izvor: "zadatak 56, str. 20"
    },
    {
      id: 4,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Uroš je broju 8 dodao dva broja i dobio broj 10. Koliko takvih parova brojeva je Uroš otkrio?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "2",
      objasnjenje: "Parovi brojeva čiji je zbir 2 su: 1 i 1, ili 2 i 0 — dakle 2 para.",
      izvor: "zadatak 57, str. 20"
    },
    {
      id: 5,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Andrej je rekao da je od broja 13 oduzeo dva broja i dobio broj 10. Na koliko načina je Andrej rešio taj zadatak?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "2",
      objasnjenje: "13 − 2 − 1 = 10 i 13 − 3 − 0 = 10 — dakle 2 načina.",
      izvor: "zadatak 58, str. 20"
    },
    {
      id: 6,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Prvi sabirak je broj 5. Pronađi koja još 3 sabirka treba dodati broju 5 da bi se dobio zbir 8.",
      opcije: ["1, 0, 1", "2, 0, 0", "0, 1, 1", "1, 1, 1", "0, 0, 2"],
      odgovor: "1, 1, 1",
      objasnjenje: "5 + 1 + 1 + 1 = 8",
      izvor: "zadatak 59, str. 20"
    },
    {
      id: 7,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Zbir tri različita sabirka, od kojih je svaki manji od 3, iznosi 3. Koji su to sabirci?",
      opcije: ["1, 0, 3", "2, 0, 3", "0, 2, 0", "0, 1, 2", "1, 2, 3"],
      odgovor: "0, 1, 2",
      objasnjenje: "0 + 1 + 2 = 3, i sva tri broja su manja od 3.",
      izvor: "zadatak 60, str. 20"
    },
    {
      id: 8,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Zeka je gladan! Zeki su za ručak potrebne 4 šargarepe da bi bio sit. Dobio je samo jednu. Koliko mu još šargarepa treba?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "3",
      objasnjenje: "4 − 1 = 3",
      izvor: "zadatak 61, str. 21"
    },
    {
      id: 9,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Koliko će se dobiti kada se od najmanjeg dvocifrenog broja oduzme najveći jednocifreni broj?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "1",
      objasnjenje: "Najmanji dvocifreni broj je 10, najveći jednocifreni je 9. 10 − 9 = 1.",
      izvor: "zadatak 63, str. 22"
    },
    {
      id: 10,
      kategorija: "sabiranje-oduzimanje",
      tezina: 3,
      tekst: "Milan je jednog dana rešavao redom zadatke iz svoje zbirke. Počeo je sa zadatkom broj 5, a završio sa zadatkom broj 20. Koliko je zadataka Milan tog dana rešio?",
      opcije: ["15", "16", "17", "22", "25"],
      odgovor: "16",
      objasnjenje: "Milan je rešio zadatke od broja 5 do broja 20 — to je 16 zadataka (broji se i prvi i poslednji).",
      izvor: "zadatak 64, str. 22"
    },
    {
      id: 11,
      kategorija: "nizovi-i-obrasci",
      tezina: 1,
      tekst: "Produži niz za još dva člana: 1, 2, 3, 4, 5, 6, __, __",
      opcije: ["1, 2", "3, 4", "5, 6", "6, 7", "7, 8"],
      odgovor: "7, 8",
      objasnjenje: "Brojevi rastu za 1.",
      izvor: "zadatak 65, str. 22"
    },
    {
      id: 12,
      kategorija: "nizovi-i-obrasci",
      tezina: 1,
      tekst: "Produži niz za još dva člana: 2, 4, 6, 8, 10, __, __",
      opcije: ["11, 12", "9, 8", "12, 13", "12, 14", "14, 15"],
      odgovor: "12, 14",
      objasnjenje: "Parni brojevi rastu za 2.",
      izvor: "zadatak 66, str. 22"
    },
    {
      id: 13,
      kategorija: "nizovi-i-obrasci",
      tezina: 1,
      tekst: "Produži niz za još dva člana: 1, 3, 5, 7, 9, __, __",
      opcije: ["11, 12", "10, 12", "10, 11", "11, 13"],
      odgovor: "11, 13",
      objasnjenje: "Neparni brojevi rastu za 2.",
      izvor: "zadatak 67, str. 22"
    },
    {
      id: 14,
      kategorija: "nizovi-i-obrasci",
      tezina: 3,
      tekst: "Produži niz za još dva člana: 13, 1, 13, 2, 13, 3, 13, __, __",
      opcije: ["14, 15", "4, 13", "13, 4", "12, 5", "12, 11"],
      odgovor: "4, 13",
      objasnjenje: "Broj 13 se pojavljuje na svakom neparnom mestu, a između njega redom idu brojevi 1, 2, 3, 4...",
      izvor: "zadatak 68, str. 22"
    },
    {
      id: 15,
      kategorija: "nizovi-i-obrasci",
      tezina: 3,
      tekst: "Odredi sledeći član niza: 1, 2, 4, 7, 11, 16, __",
      opcije: ["15", "16", "17", "22", "25"],
      odgovor: "22",
      objasnjenje: "Svaki put dodajemo za 1 veći broj: +1, +2, +3, +4, +5, +6 → 16+6=22.",
      izvor: "zadatak 69, str. 22"
    },
    {
      id: 16,
      kategorija: "nizovi-slova",
      tezina: 3,
      tekst: "Odredi koje slovo dolazi posle u nizu: J, D, T, Č, P, __",
      opcije: ["A", "T", "Š", "S"],
      odgovor: "Š",
      objasnjenje: "Svako slovo je prvo slovo izgovorenog broja: Jedan, Dva, Tri, Četiri, Pet, Šest.",
      izvor: "zadatak 70, str. 23"
    },
    {
      id: 17,
      kategorija: "nizovi-slova",
      tezina: 3,
      tekst: "Odredi koje slovo dolazi posle u nizu: P, U, S, Č, P, __",
      opcije: ["J", "U", "N", "S"],
      odgovor: "S",
      objasnjenje: "Prva slova dana u nedelji: Ponedeljak, Utorak, Sreda, Četvrtak, Petak, Subota.",
      izvor: "zadatak 71, str. 23"
    },
    {
      id: 18,
      kategorija: "nizovi-slova",
      tezina: 3,
      tekst: "Odredi koje slovo dolazi posle u nizu: J, F, M, A, M, __",
      opcije: ["O", "M", "A", "J"],
      odgovor: "J",
      objasnjenje: "Prva slova meseci: Januar, Februar, Mart, April, Maj, Jun.",
      izvor: "zadatak 72, str. 23"
    },
    {
      id: 19,
      kategorija: "nizovi-i-obrasci",
      tezina: 2,
      tekst: "Niz se ponavlja u grupama od po 4: kruška, jabuka, pečurka, pečurka, kruška, jabuka, pečurka, pečurka, kruška, jabuka... Šta će se naći na desetom mestu?",
      opcije: ["Jabuka", "Kruška", "Pečurka", "Nije jabuka"],
      odgovor: "Jabuka",
      objasnjenje: "Šara se ponavlja na svaka 4 mesta: kruška, jabuka, pečurka, pečurka. Deseto mesto je isto kao šesto — jabuka.",
      izvor: "zadatak 73, str. 23"
    },
    {
      id: 20,
      kategorija: "nizovi-i-obrasci",
      tezina: 2,
      tekst: "Niz balona se ponavlja na svakih 5 balona: sivo srce, belo prazno, crno, belo srce, šareno... Kad nacrtaš još 5 balona na isti način, kako će izgledati deveti balon u celom nizu?",
      opcije: ["Imaće oblik srca sive boje", "Biće balon crne boje", "Biće šareni balon", "Biće srce bele boje"],
      odgovor: "Biće srce bele boje",
      objasnjenje: "Šara se ponavlja na svakih 5 balona. Deveti balon je isti kao četvrti — srce bele boje.",
      izvor: "zadatak 74, str. 23"
    },
    {
      id: 21,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Pažljivo posmatraj tabelu. Cifra desetica je u uspravnoj koloni (1, 3, 6, 8), a cifra jedinica u vodoravnoj koloni (2, 4, 5, 7). Koji broj treba da stoji umesto znaka pitanja?",
      tabela: {
        kolone: [2, 4, 5, 7],
        vrste: [1, 3, 6, 8],
        popunjeno: { "1,7": 17, "3,4": 34, "8,4": 84, "8,5": 85 },
        upitnik: { vrsta: 6, kolona: 7 }
      },
      opcije: ["31", "36", "37", "67", "87"],
      odgovor: "67",
      objasnjenje: "Broj se sastavlja od cifre vrste i cifre kolone: vrsta 6, kolona 7 → 67.",
      izvor: "zadatak 78, str. 25"
    },
    {
      id: 22,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Ovo je tablica sabiranja brojeva od 1 do 4. Koji broj treba da stoji umesto znaka pitanja?",
      tabela: {
        kolone: [1, 2, 3, 4],
        vrste: [1, 2, 3, 4],
        popunjeno: { "1,3": 4, "2,2": 4, "3,1": 4, "3,4": 7 },
        upitnik: { vrsta: 4, kolona: 2 }
      },
      opcije: ["6", "5", "4", "3", "2"],
      odgovor: "6",
      objasnjenje: "U polju stoji zbir broja iz vrste i broja iz kolone: 4 + 2 = 6.",
      izvor: "zadatak 79, str. 25"
    },
    {
      id: 23,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "U svaki krug upiši samo po jedan od brojeva 2, 3, 4 i 6, tako da u svakom redu dobiješ tačan rezultat. Koji broj se krije iza znaka pitanja: 6 + 4 − ? = 8",
      jednacine: ["2 + 4 − 6 = 0", "6 − 4 + 3 = 5", "4 + 3 − 6 = 1", "6 + 4 − 3 = 7", "4 + 2 − 3 = 3", "6 + 2 − 4 = 4", "4 + 3 + 2 = 9"],
      opcije: ["2", "3", "4", "6", "9"],
      odgovor: "2",
      objasnjenje: "6 + 4 − 2 = 8",
      izvor: "zadatak 80, str. 25"
    },
    {
      id: 24,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Dva pačeta - koliko tu ima nogu?",
      opcije: ["4", "5", "6", "7", "8"],
      odgovor: "4",
      objasnjenje: "2 + 2 = 4",
      izvor: "zadatak 1, str. 5"
    },
    {
      id: 25,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Jedan tricikl - koliko je tu točkova?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "3",
      objasnjenje: "Tricikl ima 3 točka.",
      izvor: "zadatak 2, str. 5"
    },
    {
      id: 26,
      kategorija: "logicke-zagonetke",
      tezina: 1,
      tekst: "Sa koliko se patuljaka družila Snežana?",
      opcije: ["3", "4", "5", "6", "7"],
      odgovor: "7",
      objasnjenje: "Snežana i sedam patuljaka!",
      izvor: "zadatak 3, str. 5"
    },
    {
      id: 27,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Jedan mačak - koliko je tu ušiju?",
      opcije: ["1", "2", "3", "4", "5"],
      odgovor: "2",
      objasnjenje: "Mačka ima 2 uva.",
      izvor: "zadatak 4, str. 5"
    },
    {
      id: 28,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Dva mačka - koliko je tu nogu?",
      opcije: ["4", "5", "6", "8", "10"],
      odgovor: "8",
      objasnjenje: "Svaki mačak ima 4 noge: 4 + 4 = 8.",
      izvor: "zadatak 5, str. 5"
    },
    {
      id: 29,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Ana je od bake dobila 2 lutkice, a od deke još 3 lutkice. Koliko je lutkica, posle toga, imala Ana?",
      opcije: ["1", "2", "3", "4", "5"],
      odgovor: "5",
      objasnjenje: "2 + 3 = 5",
      izvor: "zadatak 6, str. 6"
    },
    {
      id: 30,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Imaš 12 automobilčića, pa svom drugu pokloniš 5. Koliko ti automobilčića ostaje?",
      opcije: ["8", "7", "6", "5", "4"],
      odgovor: "7",
      objasnjenje: "12 − 5 = 7",
      izvor: "zadatak 7, str. 6"
    },
    {
      id: 31,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Broj 9 je veći od broja 6. Za koliko?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "3",
      objasnjenje: "9 − 6 = 3",
      izvor: "zadatak 9, str. 6"
    },
    {
      id: 32,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Broj 6 je manji od broja 9. Za koliko?",
      opcije: ["6", "5", "4", "3", "2"],
      odgovor: "3",
      objasnjenje: "9 − 6 = 3",
      izvor: "zadatak 10, str. 6"
    },
    {
      id: 33,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Šumom su šetali lav, lavica i njihova 3 lavića. Koliko članova te lavlje porodice je šetalo šumom?",
      opcije: ["2", "3", "4", "5", "6"],
      odgovor: "5",
      objasnjenje: "1 + 1 + 3 = 5",
      izvor: "zadatak 11, str. 7"
    },
    {
      id: 34,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Pored staze u parku raslo je 12 mirisnih ruža. Na 8 ruža sleteo je po jedan leptir. Na koliko ruža nije sleteo ni jedan leptir?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "4",
      objasnjenje: "12 − 8 = 4",
      izvor: "zadatak 12, str. 7"
    },
    {
      id: 35,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Tri devojčice i četiri dečaka doneli su u školsko dvorište po jednu loptu za igranje. Sa koliko najviše lopti mogu oni da se igraju?",
      opcije: ["3", "4", "5", "6", "7"],
      odgovor: "7",
      objasnjenje: "3 + 4 = 7",
      izvor: "zadatak 13, str. 7"
    },
    {
      id: 36,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Ku-ku-ri-ku! Tri petla - koliko tu ima krila?",
      opcije: ["3", "4", "5", "6", "8"],
      odgovor: "6",
      objasnjenje: "Svaki petao ima 2 krila: 2 + 2 + 2 = 6.",
      izvor: "zadatak 14, str. 7"
    },
    {
      id: 37,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Jedna ovčica - četiri noge. Koliko nogu imaju 3 ovčice?",
      opcije: ["6", "8", "12", "14", "16"],
      odgovor: "12",
      objasnjenje: "4 + 4 + 4 = 12",
      izvor: "zadatak 15, str. 7"
    },
    {
      id: 38,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Jednog letnjeg dana, Sunce se pojavilo u 6 sati. Oblak se pojavio u 12 sati i zaklonio Sunce. Koliko sati je Sunce tog jutra sijalo?",
      opcije: ["5", "6", "7", "8", "9"],
      odgovor: "6",
      objasnjenje: "12 − 6 = 6",
      izvor: "zadatak 16, str. 8"
    },
    {
      id: 39,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Tri mačka - koliko je tu prednjih šapica?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "6",
      objasnjenje: "Svaki mačak ima 2 prednje šapice: 2 + 2 + 2 = 6.",
      izvor: "zadatak 17, str. 8"
    },
    {
      id: 40,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Na grani stoje 3 pticice. Šta možemo reći o broju krila i o broju nogu kod tih pticica?",
      opcije: [
        "Broj krila je veći od broja nogu",
        "Broj krila je manji od broja nogu",
        "Broj krila je jednak broju nogu",
        "Broj krila kod sve tri pticice je veći od 6"
      ],
      odgovor: "Broj krila je jednak broju nogu",
      objasnjenje: "Svaka pticica ima 2 noge i 2 krila, pa je broj krila jednak broju nogu.",
      izvor: "zadatak 18, str. 8"
    },
    {
      id: 41,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Jedna ptica kukavica, Paja Patak i dve zebre - koliko je tu nogu?",
      opcije: ["5", "6", "8", "10", "12"],
      odgovor: "12",
      objasnjenje: "2 + 2 + 4 + 4 = 12",
      izvor: "zadatak 19, str. 8"
    },
    {
      id: 42,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Jedno prase, jedno jare i tri petlića - koliko je tu nogu?",
      opcije: ["14", "12", "18", "8", "6"],
      odgovor: "14",
      objasnjenje: "4 + 4 + 2 + 2 + 2 = 14",
      izvor: "zadatak 20, str. 8"
    },
    {
      id: 43,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "U prvom dvorištu ima 5 trotineta, u drugom dvorištu 3 trotineta (svaki trotinet ima 2 točka). U kom dvorištu ima više točkova i za koliko?",
      opcije: ["U prvom, za 2", "U drugom, za 2", "U prvom, za 3", "U drugom, za 3", "U prvom, za 4"],
      odgovor: "U prvom, za 4",
      objasnjenje: "U prvom je 5 × 2 = 10 točkova, u drugom 3 × 2 = 6 točkova. 10 − 6 = 4.",
      izvor: "zadatak 21, str. 9"
    },
    {
      id: 44,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Ovde su napisani brojevi 1, 2, 3, 4, 5 i jedno slovo A. Kojem znaku ovde nije mesto?",
      opcije: ["1", "2", "3", "A", "4"],
      odgovor: "A",
      objasnjenje: "A je jedino slovo među brojevima.",
      izvor: "zadatak 22, str. 9"
    },
    {
      id: 45,
      kategorija: "logicke-zagonetke",
      tezina: 1,
      tekst: "Koliko slova ima naša (srpska) azbuka?",
      opcije: ["10", "15", "20", "25", "30"],
      odgovor: "30",
      objasnjenje: "Srpska azbuka ima 30 slova.",
      izvor: "zadatak 23, str. 9"
    },
    {
      id: 46,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Srela se dva zeca. Jedan kaže: \"Ima nas 11 u kavezu.\" Drugi kaže: \"A nas ima 8!\" Koliko tu ima ukupno zečeva?",
      opcije: ["11", "12", "15", "18", "19"],
      odgovor: "19",
      objasnjenje: "11 + 8 = 19",
      izvor: "zadatak 24, str. 9"
    },
    {
      id: 47,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Na drvetu je bilo 6 vrabaca i 4 laste. Onda su, od svih tih ptica, 3 ptice odletele. Koliko je ptica ostalo na drvetu?",
      opcije: ["6", "7", "8", "9", "10"],
      odgovor: "7",
      objasnjenje: "6 + 4 = 10, pa 10 − 3 = 7",
      izvor: "zadatak 25, str. 10"
    },
    {
      id: 48,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Na ogradi je stajalo 6 vrabaca. Zatim im se pridružilo još 5 vrabaca. Prišunjao se mačak i uplašio ih - svi su odleteli! Koliko je vrabaca, posle toga, ostalo na ogradi?",
      opcije: ["11", "6", "5", "1", "0"],
      odgovor: "0",
      objasnjenje: "Svi vrapci su pobegli, pa je ostalo 0.",
      izvor: "zadatak 26, str. 10"
    },
    {
      id: 49,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Na prvom tanjiru ima 4 jabuke. Na drugom isto toliko. Na trećem tanjiru ima isto toliko jabuka koliko i na drugom. Koliko jabuka ima na trećem tanjiru?",
      opcije: ["4", "6", "8", "10", "12"],
      odgovor: "4",
      objasnjenje: "Na trećem tanjiru ima isto koliko i na drugom - 4 jabuke.",
      izvor: "zadatak 28, str. 10"
    },
    {
      id: 50,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Na prvom tanjiru ima 4 jabuke. Na drugom isto toliko, a na trećem koliko na prvom i drugom zajedno. Koliko jabuka ima na trećem tanjiru?",
      opcije: ["16", "12", "10", "8", "6"],
      odgovor: "8",
      objasnjenje: "4 + 4 = 8",
      izvor: "zadatak 29, str. 11"
    },
    {
      id: 51,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Na prvom tanjiru ima 4 jabuke. Na drugom tanjiru ima 2 jabuke više nego na prvom, a na trećem tanjiru ima koliko na prvom i na drugom tanjiru zajedno. Koliko jabuka ima na trećem tanjiru?",
      opcije: ["16", "12", "10", "8", "6"],
      odgovor: "10",
      objasnjenje: "Prvi tanjir: 4. Drugi: 4+2=6. Treći: 4+6=10.",
      izvor: "zadatak 30, str. 11"
    },
    {
      id: 52,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "U vrtiću ima 3 lutkice i 6 kolica za lutke. Koliko još lutkica treba nabaviti da bi u vrtiću bilo isto toliko lutkica koliko i kolica?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "3",
      objasnjenje: "6 − 3 = 3",
      izvor: "zadatak 33, str. 13"
    },
    {
      id: 53,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Pčelice su krenule iz košnice u ranu zoru i ostale na livadi sve do 11 sati. U koliko sati su krenule, ako se zna da su vredno sakupljale med tačno 7 sati?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "4",
      objasnjenje: "11 − 7 = 4",
      izvor: "zadatak 34, str. 13"
    },
    {
      id: 54,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Krava Belka ujutru daje 7 litara mleka, a istog dana uveče daje 8 litara mleka. Koliko litara mleka daje Belka u toku jednog dana?",
      opcije: ["12", "13", "14", "15", "16"],
      odgovor: "15",
      objasnjenje: "7 + 8 = 15",
      izvor: "zadatak 35, str. 13"
    },
    {
      id: 55,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Mleko je još vruće. Mačka treba da sačeka još pola sata. Koliko je to minuta?",
      opcije: ["10", "15", "20", "25", "30"],
      odgovor: "30",
      objasnjenje: "Pola sata = 30 minuta.",
      izvor: "zadatak 36, str. 13"
    },
    {
      id: 56,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Kad poželi da prošeta kroz svih 5 kula svog dvorca, princ treba da otključa vrata na svakoj kuli. Koliko ključeva treba da ponese?",
      opcije: ["1", "2", "3", "4", "5"],
      odgovor: "5",
      objasnjenje: "Za 5 kula treba 5 ključeva - po jedan za svaku.",
      izvor: "zadatak 37, str. 14"
    },
    {
      id: 57,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Pero, Pero! Koliko cifara znaš?",
      opcije: ["Naravno: 10", "9", "8", "7", "Mnogo"],
      odgovor: "Naravno: 10",
      objasnjenje: "Cifre su: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 - ima ih 10.",
      izvor: "zadatak 38, str. 14"
    },
    {
      id: 58,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Pero, Pero! A zašto smo učili sve te cifre?",
      opcije: [
        "Da bismo znali da brojimo",
        "Da bismo znali da računamo",
        "Da bismo znali da sabiramo do 20",
        "Da bismo znali da pišemo sve brojeve: jednocifrene, dvocifrene, trocifrene, itd."
      ],
      odgovor: "Da bismo znali da pišemo sve brojeve: jednocifrene, dvocifrene, trocifrene, itd.",
      objasnjenje: "Pomoću samo 10 cifara možemo napisati baš svaki broj.",
      izvor: "zadatak 39, str. 14"
    },
    {
      id: 59,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Na brojčaniku sata vidimo brojeve 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12. Koliki je zbir svih cifara (pojedinačno), a koliki zbir svih tih brojeva?",
      opcije: [
        "Zbir cifara 50, zbir brojeva 70",
        "To je nemoguće izračunati",
        "Zbir cifara 51, zbir brojeva 78",
        "Ti zbirovi su jednaki"
      ],
      odgovor: "Zbir cifara 51, zbir brojeva 78",
      objasnjenje: "Zbir brojeva 1 do 12 je 78. Zbir cifara (1+2+...+9+1+0+1+1+1+2) je 51.",
      izvor: "zadatak 40, str. 15"
    },
    {
      id: 60,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Na jedrima brodova napisani su brojevi: 1, 9, 10, 8, 4, 3, 6, 3. Koliko je ukupno cifara napisano na svim tim jedrima?",
      opcije: ["6", "8", "9", "10", "12"],
      odgovor: "9",
      objasnjenje: "Svi brojevi su jednocifreni (7 komada), osim broja 10 koji ima 2 cifre. 7 + 2 = 9.",
      izvor: "zadatak 41, str. 15"
    },
    {
      id: 61,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Deset kosmonauta je poređano redom od 10 do 1, ali dvojici nedostaje broj: 10, 9, 8, ?, 6, 5, 4, ?, 2, 1. Izračunaj razliku većeg i manjeg od ta dva nedostajuća broja.",
      opcije: ["10", "9", "6", "4", "3"],
      odgovor: "4",
      objasnjenje: "Nedostaju brojevi 7 i 3. Njihova razlika je 7 − 3 = 4.",
      izvor: "zadatak 42, str. 15"
    },
    {
      id: 62,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Koji broj treba staviti umesto praznog mesta da bude tačno: ? + 2 = 8",
      opcije: ["3", "5", "6", "7", "Nema takvog broja"],
      odgovor: "6",
      objasnjenje: "6 + 2 = 8",
      izvor: "zadatak 44, str. 16"
    },
    {
      id: 63,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Tamara je imala 4 balona. Neki su bili zeleni, a neki žuti. Zelenih je bilo više nego žutih. Koliko je bilo žutih?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "1",
      objasnjenje: "Da je bilo isto zelenih i žutih, bilo bi po 2. Ali zelenih ima više, pa ostaje samo 1 žuti balon.",
      izvor: "zadatak 45, str. 16"
    },
    {
      id: 64,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Majstor Sima treba da zakuca 10 ekserčića čekićem. Svaki ekserčić treba da udari po dva puta. Sa koliko udaraca čekićem će majstor Sima završiti taj posao?",
      opcije: ["10", "12", "18", "20", "22"],
      odgovor: "20",
      objasnjenje: "10 × 2 = 20",
      izvor: "zadatak 49, str. 18"
    },
    {
      id: 65,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Na tanjiru su bile 4 jabuke i 6 trešanja. Došla su deca i pojela sve jabuke i isto toliko trešanja (4 trešnje). Koliko je trešanja ostalo na tanjiru?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "2",
      objasnjenje: "6 − 4 = 2",
      izvor: "zadatak 50, str. 18"
    },
    {
      id: 66,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Lukina mama je imala 3 kruške i svaku je presekla tačno na pola. Koliko je delova nastalo?",
      opcije: ["3", "6", "8", "9", "12"],
      odgovor: "6",
      objasnjenje: "3 kruške × 2 polovine = 6.",
      izvor: "zadatak 51, str. 18"
    },
    {
      id: 67,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Koliko je grešaka napravljeno u ovim jednačinama? 2+4=5, 4+4=8, 7−3=5, 3−3=1, 9−2=6, 9+0=9, 2+5=7, 8−0=7, 2+6=9",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "6",
      objasnjenje: "Tačno su samo: 4+4=8, 9+0=9 i 2+5=7. Ostalih 6 jednačina je pogrešno.",
      izvor: "zadatak 53, str. 19"
    },
    {
      id: 68,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Marija se sprema za rekreativnu nastavu. Mama joj je pripremila 8 pari čarapica. Koliko je to komada čarapica?",
      opcije: ["8", "10", "12", "14", "16"],
      odgovor: "16",
      objasnjenje: "8 pari × 2 = 16 komada.",
      izvor: "zadatak 81, str. 26"
    },
    {
      id: 69,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "U družini ima 10 dece. Učiteljica ih razvrstava u parove (grupe od po 2 deteta). Koliko će parova napraviti?",
      opcije: ["2", "4", "5", "6", "10"],
      odgovor: "5",
      objasnjenje: "10 : 2 = 5 parova.",
      izvor: "zadatak 82, str. 26"
    },
    {
      id: 70,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Ista družina od 10 dece sada se razvrstava u grupe od po 3 učenika. Koliko će učenika ostati neraspoređeno?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "1",
      objasnjenje: "10 = 3+3+3+1, pa 1 učenik ostaje neraspoređen.",
      izvor: "zadatak 83, str. 26"
    },
    {
      id: 71,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Četiri skijaša - svaki ima na sebi jedan par cipela i jedan par skija. Koliko je ukupno pari cipela, a koliko pari skija?",
      opcije: ["8 cipela, 4 para skija", "4 para cipela, 2 para skija", "6 cipela, 4 para skija", "4 para cipela, 4 para skija"],
      odgovor: "4 para cipela, 4 para skija",
      objasnjenje: "Svaki od 4 skijaša ima 1 par cipela i 1 par skija.",
      izvor: "zadatak 84, str. 26"
    },
    {
      id: 72,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Pera se vratio sa zimovanja. Na slici mama suši 10 čarapa okačenih na konopcu. Koliko pari čarapa je to?",
      opcije: ["1", "2", "3", "4", "5"],
      odgovor: "5",
      objasnjenje: "10 : 2 = 5 pari.",
      izvor: "zadatak 85, str. 27"
    },
    {
      id: 73,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Na boru iglice rastu u parovima. Koliko iglica ima u 5 parova?",
      opcije: ["5", "6", "8", "10", "12"],
      odgovor: "10",
      objasnjenje: "5 × 2 = 10",
      izvor: "zadatak 86, str. 27"
    },
    {
      id: 74,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Učiteljica želi da razvrsta 7 dece u parove za igru. Pošto se ne mogu svi upariti, koliko dece će morati da sačeka da se igra završi?",
      opcije: ["0", "1", "2", "3", "4"],
      odgovor: "1",
      objasnjenje: "7 je neparan broj, pa jedno dete ostaje bez para.",
      izvor: "zadatak 87, str. 28"
    },
    {
      id: 75,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Ako napišeš parne brojeve od 2 do 20 (2,4,...,20) i neparne brojeve od 1 do 19 (1,3,...,19), šta važi?",
      opcije: ["Parnih ima više", "Neparnih ima više", "Parnih i neparnih brojeva ima jednako", "U prvom redu ima 20 parnih brojeva"],
      odgovor: "Parnih i neparnih brojeva ima jednako",
      objasnjenje: "U oba reda ima po 10 brojeva.",
      izvor: "zadatak 88, str. 28"
    },
    {
      id: 76,
      kategorija: "logicke-zagonetke",
      tezina: 1,
      tekst: "Kad prođeš ulicom, na kućama vidiš kućne brojeve. Šta je zajedničko za kućne brojeve na jednoj strani ulice, a šta za one na drugoj strani?",
      opcije: [
        "Na svakoj strani ulice brojevi su napisani redom: 1,2,3,...",
        "Na jednoj strani ulice su kuće sa parnim brojevima, a na drugoj kuće sa neparnim brojevima",
        "Na svakoj strani ulice uvek postoji isti broj kuća",
        "Nema nikakvog pravila u ređanju kućnih brojeva"
      ],
      odgovor: "Na jednoj strani ulice su kuće sa parnim brojevima, a na drugoj kuće sa neparnim brojevima",
      objasnjenje: "Tako su po pravilu numerisane ulice - parni brojevi na jednoj strani, neparni na drugoj.",
      izvor: "zadatak 89, str. 29"
    },
    {
      id: 77,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Ima jedna kratka ulica. Na svakoj strani te ulice ima samo po 5 kuća (kućni brojevi 1 do 10). Koliko je ukupno cifara napisano na svim tablicama u toj ulici?",
      opcije: ["8", "9", "10", "11", "12"],
      odgovor: "11",
      objasnjenje: "Brojevi 1-9 imaju po 1 cifru (9 cifara), a broj 10 ima 2 cifre. Ukupno 9+2=11.",
      izvor: "zadatak 90, str. 29"
    },
    {
      id: 78,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Na dve police stavljeno je 15 knjiga (neparan broj). Šta mora da važi?",
      opcije: [
        "Na svakoj polici je isti broj knjiga",
        "Na svakoj polici je paran broj knjiga",
        "Na svakoj polici je neparan broj knjiga",
        "Na jednoj polici je paran, a na drugoj neparan broj knjiga"
      ],
      odgovor: "Na jednoj polici je paran, a na drugoj neparan broj knjiga",
      objasnjenje: "Paran + neparan broj = neparan zbir (15). Da su oba ista (i parna i neparna), zbir bi bio paran.",
      izvor: "zadatak 91, str. 29"
    },
    {
      id: 79,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Ana kaže: svi neparni brojevi u ovoj knjizi napisani su crvenom bojom. Jelena dodaje: a svi parni brojevi napisani su plavom bojom. Kojom bojom bi bio napisan broj koji predstavlja zbir jednog parnog i jednog neparnog broja?",
      opcije: ["Crvenom", "Plavom", "Ljubičastom", "Nemoguće je odrediti"],
      odgovor: "Crvenom",
      objasnjenje: "Zbir parnog i neparnog broja je uvek neparan broj (npr. 6+3=9), pa bi bio crven.",
      izvor: "zadatak 92, str. 30"
    },
    {
      id: 80,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Za koliko je zbir svih parnih brojeva prve desetice (2+4+6+8+10) veći od zbira svih neparnih brojeva prve desetice (1+3+5+7+9)?",
      opcije: ["Za 5", "Za 10", "Za 15", "Za 20"],
      odgovor: "Za 5",
      objasnjenje: "(2+4+6+8+10) − (1+3+5+7+9) = 30 − 25 = 5",
      izvor: "zadatak 93, str. 30"
    },
    {
      id: 81,
      kategorija: "logicke-zagonetke",
      tezina: 1,
      tekst: "Najmanji dvocifreni broj koji se piše jednakim ciframa (obe cifre iste) je broj:",
      opcije: ["99", "22", "33", "11", "66"],
      odgovor: "11",
      objasnjenje: "11 je najmanji takav broj.",
      izvor: "zadatak 94, str. 31"
    },
    {
      id: 82,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Koliko ima dvocifrenih brojeva koji se pišu jednakim ciframa (kao 11, 22, 33...)?",
      opcije: ["8", "9", "10", "12", "16"],
      odgovor: "9",
      objasnjenje: "To su brojevi: 11, 22, 33, 44, 55, 66, 77, 88, 99 - ima ih 9.",
      izvor: "zadatak 95, str. 31"
    },
    {
      id: 83,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Koliko ima brojeva u prvoj desetici (1 do 10) koji imaju dvocifrenog sledbenika (sledeći broj ima dve cifre)?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "2",
      objasnjenje: "To su brojevi 9 i 10 - njihovi sledbenici su 10 i 11.",
      izvor: "zadatak 96, str. 31"
    },
    {
      id: 84,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Đole je napisao 16 u obliku zbira 4 jednaka sabirka: 16 = ? + ? + ? + ?. Koji je broj Đole upisao?",
      opcije: ["8", "6", "4", "3", "2"],
      odgovor: "4",
      objasnjenje: "16 = 4+4+4+4",
      izvor: "zadatak 97, str. 31"
    },
    {
      id: 85,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Isekao si 4 kartončića od kartona i napisao brojeve 1, 3, 4 i 6. Kartončiće možeš premeštati, pa čak i okrenuti naopako (kartončić sa brojem 6 okrenut izgleda kao 9!). Koji je najveći zbir koji možeš dobiti sabiranjem ta četiri broja?",
      opcije: ["13", "14", "15", "17", "19"],
      odgovor: "17",
      objasnjenje: "Kad broj 6 okreneš, dobijaš 9: 1+3+4+9=17.",
      izvor: "zadatak 98, str. 32"
    },
    {
      id: 86,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Isekao si 4 kartončića od kartona i napisao brojeve 1, 2, 8 i 9. Kartončiće možeš premeštati, pa čak i okrenuti naopako (kartončić sa brojem 9 okrenut izgleda kao 6!). Koji je najmanji zbir koji možeš dobiti sabiranjem ta četiri broja?",
      opcije: ["13", "14", "15", "17", "19"],
      odgovor: "17",
      objasnjenje: "Kad broj 9 okreneš, dobijaš 6: 1+2+8+6=17.",
      izvor: "zadatak 99, str. 32"
    },
    {
      id: 87,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Na parkingu su stajali bicikli i automobili, i to isti broj automobila i bicikala. Ukupno je izbrojano 18 točkova. Koliko je bicikala bilo na parkingu?",
      opcije: ["3", "4", "5", "6", "8"],
      odgovor: "3",
      objasnjenje: "Svaki par (1 bicikl + 1 automobil) ima 2+4=6 točkova. 18 : 6 = 3 para, znači 3 bicikla.",
      izvor: "zadatak 100, str. 32"
    },
    {
      id: 88,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "U kavezu se nalaze zečevi i pilići. Ukupno imaju 4 glave i 10 nogu. Koliko tu ima zečeva (zec ima 4 noge, pile 2 noge)?",
      opcije: ["0", "1", "2", "3", "4"],
      odgovor: "1",
      objasnjenje: "Da su sve 4 životinje pilići, bilo bi 8 nogu. Višak od 2 noge (10-8) pripada jednom zecu.",
      izvor: "zadatak 101, str. 32"
    },
    {
      id: 89,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "U dvorištu su deca vozila bicikle (2 točka) i tricikle (3 točka), i bilo je bar jedan od svakog. Mama je izbrojala ukupno 10 točkova. Koliko je bicikala bilo u dvorištu?",
      opcije: ["2", "6", "8", "10", "12"],
      odgovor: "2",
      objasnjenje: "10 se mora rastaviti kao zbir dvojki i trojki uz bar jednu od svake: 2+2+3+3=10, dakle 2 bicikla i 2 tricikla.",
      izvor: "zadatak 102, str. 32"
    },
    {
      id: 90,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Milica i Milena su u svojim korpicama imale po 5 jabuka. Onda je Milena poklonila Milici jednu jabuku. Ko posle toga ima više jabuka i za koliko?",
      opcije: ["Milena, za 1 jabuku", "Milica, za 1 jabuku", "Milena, za 2 jabuke", "Milica, za 2 jabuke"],
      odgovor: "Milica, za 2 jabuke",
      objasnjenje: "Milica: 5+1=6, Milena: 5-1=4. Razlika je 2.",
      izvor: "zadatak 103, str. 33"
    },
    {
      id: 91,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "U dva kaveza bio je isti broj zečeva (ali ne znamo po koliko). Jedan zec je prešao iz prvog u drugi kavez. U kom kavezu je, posle toga, bilo više zečeva i za koliko?",
      opcije: ["U prvom, za 1", "U drugom, za 1", "U prvom, za 2", "U drugom, za 2", "Nemoguće izračunati"],
      odgovor: "U drugom, za 2",
      objasnjenje: "Prvi kavez gubi 1, drugi dobija 1 - razlika između njih postaje 2, u korist drugog.",
      izvor: "zadatak 104, str. 33"
    },
    {
      id: 92,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Joca i Moca imaju isti broj klikera (kliker=kuglica za igru). Ako Joca pokloni Moci jedan kliker, ko će posle toga imati više klikera i za koliko?",
      opcije: ["Joca, za 1", "Moca, za 1", "Joca, za 2", "Moca, za 2"],
      odgovor: "Moca, za 2",
      objasnjenje: "Moca dobija 1 (postaje veći za 1), Joca gubi 1 (postaje manji za 1) - razlika je 2.",
      izvor: "zadatak 105, str. 34"
    },
    {
      id: 93,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Joca je u svakom od svoja dva džepa imao isti broj klikera. Ako Joca izvadi iz levog džepa 2 klikera i prebaci ih u desni džep, u kom džepu će posle toga Joca imati više klikera i za koliko?",
      opcije: ["U levom, za 2", "U desnom, za 2", "U levom, za 4", "U desnom, za 4"],
      odgovor: "U desnom, za 4",
      objasnjenje: "Levi džep gubi 2, desni dobija 2 - razlika je 4, u korist desnog.",
      izvor: "zadatak 106, str. 34"
    },
    {
      id: 94,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Kaća ima 3 bombone više od Nade. Kaća je pojela 3 bombone, a Nada je od mame dobila još 5 bombona. Ko sada ima više bombona i za koliko?",
      opcije: ["Kaća, za 3", "Nada, za 3", "Kaća, za 5", "Nada, za 5"],
      odgovor: "Nada, za 5",
      objasnjenje: "Kad Kaća pojede 3 bombone, obe devojčice imaju isti broj. Onda Nada dobije još 5, pa je za 5 ispred.",
      izvor: "zadatak 107, str. 35"
    },
    {
      id: 95,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Filip je viši od Jelene, ali je niži od Tome, a Peđa i Filip su iste visine. Ko je najviši među njima?",
      opcije: ["Filip", "Jelena", "Toma", "Peđa", "Svi su iste visine"],
      odgovor: "Toma",
      objasnjenje: "Jelena < Filip = Peđa < Toma, pa je Toma najviši.",
      izvor: "zadatak 108, str. 35"
    },
    {
      id: 96,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Kaja je viša od Ane, ali niža od Maše, a Jelena je najniža od sve četiri devojčice. Na slici, devojčica koja drži mačku je najviša od svih. Kako se ona zove?",
      opcije: ["Kaja", "Ana", "Maša", "Jelena"],
      odgovor: "Maša",
      objasnjenje: "Redosled po visini: Jelena < Ana < Kaja < Maša, pa je Maša najviša.",
      izvor: "zadatak 109, str. 35"
    },
    {
      id: 97,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Na slici su tri praseta: Njuf, Njaf i Njif. Njihov drugar Njef, koji je najdeblji od svih, nije hteo da se slika. Njuf je debiji od Njafa, a Njaf je debiji od Njifa. Ko je najmršaviji?",
      opcije: ["Njuf", "Njef", "Njif", "Njaf"],
      odgovor: "Njif",
      objasnjenje: "Redosled: Njef > Njuf > Njaf > Njif, pa je Njif najmršaviji.",
      izvor: "zadatak 110, str. 36"
    },
    {
      id: 98,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Steva, Vlada i Darko su rešavali zadatke iz matematike. Zna se da je jedan dečak rešio 12 zadataka, drugi 13, a treći 14 zadataka. Takođe se zna da je Steva rešio manje zadataka nego Darko, a Darko manje nego Vlada. Koliko zadataka je rešio Darko?",
      opcije: ["11", "12", "13", "14", "Nemoguće je rešiti"],
      odgovor: "13",
      objasnjenje: "Steva < Darko < Vlada, pa je Steva=12, Darko=13, Vlada=14.",
      izvor: "zadatak 111, str. 36"
    },
    {
      id: 99,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Voja, Saša i Andrija su od papira napravili igračke: mačka, brodić, rodu i zmaja. Voja nije napravio ni brodić, ni mačku ni zmaja. Saša je napravio mačka i zmaja (dve igračke). Koju igračku je napravio Andrija?",
      opcije: ["Brodić", "Rodu", "Zmaja", "Mačku"],
      odgovor: "Brodić",
      objasnjenje: "Voja je napravio rodu (jedino što mu je ostalo). Saša je napravio mačka i zmaja. Andriji ostaje brodić.",
      izvor: "zadatak 112, str. 36"
    },
    {
      id: 100,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Zoran, Miša, Marko i Vlada nosili su stolice. Miša je nosio onoliko stolica koliko Marko i Vlada zajedno, a Zoran manje od Marka. Ko je nosio najviše stolica?",
      opcije: ["Zoran", "Marko", "Vlada", "Miša", "Nemoguće je odrediti"],
      odgovor: "Miša",
      objasnjenje: "Miša = Marko + Vlada, pa Miša ima više od svakog pojedinačno.",
      izvor: "zadatak 114, str. 37"
    },
    {
      id: 101,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Pera ima 20 dinara, a kliker košta 4 dinara. Koliko klikera može Pera da kupi?",
      opcije: ["1", "2", "3", "4", "5"],
      odgovor: "5",
      objasnjenje: "20 : 4 = 5",
      izvor: "zadatak 117, str. 39"
    },
    {
      id: 102,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Tetka Ljilja je brojala. Njena kokoška je tokom 10 dana svakog dana snela po jedno jaje. Ali, svakog drugog dana nailazile su ptice grabljivice i odnosile po jedno jaje. Koliko je jaja imala tetka Ljilja posle 10 dana?",
      opcije: ["20", "18", "14", "10", "5"],
      odgovor: "5",
      objasnjenje: "Kokoška snese 10 jaja, ali grabljivice odnesu tačno polovinu (svakog drugog dana) - ostaje 5.",
      izvor: "zadatak 118, str. 39"
    },
    {
      id: 103,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Miki je slavio treći rođendan i izabrao 3 različite svećice za svoju okruglu tortu. Na koliko različitih načina može Mikijeva mama da rasporedi svećice na torti u krug (po obodu)?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "2",
      objasnjenje: "Kad fiksiramo jednu sveću, preostale dve se mogu rasporediti na 2 načina (levo/desno).",
      izvor: "zadatak 119, str. 39"
    },
    {
      id: 104,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Dok je šetao sa bakom, unuk je pojeo 5 bombona. Dok je baka sedela i pila kafu, unuk je pojeo 2 bombone manje nego dok je šetao. Koliko je ukupno bombona unuk pojeo?",
      opcije: ["7", "8", "9", "10", "14"],
      odgovor: "8",
      objasnjenje: "5 + (5-2) = 5+3 = 8",
      izvor: "zadatak 120, str. 40"
    },
    {
      id: 105,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Dok je šetao sa bakom, unuk je upitao: \"Koliko, bako, imaš jabuka u toj kesi?\" A baka je odgovorila: \"Nedostaju mi 3 jabuke, pa da ih bude tačno 20.\" Koliko jabuka je baka imala u kesi?",
      opcije: ["20", "18", "17", "15", "3"],
      odgovor: "17",
      objasnjenje: "20 − 3 = 17",
      izvor: "zadatak 122, str. 40"
    },
    {
      id: 106,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "U prvoj kućici živi porodica sa jednim detetom, u drugoj porodica sa 2 deteta, i tako redom do pete kućice u kojoj živi petoro dece. Koliko ukupno dece žive u ovih 5 kućica?",
      opcije: ["5", "7", "9", "10", "15"],
      odgovor: "15",
      objasnjenje: "1+2+3+4+5=15",
      izvor: "zadatak 124, str. 41"
    },
    {
      id: 107,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Mišo je presekao makazama kanap na 4 mesta. Koliko je parčića kanapa dobio?",
      opcije: ["4", "5", "6", "7", "8"],
      odgovor: "5",
      objasnjenje: "Sečenjem na 4 mesta konopac se deli na 5 delova (broj delova je uvek za 1 veći od broja mesta sečenja).",
      izvor: "zadatak 131, str. 45"
    },
    {
      id: 108,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Mišo je presekao makazama kanap na 10 mesta. Koliko je parčića kanapa dobio?",
      opcije: ["10", "11", "15", "18", "20"],
      odgovor: "11",
      objasnjenje: "Broj delova je uvek za 1 veći od broja mesta sečenja: 10+1=11.",
      izvor: "zadatak 132, str. 45"
    },
    {
      id: 109,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Kanap treba podeliti na 5 delova. Na koliko mesta ga treba seći?",
      opcije: ["4", "5", "6", "7", "10"],
      odgovor: "4",
      objasnjenje: "Za 5 delova treba seći na 4 mesta (za 1 manje od broja delova).",
      izvor: "zadatak 133, str. 45"
    },
    {
      id: 110,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Voja je pred sobom imao štanglu čokolade podeljenu na 4 kvadratića (znači ima 3 mesta za lomljenje - žljeba). Lomio je tačno po žljebovima. Koliko je jednakih delova dobio?",
      opcije: ["4", "5", "6", "7", "8"],
      odgovor: "4",
      objasnjenje: "Štangla ima 4 kvadratića, pa lomljenjem po svim žlebovima dobija se 4 dela.",
      izvor: "zadatak 134, str. 46"
    },
    {
      id: 111,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Ista štangla čokolade (4 kvadratića, 3 žljeba). Koliko lomljenja treba Voja da izvrši, tačno po žljebovima, da bi dobio sva 4 jednaka dela?",
      opcije: ["6", "5", "4", "3", "2"],
      odgovor: "3",
      objasnjenje: "Za 4 dela potrebna su 3 lomljenja (broj lomljenja je uvek za 1 manji od broja delova).",
      izvor: "zadatak 135, str. 46"
    },
    {
      id: 112,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Čokolada je podeljena na kvadratiće žljebovima. Koliko lomljenja treba da izvršimo, tačno po žljebovima, da bismo dobili 6 jednakih delova?",
      opcije: ["6", "5", "4", "3", "2"],
      odgovor: "5",
      objasnjenje: "Svakim lomom broj delova raste za 1, počevši od 1 dela. Za 6 delova treba 5 lomova.",
      izvor: "zadatak 136, str. 46"
    },
    {
      id: 113,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Čokolada je podeljena na kvadratiće žljebovima. Koliko lomljenja treba da izvršimo, tačno po žljebovima, da bismo dobili 8 jednakih delova?",
      opcije: ["6", "7", "8", "9", "10"],
      odgovor: "7",
      objasnjenje: "Za 8 delova treba 7 lomova (svaki lom dodaje tačno 1 deo).",
      izvor: "zadatak 137, str. 46"
    },
    {
      id: 114,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Zec i jež su bili udaljeni 20 metara jedan od drugog kad su krenuli jedno drugom u susret. Kad zec pređe 13 metara, a jež 2 metra, koliko će im još metara ostati do susreta?",
      opcije: ["1 metar", "2 metra", "3 metra", "4 metra", "5 metara"],
      odgovor: "5 metara",
      objasnjenje: "Zajedno su prešli 13+2=15 metara. Ostalo im je 20−15=5 metara.",
      izvor: "zadatak 138, str. 46"
    },
    {
      id: 115,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Maša i Daša se prezivaju Nikolić i Petrović (svaka drugačije), i žive u različitim kućama. Zna se da Maša i Petrovićeva žive u različitim kućama. Kako se Daša preziva?",
      opcije: ["Nikolić", "Petrović", "Petronijević", "Nikolajević"],
      odgovor: "Petrović",
      objasnjenje: "Pošto Maša i \"Petrovićeva\" žive u različitim kućama, to znači da Maša nije Petrović. Znači Maša je Nikolić, a Daša je Petrović.",
      izvor: "zadatak 139, str. 47"
    },
    {
      id: 116,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Kapetan broda je ugledao kita u 11 sati. Kit je plivao pored broda tačno 3 sata, a onda se udaljio. U koliko sati se kit udaljio od broda?",
      opcije: ["Tačno u podne", "U 13 sati", "U 14 sati", "U 4 sata"],
      odgovor: "U 14 sati",
      objasnjenje: "11 + 3 = 14 sati (2 posle podne).",
      izvor: "zadatak 140, str. 47"
    },
    {
      id: 117,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Vladan je za Novu godinu dobio voz sa 7 vagona. Imao je 4 čokoladice, a njegov brat 4 bombone. Brat počinje da broji vagone od početka i u svaki od prva 4 vagona stavlja po 1 bombonu. Vladan broji vagone od kraja i u svaki od poslednja 4 vagona (računajući od kraja) stavlja po 1 čokoladicu. Koja od sledećih rečenica će, posle toga, biti tačna?",
      opcije: [
        "U svakom vagončiću je bio po jedan slatkiš.",
        "Samo u jednom vagončiću biće dva različita slatkiša.",
        "Ukupno je u vagončićima bilo 7 slatkiša.",
        "Jedan vagončić je ostao bez slatkiša."
      ],
      odgovor: "Samo u jednom vagončiću biće dva različita slatkiša.",
      objasnjenje: "Voz ima 7 vagona, pa je četvrti vagon (brojeći od početka) ujedno i četvrti vagon brojeći od kraja - isti vagon dobija i bombonu i čokoladicu.",
      izvor: "zadatak 141, str. 48"
    },
    {
      id: 118,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Dva putnika su se dogovorila da se sretnu u petom vagonu jednog voza. Koliko vagona ima taj voz, ako je prvi putnik seo u peti vagon od početka, a drugi putnik u peti vagon \"s kraja\", i tu su se sreli?",
      opcije: ["6", "7", "8", "9", "10"],
      odgovor: "9",
      objasnjenje: "5 + 5 − 1 = 9 (peti vagon se broji samo jednom).",
      izvor: "zadatak 142, str. 48"
    },
    {
      id: 119,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "U vrsti stoji ukupno 7 dečaka. Vasa je peti sleva. Na kom se mestu Vasa nalazi kada brojimo sdesna?",
      opcije: ["Na prvom", "Na drugom", "Na trećem", "Na četvrtom", "Ne može se odrediti"],
      odgovor: "Na trećem",
      objasnjenje: "7 − 5 + 1 = 3",
      izvor: "zadatak 143, str. 48"
    },
    {
      id: 120,
      kategorija: "logicke-zagonetke",
      tezina: 1,
      tekst: "Prva kornjača je kazala da ima šest i po godina, a druga je kazala da ima osam godina. Koja kornjača se ranije izlegla (kornjače se legu iz jaja)?",
      opcije: ["Prva", "Druga", "Istovremeno", "Ne znamo koje godine je to bilo"],
      odgovor: "Druga",
      objasnjenje: "Druga kornjača je starija (8 > 6,5), što znači da se ranije izlegla.",
      izvor: "zadatak 144, str. 49"
    },
    {
      id: 121,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Pogledaj ovaj kvadrat brojeva:\n2 9 4\n7 5 3\n6 1 8\nU njemu zbir svakog reda, svake kolone i obe dijagonale iznosi 15. Koliko od ovih 6 tvrdnji je NETAČNO: (1) zbir 1. reda=15, (2) zbir 1. kolone=15, (3) zbir jedne dijagonale=15, (4) zbir druge dijagonale=15, (5) zbir 3. kolone=15, (6) zbir 2. reda=15?",
      opcije: ["0", "1", "2", "3", "4"],
      odgovor: "0",
      objasnjenje: "Ovo je \"čarobni kvadrat\" - baš svaki red, kolona i dijagonala daju zbir 15. Sve tvrdnje su tačne, nema netačnih.",
      izvor: "zadatak 145, str. 49"
    },
    {
      id: 122,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Kosta i Aleksa treba, svaki od njih, da se popnu po jednom na svako od 3 drveta. Koliko će ukupno penjanja biti?",
      opcije: ["3", "4", "6", "8", "9"],
      odgovor: "6",
      objasnjenje: "Svaki dečak se penje 3 puta (na 3 drveta): 3+3=6.",
      izvor: "zadatak 146, str. 50"
    },
    {
      id: 123,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Milena želi da na tacni rasporedi krušku, jabuku i grozd (svako voće jednom) da iznenadi tetka Ljilju. Na koliko različitih načina to može da uradi?",
      opcije: ["3", "4", "6", "8", "9"],
      odgovor: "6",
      objasnjenje: "3 različita voća se mogu rasporediti na 3×2×1=6 načina.",
      izvor: "zadatak 147, str. 50"
    },
    {
      id: 124,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Mila je nacrtala 3 jabuke i želi svaku da oboji drugom bojom, imajući crvenu, žutu i zelenu bojicu (svaka boja se koristi tačno jednom). Na koliko različitih načina Mila može to da uradi?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "6",
      objasnjenje: "3 boje na 3 jabuke - 3×2×1=6 rasporeda.",
      izvor: "zadatak 148, str. 50"
    },
    {
      id: 125,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Zastavu treba obojiti sa 3 vodoravne trake - jednom crvenom, jednom plavom i jednom belom bojom, svaki put u drugačijem rasporedu. Na koliko različitih načina je to moguće?",
      opcije: ["3", "6", "7", "8", "9"],
      odgovor: "6",
      objasnjenje: "3 boje na 3 trake - 3×2×1=6 rasporeda.",
      izvor: "zadatak 149, str. 51"
    },
    {
      id: 126,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Maja ima 2 bluze i 3 suknjice. Svaka njena bluza slaže se sa svakom od suknjica. Na koliko različitih načina Maja može da se obuče?",
      opcije: ["5", "6", "7", "8", "9"],
      odgovor: "6",
      objasnjenje: "2 bluze × 3 suknjice = 6 kombinacija.",
      izvor: "zadatak 150, str. 51"
    },
    {
      id: 127,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "U plesnu školu upisala su se 3 dečaka i 3 devojčice. Koliko različitih plesnih parova može da napravi njihov učitelj plesa, ako jedan par uvek čine 1 dečak i 1 devojčica?",
      opcije: ["5", "6", "7", "8", "9"],
      odgovor: "9",
      objasnjenje: "3 dečaka × 3 devojčice = 9 mogućih parova.",
      izvor: "zadatak 151, str. 52"
    },
    {
      id: 128,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Imamo 3 trougla i 3 kruga. Svaki trougao je povezan (uparen) sa svakim krugom. Koliko ukupno ima takvih parova?",
      opcije: ["3", "6", "9", "12", "15"],
      odgovor: "9",
      objasnjenje: "3 trougla × 3 kruga = 9 parova.",
      izvor: "zadatak 152, str. 52"
    },
    {
      id: 129,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Koliko se dvocifrenih brojeva može napisati pomoću cifara 1, 2 i 3 (cifre mogu da se ponavljaju, npr. 11, 22...)?",
      opcije: ["3", "4", "5", "6", "9"],
      odgovor: "9",
      objasnjenje: "Za svaku od 3 cifre na mestu desetica, ide bilo koja od 3 cifre na mestu jedinica: 3×3=9.",
      izvor: "zadatak 153, str. 53"
    },
    {
      id: 130,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Koliko ima dvocifrenih brojeva koji se mogu napisati pomoću cifara 1, 2, 3 i 4 (cifre mogu da se ponavljaju)?",
      opcije: ["9", "12", "14", "16", "18"],
      odgovor: "16",
      objasnjenje: "4 cifre na mestu desetica × 4 cifre na mestu jedinica = 16.",
      izvor: "zadatak 154, str. 53"
    },
    {
      id: 131,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Koliko ima dvocifrenih brojeva koji se mogu napisati pomoću cifara 0, 1 i 3 (cifre mogu da se ponavljaju, ali broj ne sme počinjati cifrom 0)?",
      opcije: ["3", "4", "5", "6", "8"],
      odgovor: "6",
      objasnjenje: "To su brojevi: 10, 11, 13, 30, 31, 33 - ima ih 6.",
      izvor: "zadatak 155, str. 53"
    },
    {
      id: 132,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Koliko ima dvocifrenih brojeva kojima zbir cifara iznosi 1?",
      opcije: ["1", "2", "10", "11", "12"],
      odgovor: "1",
      objasnjenje: "Postoji samo jedan takav broj - to je broj 10 (1+0=1).",
      izvor: "zadatak 156, str. 53"
    },
    {
      id: 133,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Koliko ima dvocifrenih brojeva kojima zbir cifara iznosi 2?",
      opcije: ["1", "2", "10", "11", "12"],
      odgovor: "2",
      objasnjenje: "Postoje dva takva broja: 11 (1+1=2) i 20 (2+0=2).",
      izvor: "zadatak 157, str. 53"
    },
    {
      id: 134,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "U jednoj porodici su dva brata i svaki od njih ima jednu (istu) sestru. Koliko ima dece u toj porodici?",
      opcije: ["2", "3", "4", "5", "Ne može se izračunati"],
      odgovor: "3",
      objasnjenje: "Jedna devojčica je istovremeno sestra i jednom i drugom bratu - dakle 2 brata + 1 sestra = 3 dece.",
      izvor: "zadatak 163, str. 55"
    },
    {
      id: 135,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "U jednoj porodici su dve sestre i svaka od njih ima ista dva brata. Koliko ima dece u toj porodici?",
      opcije: ["2", "3", "4", "5", "Ne može se izračunati"],
      odgovor: "4",
      objasnjenje: "Ta dva brata su istovremeno braća obema sestrama - dakle 2 sestre + 2 brata = 4 dece.",
      izvor: "zadatak 164, str. 55"
    },
    {
      id: 136,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Svaki od petorice braće ima jednu (istu) sestru. Koliko dece ima u toj porodici?",
      opcije: ["2", "3", "4", "5", "6"],
      odgovor: "6",
      objasnjenje: "Petorica braće + 1 zajednička sestra = 6 dece.",
      izvor: "zadatak 165, str. 55"
    },
    {
      id: 137,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Marina ima 3 brata i 2 sestre. Koliko braće i sestara ima njen brat Marko (koji je jedan od te trojice braće)?",
      opcije: ["2 brata i 2 sestre", "1 brata i 2 sestre", "2 brata i 1 sestru", "2 brata i 3 sestre"],
      odgovor: "2 brata i 3 sestre",
      objasnjenje: "Sa Markove tačke gledišta: njegova braća su preostala 2 brata (3−1), a njegove sestre su Marina i njene 2 sestre - ukupno 3 sestre.",
      izvor: "zadatak 166, str. 56"
    },
    {
      id: 138,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Joca je imao pet bombona. Sestrama je dao sve osim dve. Koliko mu je bombona ostalo?",
      opcije: ["2", "3", "4", "5", "Ne može se izračunati"],
      odgovor: "2",
      objasnjenje: "\"Dao je sve osim dve\" znači da su mu ostale baš te dve bombone.",
      izvor: "zadatak 167, str. 56"
    },
    {
      id: 139,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Tetka Mara pije čaj ujutru u pola sedam (6:30), a tetka Ljilja pije čaj ujutru u pola devet (8:30). Koliko sati bi tetka Mara trebalo da čeka tetka Ljilju da zajedno piju čaj?",
      opcije: ["1 sat", "2 sata", "3 sata", "Pola sata", "Nemoguće izračunati"],
      odgovor: "2 sata",
      objasnjenje: "Od 6:30 do 8:30 prođu tačno 2 sata.",
      izvor: "zadatak 169, str. 56"
    },
    {
      id: 140,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Svaku kamilu možeš nacrtati sa jednom grbom ili sa dve grbe (2 izbora za svaku kamilu). Ako crtaš sliku sa 2 kamile, koliko različitih slika možeš napraviti?",
      opcije: ["4", "3", "2", "1", "6"],
      odgovor: "4",
      objasnjenje: "2 izbora za prvu kamilu × 2 izbora za drugu kamilu = 4 slike.",
      izvor: "zadatak 173, str. 59"
    },
    {
      id: 141,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Da li pažljivo čitaš? Dve jednogrbe kamile i tri dvogrbe kamile - koliko tu ima nogu?",
      opcije: ["6", "8", "12", "16", "20"],
      odgovor: "20",
      objasnjenje: "Broj grba ne utiče na broj nogu! Svaka kamila (svejedno koliko grba ima) ima 4 noge. Ukupno 5 kamila × 4 noge = 20.",
      izvor: "zadatak 174, str. 59"
    },
    {
      id: 142,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Na cvetićima su napisani računi: 1+4, 4+3, 2+3, 5-5, 6-2, 6-1, 3+3, 0+5. Kad rešiš sve, oboj žutom bojom samo one cvetiće na kojima je rezultat 5. Koliko ima žutih cvetića?",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "4",
      objasnjenje: "Rezultat 5 imaju: 1+4=5, 2+3=5, 6-1=5, 0+5=5 - to je 4 cvetića.",
      izvor: "zadatak 176, str. 60"
    },
    {
      id: 143,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Snežana je donela Ljutku (jednom od 7 patuljaka) 3 bombone, a Uči je donela 3 bombone više nego Ljutku. Svim ostalim patuljcima (njih 5) donela je samo po jednu bombonu. Koliko je ukupno bombona donela Snežana?",
      opcije: ["14", "12", "9", "6", "5"],
      odgovor: "14",
      objasnjenje: "Ljutko: 3, Uči: 3+3=6, ostalih 5 patuljaka: 5×1=5. Ukupno: 3+6+5=14.",
      izvor: "zadatak 177, str. 61"
    },
    {
      id: 144,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Na tri gomile nalaze se klikeri. Na prvoj gomili ima 3 klikera, na drugoj gomili ima 2 klikera više nego na prvoj, a na trećoj gomili ima onoliko klikera koliko na prvoj i drugoj gomili zajedno. Koliko ima ukupno klikera na sve tri gomile?",
      opcije: ["10", "14", "16", "18", "20"],
      odgovor: "16",
      objasnjenje: "Prva: 3, druga: 3+2=5, treća: 3+5=8. Ukupno: 3+5+8=16.",
      izvor: "zadatak 178, str. 61"
    },
    {
      id: 145,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "U kutiji se nalazi 20 kuglica - žute, zelene, plave i crvene. Zna se da 17 kuglica nisu zelene, da crvenih ima 5, a da 12 kuglica nisu žute. Koliko ima plavih kuglica u toj kutiji?",
      opcije: ["2", "3", "4", "5", "6"],
      odgovor: "4",
      objasnjenje: "Zelenih: 20−17=3. Žutih: 20−12=8. Crvenih: 5. Plavih: 20−3−8−5=4.",
      izvor: "zadatak 179, str. 61"
    },
    {
      id: 146,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "U prazan kvadratić upiši bilo koji broj: □ + (7−5) − 2 = ? Šta primećuješ?",
      opcije: ["Nema rešenja", "Zadatak ima više rešenja (svaki broj može biti rešenje)"],
      odgovor: "Zadatak ima više rešenja (svaki broj može biti rešenje)",
      objasnjenje: "(7−5)−2 = 0, pa je rezultat uvek jednak broju koji upišeš u kvadratić.",
      izvor: "zadatak 183, str. 63"
    },
    {
      id: 147,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "U računu M + M = 6, jedno slovo krije jednu cifru (ista slova kriju iste cifre). Koju cifru krije slovo M?",
      opcije: ["3", "4", "7", "8"],
      odgovor: "3",
      objasnjenje: "M + M = 6, znači 2×M=6, pa je M=3.",
      izvor: "zadatak 185, str. 63"
    },
    {
      id: 148,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "U računu N + N = Б6 (gde Б6 predstavlja dvocifreni broj), istim ciframa odgovaraju ista slova, a različitim ciframa različita slova. Koja cifra se krije iza slova N?",
      opcije: ["3", "4", "7", "8"],
      odgovor: "8",
      objasnjenje: "N+N mora dati dvocifren broj koji se završava na 6. Jedino 8+8=16 to zadovoljava (N=8, Б=1).",
      izvor: "zadatak 186, str. 63"
    },
    {
      id: 149,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Ako različita slova predstavljaju različite cifre, koju cifru predstavlja (skriva) slovo N u ovom računu: M + 1 = EN (EN je dvocifren broj)?",
      opcije: ["0", "1", "5", "9", "Ne može se odrediti"],
      odgovor: "0",
      objasnjenje: "M+1 mora biti dvocifren broj, pa je M=9 (najveća cifra), 9+1=10, znači E=1, N=0.",
      izvor: "zadatak 187, str. 64"
    },
    {
      id: 150,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Ako različita slova predstavljaju različite cifre, koju cifru predstavlja (skriva) slovo M u ovom računu: M + E = EN (EN je dvocifren broj)?",
      opcije: ["3", "5", "8", "9", "Ne može se odrediti"],
      odgovor: "9",
      objasnjenje: "Jedino rešenje je M=9, E=1, N=0, jer je 9+1=10.",
      izvor: "zadatak 188, str. 64"
    },
    {
      id: 151,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "U svakoj od tri kutije nalazi se po jedan kliker: crveni, zeleni ili žuti. Kutije su označene: 1. \"Crveni kliker\", 2. \"Žuti kliker\", 3. \"Crveni ili zeleni kliker\". Svi natpisi na kutijama su POGREŠNI! Koje je boje kliker u srednjoj kutiji (kutija 2)?",
      opcije: ["Žuti", "Zeleni", "Crveni", "Zeleni ili žuti", "Nemoguće je otkriti"],
      odgovor: "Crveni",
      objasnjenje: "Kutija 3 (natpis 'crveni ili zeleni') mora sadržati žuti (jedino što nije crveno ni zeleno). Kutija 1 (natpis 'crveni') ne sme biti crvena ni žuta (žuta je zauzeta) - mora biti zelena. Ostaje da kutija 2 (natpis 'žuti') sadrži crveni kliker.",
      izvor: "zadatak 189, str. 64"
    },
    {
      id: 152,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "U kutiji se nalazi 10 belih i 5 crvenih kuglica. Koliko najmanje kuglica treba da izvadimo zatvorenih očiju iz kutije, da bismo bili SIGURNI da smo izvadili 1 belu kuglicu?",
      opcije: ["2", "3", "4", "5", "6"],
      odgovor: "6",
      objasnjenje: "U najgorem slučaju prvo izvučemo svih 5 crvenih, pa nam sledeća (6.) mora biti bela.",
      izvor: "zadatak 190, str. 64"
    },
    {
      id: 153,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "U kutiji se nalazi 10 belih i 5 crvenih kuglica. Koliko najmanje kuglica treba da izvadimo zatvorenih očiju, da bismo bili SIGURNI da smo izvadili 1 crvenu kuglicu?",
      opcije: ["15", "12", "11", "10", "9"],
      odgovor: "11",
      objasnjenje: "U najgorem slučaju prvo izvučemo svih 10 belih, pa nam sledeća (11.) mora biti crvena.",
      izvor: "zadatak 191, str. 64"
    },
    {
      id: 154,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "U kutiji se nalazi 10 belih i 5 crvenih kuglica. Koliko najmanje kuglica treba da izvadimo zatvorenih očiju, da bismo bili SIGURNI da smo izvadili 2 kuglice RAZLIČITIH boja?",
      opcije: ["10", "11", "12", "13", "15"],
      odgovor: "11",
      objasnjenje: "U najgorem slučaju prvo izvučemo svih 10 belih (iste boje), pa nam sledeća (11.) mora biti crvena - druge boje.",
      izvor: "zadatak 192, str. 64"
    },
    {
      id: 155,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Na igralištu se igralo 7 devojčica. Među njima su bile 3 devojčice sa crvenim majicama i 6 devojčica sa belim mašnicama. Koliko IMA mogućnosti za broj devojčica koje su imale i crvenu majicu i belu mašnicu?",
      opcije: ["0", "1", "2", "3", "4"],
      odgovor: "2",
      objasnjenje: "Broj devojčica sa oba obeležja mora biti bar 3+6-7=2 (najmanje), a najviše min(3,6)=3. Dakle moguće su 2 ili 3 - to su 2 mogućnosti.",
      izvor: "zadatak 193, str. 65"
    },
    {
      id: 156,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Od kuće do drveta ima 12 metara, a od kuće do bunara ima 21 metar (drvo i bunar su u istom pravcu od kuće, drvo je bliže). Koliko metara ima od drveta do bunara?",
      opcije: ["33", "31", "13", "9", "8"],
      odgovor: "9",
      objasnjenje: "21 − 12 = 9",
      izvor: "zadatak 194, str. 66"
    },
    {
      id: 157,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Mogu li dva oca i dva sina da podele tri jabuke tako da svaki dobije po jednu celu jabuku?",
      opcije: ["Ne mogu", "Mogu, ako preseku jednu jabuku", "Mogu, ako su to deda, njegov sin i unuk", "Mogu, ako prepolove svaku jabuku"],
      odgovor: "Mogu, ako su to deda, njegov sin i unuk",
      objasnjenje: "Deda je otac, sin je i otac i sin, unuk je sin - to su samo 3 osobe (\"dva oca\" i \"dva sina\"), pa im je dovoljne 3 jabuke.",
      izvor: "zadatak 195, str. 66"
    },
    {
      id: 158,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Vera se rodila 2 godine posle Jelene. Jelena sada ima 7 godina. Koliko godina ima Vera?",
      opcije: ["9", "8", "7", "6", "5"],
      odgovor: "5",
      objasnjenje: "Vera je 2 godine mlađa: 7 − 2 = 5.",
      izvor: "zadatak 196, str. 66"
    },
    {
      id: 159,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Ana je sada 3 godine starija od Nikole. Koliko će godina ona biti starija od Nikole kroz 5 godina?",
      opcije: ["2 godine", "3 godine", "4 godine", "5 godina", "6 godina"],
      odgovor: "3 godine",
      objasnjenje: "Razlika u godinama se nikad ne menja - uvek ostaje 3 godine.",
      izvor: "zadatak 197, str. 66"
    },
    {
      id: 160,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Ana ima 5 godina, a zajedno sa Verom ima 12 godina. Koliko će godina one imati zajedno kroz 2 godine?",
      opcije: ["12", "16", "17", "18", "20"],
      odgovor: "16",
      objasnjenje: "Svaka od njih ostari 2 godine, pa zbir raste za 2+2=4: 12+4=16.",
      izvor: "zadatak 198, str. 66"
    },
    {
      id: 161,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Ana ima 4 godine, a zajedno sa Verom ima 7 godina. Koliko su one godina imale zajedno pre 2 godine?",
      opcije: ["6", "5", "4", "3", "2"],
      odgovor: "3",
      objasnjenje: "Pre 2 godine je svaka bila 2 godine mlađa, pa je zbir bio manji za 4: 7−4=3.",
      izvor: "zadatak 199, str. 66"
    },
    {
      id: 162,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Ana i Vesna imaju zajedno 10 godina. Koliko će godina one imati zajedno kroz 3 godine?",
      opcije: ["12", "14", "16", "18", "20"],
      odgovor: "16",
      objasnjenje: "Zbir raste za 3+3=6: 10+6=16.",
      izvor: "zadatak 200, str. 66"
    },
    {
      id: 163,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Pera je rođen 30. decembra 2012. godine, a Nikola je tri dana mlađi od Pere. Kada je rođen Nikola?",
      opcije: ["27. januara 2012.", "27. januara 2013.", "31. januara 2013.", "1. januara 2013.", "2. januara 2013."],
      odgovor: "2. januara 2013.",
      objasnjenje: "30. decembar + 3 dana = 31. decembar, 1. januar, 2. januar (decembar ima 31 dan).",
      izvor: "zadatak 201, str. 67"
    },
    {
      id: 164,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Pera i Nikola mere visinu. Ako je Pera mlađi i nije viši od Nikole, da li to onda znači da je on niži od Nikole?",
      opcije: ["Naravno da je Pera niži", "Nikola je niži od Pere", "Pera je mlađi, pa je zato niži", "Ne mora da znači, jer mogu da budu iste visine"],
      odgovor: "Ne mora da znači, jer mogu da budu iste visine",
      objasnjenje: "\"Nije viši\" znači niži ILI iste visine - ne mora značiti da je niži.",
      izvor: "zadatak 202, str. 67"
    },
    {
      id: 165,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Puž puzi po stubu visine 5 metara. Svaki dan se popne 2 metra, a svake noći sklizne nazad 1 metar. Kroz koliko dana će on stići na vrh?",
      opcije: ["7", "6", "5", "4", "3"],
      odgovor: "4",
      objasnjenje: "Dan1: 0→2→(noć)1. Dan2: 1→3→(noć)2. Dan3: 2→4→(noć)3. Dan4: 3→5 - stigao je na vrh!",
      izvor: "zadatak 204, str. 68"
    },
    {
      id: 166,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Stub je visok 10 metara. Puž se penje 3 metra tokom dana, ali noću, dok odmara, sklizne natrag 2 metra. Kog dana će puž stići na vrh stuba?",
      opcije: ["6", "7", "8", "9", "10"],
      odgovor: "8",
      objasnjenje: "Svaki pun dan-noć ciklus puž napreduje samo 1 metar (3-2), ali poslednjeg dana ne klizi nazad. Posle 7 noći je na 7m, osmog dana se popne za 3m i stigne na 10m.",
      izvor: "zadatak 205, str. 68"
    },
    {
      id: 167,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Mama dinosaurus je snela nekoliko jaja. Dva jaja su joj ispala i razbila se. Tri jaja joj je ukrao strašni komšija. Iz ostalih jaja se izleglo 4 mladunčeta dinosaurusa. Koliko je jaja snela mama dinosaurus?",
      opcije: ["6", "8", "9", "10", "12"],
      odgovor: "9",
      objasnjenje: "2 (razbijena) + 3 (ukradena) + 4 (izlegla) = 9",
      izvor: "zadatak 206, str. 69"
    },
    {
      id: 168,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Na levom tasu terazija nalaze se lubenica i teg od 3 kg, a na desnom tasu je teg od 10 kg. Terazije su u ravnoteži. Koliko kilograma ima lubenica?",
      opcije: ["6", "7", "8", "9", "10"],
      odgovor: "7",
      objasnjenje: "Lubenica + 3 kg = 10 kg, pa lubenica ima 10−3=7 kg.",
      izvor: "zadatak 182, str. 62"
    },
    {
      id: 169,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Kosmonauti drže table na kojima su redom upisani brojevi prve desetice (1 do 10), ali nekih brojeva nema: 10, 9, 8, __, 6, 5, 4, __, 2, 1. Koliki je zbir brojeva koji nisu upisani?",
      opcije: ["8", "9", "10", "11", "12"],
      odgovor: "10",
      objasnjenje: "Nedostaju brojevi 7 i 3, pa je njihov zbir 7+3=10.",
      izvor: "Mislisa 2019, 1. razred, zad. 2, str. 104"
    },
    {
      id: 170,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Napiši slovo K desno od Š; slovo O levo od (novoformiranog) L, a desno od K; i slovo A desno od L. Koja je reč nastala?",
      opcije: ["LAKOŠ", "KOŠLA", "ŠKOLA", "ŠOLAK", "KALOŠ"],
      odgovor: "ŠKOLA",
      objasnjenje: "Redom dobijamo: Š, ŠK, ŠKOL (O ide između K i L), pa na kraju ŠKOLA (A na kraju).",
      izvor: "Mislisa 2019, 1. razred, zad. 3, str. 104"
    },
    {
      id: 171,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Jedan jarac, tri vrapca i jedan konj - koliko oni ukupno imaju nogu?",
      opcije: ["13", "14", "15", "16", "18"],
      odgovor: "14",
      objasnjenje: "Jarac 4 + vrapci 3×2=6 + konj 4 = 14.",
      izvor: "Mislisa 2019, 1. razred, zad. 5, str. 105"
    },
    {
      id: 172,
      kategorija: "logicke-zagonetke",
      tezina: 1,
      tekst: "Jaša je viši od Raše, a Raša je viši od Saše. Ko je najniži?",
      opcije: ["Raša", "Saša", "Jaša", "Miša", "Maša"],
      odgovor: "Saša",
      objasnjenje: "Jaša > Raša > Saša, pa je Saša najniži.",
      izvor: "Mislisa 2019, 1. razred, zad. 6, str. 106"
    },
    {
      id: 173,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Pera je broju 9 dodao dva različita broja i dobio zbir 10. Koje je brojeve Pera dodao broju 9?",
      opcije: ["1 i 2", "0 i 2", "0 i 1", "2 i 0", "0 i 0"],
      odgovor: "0 i 1",
      objasnjenje: "9+0+1=10, a 0 i 1 su različiti brojevi.",
      izvor: "Mislisa 2019, 1. razred, zad. 7, str. 106"
    },
    {
      id: 174,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Na grani je sedelo 7 ptica. Sve, osim 3, su odletele. Koliko ptica je odletelo sa grane?",
      opcije: ["2", "3", "4", "5", "6"],
      odgovor: "4",
      objasnjenje: "7 − 3 = 4 ptice su odletele (3 su ostale).",
      izvor: "Mislisa 2019, 1. razred, zad. 8, str. 106"
    },
    {
      id: 175,
      kategorija: "sabiranje-oduzimanje",
      tezina: 1,
      tekst: "Na grani je sedelo 7 ptica. Sve, osim 3, su odletele. Koliko ptica je ostalo na grani?",
      opcije: ["2", "3", "4", "5", "6"],
      odgovor: "3",
      objasnjenje: "U tekstu piše da su sve OSIM 3 odletele - znači 3 su ostale.",
      izvor: "Mislisa 2019, 1. razred, zad. 9, str. 106"
    },
    {
      id: 176,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Zamisli jedan jednocifren broj manji od 9. Dodaj mu 5, a zatim tom zbiru dodaj 4. Od dobijenog zbira oduzmi broj koji si zamislio. Koji je tvoj rezultat?",
      opcije: ["4", "5", "9", "13", "14"],
      odgovor: "9",
      objasnjenje: "Kad god oduzmeš isti broj koji si dodao, on se poništi: ostaje samo 5+4=9, bez obzira koji si broj zamislio.",
      izvor: "Mislisa 2019, 1. razred, zad. 12, str. 107"
    },
    {
      id: 177,
      kategorija: "logicke-zagonetke",
      tezina: 2,
      tekst: "Goran je niži od Ranka. Marija je niža od Sanje, ali viša od Ranka. Ko je najviši?",
      opcije: ["Goran", "Ranko", "Marija", "Sanja", "Nemoguće je odrediti"],
      odgovor: "Sanja",
      objasnjenje: "Redosled po visini: Goran < Ranko < Marija < Sanja, pa je Sanja najviša.",
      izvor: "Mislisa 2019, 1. razred, zad. 14, str. 108"
    },
    {
      id: 178,
      kategorija: "slikovne-zagonetke",
      tezina: 1,
      tekst: "Na slici vidimo buba-maru. Ona ima 6 nogu. Koliko ima tačkica na njenim leđima?",
      slika: "<svg viewBox=\"0 0 400 200\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><line x1=\"150\" y1=\"82\" x2=\"85\" y2=\"58\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"82\" x2=\"315\" y2=\"58\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"110\" x2=\"85\" y2=\"100\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"110\" x2=\"315\" y2=\"100\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"138\" x2=\"85\" y2=\"142\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"138\" x2=\"315\" y2=\"142\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M178 52 q-10 -25 -26 -30\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M222 52 q10 -25 26 -30\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"200\" cy=\"60\" rx=\"30\" ry=\"20\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"2.5\"/><ellipse cx=\"200\" cy=\"120\" rx=\"72\" ry=\"62\" fill=\"#E53935\" stroke=\"#33324A\" stroke-width=\"2.5\"/><line x1=\"200\" y1=\"60\" x2=\"200\" y2=\"182\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"155\" cy=\"90\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"245\" cy=\"90\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"178\" cy=\"80\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"222\" cy=\"80\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"150\" cy=\"120\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"250\" cy=\"120\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"175\" cy=\"110\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"225\" cy=\"110\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"158\" cy=\"150\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"242\" cy=\"150\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"182\" cy=\"142\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"218\" cy=\"142\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"175\" cy=\"170\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"225\" cy=\"170\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"190\" cy=\"55\" r=\"4\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"210\" cy=\"55\" r=\"4\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"0\"/></svg>",
      opcije: ["7", "10", "12", "14", "15"],
      odgovor: "14",
      objasnjenje: "Tačkice treba pažljivo prebrojati: 7 na levoj i 7 na desnoj strani, ukupno 14. Broj nogu ovde ne pomaže.",
      izvor: "zadatak 8, str. 6"
    },
    {
      id: 179,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Koliko pisama treba da raznese poštar Poštić?",
      slika: "<svg viewBox=\"0 0 440 190\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><rect x=\"40\" y=\"40\" width=\"120\" height=\"80\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"40\" y1=\"40\" x2=\"160\" y2=\"120\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"40\" x2=\"40\" y2=\"120\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"120\" y=\"20\" width=\"110\" height=\"70\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"120\" y1=\"20\" x2=\"230\" y2=\"90\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"20\" x2=\"120\" y2=\"90\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"200\" y=\"30\" width=\"90\" height=\"95\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"200\" y1=\"30\" x2=\"290\" y2=\"125\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"30\" x2=\"200\" y2=\"125\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"60\" y=\"100\" width=\"100\" height=\"70\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"60\" y1=\"100\" x2=\"160\" y2=\"170\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"100\" x2=\"60\" y2=\"170\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"150\" y=\"85\" width=\"120\" height=\"75\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"150\" y1=\"85\" x2=\"270\" y2=\"160\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"270\" y1=\"85\" x2=\"150\" y2=\"160\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"240\" y=\"110\" width=\"110\" height=\"60\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"240\" y1=\"110\" x2=\"350\" y2=\"170\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"110\" x2=\"240\" y2=\"170\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"395\" cy=\"60\" r=\"16\" fill=\"#FFD9B3\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"380\" y=\"78\" width=\"30\" height=\"60\" rx=\"6\" fill=\"#5C7AEA\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"374\" y=\"40\" width=\"42\" height=\"10\" rx=\"3\" fill=\"#5C7AEA\" stroke=\"#33324A\" stroke-width=\"2.5\"/><line x1=\"388\" y1=\"138\" x2=\"386\" y2=\"168\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"402\" y1=\"138\" x2=\"404\" y2=\"168\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"406\" y=\"92\" width=\"22\" height=\"28\" rx=\"3\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2.5\"/></svg>",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "6",
      objasnjenje: "Svako pismo je pravougaonik sa dve ukrštene linije. Kad se pažljivo prebroje, ima ih 6.",
      izvor: "zadatak 27, str. 10"
    },
    {
      id: 180,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Pokušaj da se snađeš. Žbun ti zaklanja pogled! Koliko na slici ima stepenika?",
      slika: "<svg viewBox=\"0 0 400 255\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><g transform=\"translate(0 40)\"><path d=\"M40 210 L40 192 L78 192 L78 174 L116 174 L116 156 L154 156 L154 138 L192 138 L192 120 L230 120 L230 102 L268 102 L268 84 L306 84 L306 66 L344 66 L344 210 Z\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"59\" y1=\"192\" x2=\"59\" y2=\"120\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"97\" y1=\"174\" x2=\"97\" y2=\"102\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"135\" y1=\"156\" x2=\"135\" y2=\"84\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"138\" x2=\"173\" y2=\"66\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"211\" y1=\"120\" x2=\"211\" y2=\"48\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"249\" y1=\"102\" x2=\"249\" y2=\"30\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"287\" y1=\"84\" x2=\"287\" y2=\"12\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"325\" y1=\"66\" x2=\"325\" y2=\"-6\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M34 130 L59 120 L97 102 L135 84 L173 66 L211 48 L249 30 L287 12 L325 -6 L339 -12\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"344\" y=\"-10\" width=\"30\" height=\"220\" rx=\"0\" fill=\"#D9825B\" stroke=\"#33324A\" stroke-width=\"2.5\"/><line x1=\"344\" y1=\"6\" x2=\"374\" y2=\"6\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"344\" y1=\"22\" x2=\"374\" y2=\"22\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"344\" y1=\"38\" x2=\"374\" y2=\"38\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"344\" y1=\"54\" x2=\"374\" y2=\"54\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"344\" y1=\"70\" x2=\"374\" y2=\"70\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"344\" y1=\"86\" x2=\"374\" y2=\"86\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"344\" y1=\"102\" x2=\"374\" y2=\"102\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"344\" y1=\"118\" x2=\"374\" y2=\"118\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"344\" y1=\"134\" x2=\"374\" y2=\"134\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"344\" y1=\"150\" x2=\"374\" y2=\"150\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"344\" y1=\"166\" x2=\"374\" y2=\"166\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"344\" y1=\"182\" x2=\"374\" y2=\"182\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"344\" y1=\"198\" x2=\"374\" y2=\"198\" stroke=\"#8A3B1E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><circle cx=\"35\" cy=\"195\" r=\"32\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"188\" r=\"34\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><circle cx=\"125\" cy=\"192\" r=\"33\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><circle cx=\"165\" cy=\"200\" r=\"26\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><circle cx=\"15\" cy=\"205\" r=\"22\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><circle cx=\"105\" cy=\"207\" r=\"28\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><circle cx=\"55\" cy=\"207\" r=\"26\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><circle cx=\"25.4\" cy=\"183.8\" r=\"11.2\" fill=\"#6CC28A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"69.8\" cy=\"176.1\" r=\"11.9\" fill=\"#6CC28A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"115.1\" cy=\"180.4\" r=\"11.5\" fill=\"#6CC28A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"157.2\" cy=\"190.9\" r=\"9.1\" fill=\"#6CC28A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"8.4\" cy=\"197.3\" r=\"7.7\" fill=\"#6CC28A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"96.6\" cy=\"197.2\" r=\"9.8\" fill=\"#6CC28A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"47.2\" cy=\"197.9\" r=\"9.1\" fill=\"#6CC28A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"0\" y=\"210\" width=\"400\" height=\"15\" rx=\"0\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"0\"/></g></svg>",
      opcije: ["5", "6", "7", "8", "Ne može se izbrojati"],
      odgovor: "8",
      objasnjenje: "Svakom stepeniku odgovara jedan stubić ograde. Stepenike iza žbuna ne vidimo, ali stubiće vidimo. Ima ih 8.",
      izvor: "zadatak 31, str. 12"
    },
    {
      id: 181,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Zabranjeno brojanje! Može li se, bez prebrojavanja patuljaka i balona, utvrditi da li ovde ima više patuljaka ili balona?",
      slika: "<svg viewBox=\"0 0 400 320\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><line x1=\"74\" y1=\"100\" x2=\"82\" y2=\"54\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><ellipse cx=\"82\" cy=\"32\" rx=\"14\" ry=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"44\" y=\"102\" width=\"32\" height=\"40\" rx=\"8\" fill=\"#5C7AEA\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"60\" cy=\"90\" r=\"13\" fill=\"#FFD9B3\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M47 94 q13 22 26 0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"46,82 74,82 62,50\" fill=\"#E53935\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"52\" y1=\"142\" x2=\"52\" y2=\"158\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"68\" y1=\"142\" x2=\"68\" y2=\"158\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"139\" y=\"102\" width=\"32\" height=\"40\" rx=\"8\" fill=\"#4CAF6D\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"155\" cy=\"90\" r=\"13\" fill=\"#FFD9B3\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M142 94 q13 22 26 0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"141,82 169,82 157,50\" fill=\"#E53935\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"147\" y1=\"142\" x2=\"147\" y2=\"158\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"163\" y1=\"142\" x2=\"163\" y2=\"158\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"264\" y1=\"100\" x2=\"272\" y2=\"54\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><ellipse cx=\"272\" cy=\"32\" rx=\"14\" ry=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"234\" y=\"102\" width=\"32\" height=\"40\" rx=\"8\" fill=\"#FF9F1C\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"250\" cy=\"90\" r=\"13\" fill=\"#FFD9B3\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M237 94 q13 22 26 0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"236,82 264,82 252,50\" fill=\"#E53935\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"242\" y1=\"142\" x2=\"242\" y2=\"158\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"258\" y1=\"142\" x2=\"258\" y2=\"158\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"359\" y1=\"100\" x2=\"367\" y2=\"54\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><ellipse cx=\"367\" cy=\"32\" rx=\"14\" ry=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"329\" y=\"102\" width=\"32\" height=\"40\" rx=\"8\" fill=\"#9C6ADE\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"345\" cy=\"90\" r=\"13\" fill=\"#FFD9B3\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M332 94 q13 22 26 0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"331,82 359,82 347,50\" fill=\"#E53935\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"337\" y1=\"142\" x2=\"337\" y2=\"158\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"353\" y1=\"142\" x2=\"353\" y2=\"158\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"119\" y1=\"250\" x2=\"127\" y2=\"204\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><ellipse cx=\"127\" cy=\"182\" rx=\"14\" ry=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"89\" y=\"252\" width=\"32\" height=\"40\" rx=\"8\" fill=\"#2EC4B6\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"105\" cy=\"240\" r=\"13\" fill=\"#FFD9B3\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M92 244 q13 22 26 0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"91,232 119,232 107,200\" fill=\"#E53935\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"97\" y1=\"292\" x2=\"97\" y2=\"308\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"113\" y1=\"292\" x2=\"113\" y2=\"308\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"186\" y1=\"250\" x2=\"176\" y2=\"200\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><ellipse cx=\"176\" cy=\"178\" rx=\"14\" ry=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><line x1=\"214\" y1=\"250\" x2=\"224\" y2=\"200\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><ellipse cx=\"224\" cy=\"178\" rx=\"14\" ry=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"184\" y=\"252\" width=\"32\" height=\"40\" rx=\"8\" fill=\"#E71D73\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"240\" r=\"13\" fill=\"#FFD9B3\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M187 244 q13 22 26 0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"186,232 214,232 202,200\" fill=\"#E53935\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"192\" y1=\"292\" x2=\"192\" y2=\"308\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"208\" y1=\"292\" x2=\"208\" y2=\"308\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"309\" y1=\"250\" x2=\"317\" y2=\"204\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><ellipse cx=\"317\" cy=\"182\" rx=\"14\" ry=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"279\" y=\"252\" width=\"32\" height=\"40\" rx=\"8\" fill=\"#8B5E3C\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"295\" cy=\"240\" r=\"13\" fill=\"#FFD9B3\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M282 244 q13 22 26 0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"281,232 309,232 297,200\" fill=\"#E53935\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"287\" y1=\"292\" x2=\"287\" y2=\"308\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"303\" y1=\"292\" x2=\"303\" y2=\"308\" stroke=\"#33324A\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>",
      opcije: ["To je nemoguće", "Balona ima više nego patuljaka", "Balona ima manje nego patuljaka", "Jednak je broj patuljaka i balona", "U oba reda je isti broj balona"],
      odgovor: "Jednak je broj patuljaka i balona",
      objasnjenje: "Jedan patuljak ima dva balona, a jedan nema nijedan. Kad prvi pokloni jedan balon drugom, svaki patuljak ima po jedan balon.",
      izvor: "zadatak 32, str. 12"
    },
    {
      id: 182,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Ptičice nose kartončiće sa brojevima. Svaka ptičica treba svoj broj da postavi na svoje mesto na traci. Ali, jedna ptičica nosi kartončić bez broja. Koje mesto će ostati prazno na traci?",
      slika: "<svg viewBox=\"0 0 400 170\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><g transform=\"translate(50 50) scale(0.85 0.85)\"><ellipse cx=\"0\" cy=\"0\" rx=\"22\" ry=\"13\" fill=\"#6D9DC5\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"19\" cy=\"-10\" r=\"9\" fill=\"#6D9DC5\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"22\" cy=\"-12\" r=\"2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><polygon points=\"27,-10 36,-7 27,-5\" fill=\"#FFB300\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M-6 -4 Q-2 -26 12 -14\" fill=\"#6D9DC5\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"-20,-3 -36,-10 -34,4\" fill=\"#6D9DC5\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></g><line x1=\"54\" y1=\"58\" x2=\"56\" y2=\"72\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"38\" y=\"72\" width=\"34\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"55\" y=\"94\" font-size=\"17\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">13</text><g transform=\"translate(128 50) scale(-0.85 0.85)\"><ellipse cx=\"0\" cy=\"0\" rx=\"22\" ry=\"13\" fill=\"#F4A261\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"19\" cy=\"-10\" r=\"9\" fill=\"#F4A261\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"22\" cy=\"-12\" r=\"2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><polygon points=\"27,-10 36,-7 27,-5\" fill=\"#FFB300\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M-6 -4 Q-2 -26 12 -14\" fill=\"#F4A261\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"-20,-3 -36,-10 -34,4\" fill=\"#F4A261\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></g><line x1=\"132\" y1=\"58\" x2=\"134\" y2=\"72\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"116\" y=\"72\" width=\"34\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"133\" y=\"94\" font-size=\"17\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">5</text><g transform=\"translate(206 50) scale(0.85 0.85)\"><ellipse cx=\"0\" cy=\"0\" rx=\"22\" ry=\"13\" fill=\"#90BE6D\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"19\" cy=\"-10\" r=\"9\" fill=\"#90BE6D\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"22\" cy=\"-12\" r=\"2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><polygon points=\"27,-10 36,-7 27,-5\" fill=\"#FFB300\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M-6 -4 Q-2 -26 12 -14\" fill=\"#90BE6D\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"-20,-3 -36,-10 -34,4\" fill=\"#90BE6D\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></g><line x1=\"210\" y1=\"58\" x2=\"212\" y2=\"72\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"194\" y=\"72\" width=\"34\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><g transform=\"translate(284 50) scale(-0.85 0.85)\"><ellipse cx=\"0\" cy=\"0\" rx=\"22\" ry=\"13\" fill=\"#E76F51\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"19\" cy=\"-10\" r=\"9\" fill=\"#E76F51\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"22\" cy=\"-12\" r=\"2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><polygon points=\"27,-10 36,-7 27,-5\" fill=\"#FFB300\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M-6 -4 Q-2 -26 12 -14\" fill=\"#E76F51\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"-20,-3 -36,-10 -34,4\" fill=\"#E76F51\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></g><line x1=\"288\" y1=\"58\" x2=\"290\" y2=\"72\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"272\" y=\"72\" width=\"34\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"289\" y=\"94\" font-size=\"17\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">16</text><g transform=\"translate(362 50) scale(0.85 0.85)\"><ellipse cx=\"0\" cy=\"0\" rx=\"22\" ry=\"13\" fill=\"#9C6ADE\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"19\" cy=\"-10\" r=\"9\" fill=\"#9C6ADE\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"22\" cy=\"-12\" r=\"2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><polygon points=\"27,-10 36,-7 27,-5\" fill=\"#FFB300\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M-6 -4 Q-2 -26 12 -14\" fill=\"#9C6ADE\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"-20,-3 -36,-10 -34,4\" fill=\"#9C6ADE\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></g><line x1=\"366\" y1=\"58\" x2=\"368\" y2=\"72\" stroke=\"#33324A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"350\" y=\"72\" width=\"34\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"367\" y=\"94\" font-size=\"17\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">8</text><rect x=\"10\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"20.8\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">1</text><rect x=\"31.5\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"42.2\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2</text><rect x=\"53\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"63.8\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><rect x=\"74.5\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"85.2\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text><rect x=\"96\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"117.5\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"128.2\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">6</text><rect x=\"139\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"149.8\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">7</text><rect x=\"160.5\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"182\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"192.8\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">9</text><rect x=\"203.5\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"214.2\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">10</text><rect x=\"225\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"235.8\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">11</text><rect x=\"246.5\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"257.2\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">12</text><rect x=\"268\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"289.5\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"300.2\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">14</text><rect x=\"311\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"332.5\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"354\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"364.8\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">17</text><rect x=\"375.5\" y=\"130\" width=\"21.5\" height=\"30\" rx=\"0\" fill=\"#FFF6DE\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"386.2\" y=\"151\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">18</text></svg>",
      opcije: ["5", "8", "13", "15", "16"],
      odgovor: "15",
      objasnjenje: "Na traci nedostaju brojevi 5, 8, 13, 15 i 16. Ptičice nose 13, 5, 16 i 8. Prazno ostaje mesto broja 15.",
      izvor: "zadatak 43, str. 16"
    },
    {
      id: 183,
      kategorija: "sabiranje-oduzimanje",
      tezina: 3,
      tekst: "Nacrtaj 13 kružića u dva reda, ali tako da u donjem redu bude 3 kružića više nego u gornjem redu. Koliko kružića, posle toga, vidimo u donjem redu?",
      opcije: ["5", "6", "8", "9", "10"],
      odgovor: "8",
      objasnjenje: "Prvo nacrtaj 3 viška u donjem redu. Ostaje 13 − 3 = 10 kružića, po 5 u svakom redu. Dole je 5 + 3 = 8.",
      izvor: "zadatak 46, str. 17"
    },
    {
      id: 184,
      kategorija: "sabiranje-oduzimanje",
      tezina: 3,
      tekst: "Nacrtaj 13 kružića u dva reda, ali tako da u gornjem redu bude 3 kružića manje nego u donjem redu. Koliko kružića, posle toga, vidimo u gornjem redu?",
      opcije: ["5", "6", "8", "9", "10"],
      odgovor: "5",
      objasnjenje: "Ovo je isti raspored kao kad dole ima 3 više: dole 8, gore 5. Pitanje je za gornji red, pa je odgovor 5.",
      izvor: "zadatak 47, str. 17"
    },
    {
      id: 185,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Hajde da obojimo slonove! Zamisli da imaš plavu i crvenu bojicu i da treba da obojiš ove slonove tako da plavih bude za 2 više nego crvenih. Koliko crvenih slonova će biti na toj slici?",
      slika: "<svg viewBox=\"0 0 400 320\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><rect x=\"4\" y=\"4\" width=\"392\" height=\"312\" rx=\"0\" fill=\"#FAFAF5\" stroke=\"#33324A\" stroke-width=\"2\"/><g transform=\"translate(60 50) scale(0.7 0.7)\"><ellipse cx=\"0\" cy=\"0\" rx=\"34\" ry=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-28\" y=\"12\" width=\"11\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-8\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"10\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"36\" cy=\"-10\" r=\"17\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M48 -2 q10 18 2 34 q-2 4 -6 0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"30\" cy=\"-10\" rx=\"9\" ry=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"42\" cy=\"-14\" r=\"2.2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><path d=\"M-34 -4 q-10 6 -8 16\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(180 60) scale(-0.8 0.8)\"><ellipse cx=\"0\" cy=\"0\" rx=\"34\" ry=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-28\" y=\"12\" width=\"11\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-8\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"10\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"36\" cy=\"-10\" r=\"17\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M48 -2 q10 18 2 34 q-2 4 -6 0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"30\" cy=\"-10\" rx=\"9\" ry=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"42\" cy=\"-14\" r=\"2.2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><path d=\"M-34 -4 q-10 6 -8 16\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(310 45) scale(0.55 0.55)\"><ellipse cx=\"0\" cy=\"0\" rx=\"34\" ry=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-28\" y=\"12\" width=\"11\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-8\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"10\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"36\" cy=\"-10\" r=\"17\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M48 -2 q10 18 2 34 q-2 4 -6 0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"30\" cy=\"-10\" rx=\"9\" ry=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"42\" cy=\"-14\" r=\"2.2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><path d=\"M-34 -4 q-10 6 -8 16\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(75 150) scale(0.9 0.9)\"><ellipse cx=\"0\" cy=\"0\" rx=\"34\" ry=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-28\" y=\"12\" width=\"11\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-8\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"10\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"36\" cy=\"-10\" r=\"17\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M48 -2 q10 18 2 34 q-2 4 -6 0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"30\" cy=\"-10\" rx=\"9\" ry=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"42\" cy=\"-14\" r=\"2.2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><path d=\"M-34 -4 q-10 6 -8 16\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(215 165) scale(0.75 0.75)\"><ellipse cx=\"0\" cy=\"0\" rx=\"34\" ry=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-28\" y=\"12\" width=\"11\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-8\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"10\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"36\" cy=\"-10\" r=\"17\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M48 -2 q10 18 2 34 q-2 4 -6 0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"30\" cy=\"-10\" rx=\"9\" ry=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"42\" cy=\"-14\" r=\"2.2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><path d=\"M-34 -4 q-10 6 -8 16\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(320 160) scale(-0.75 0.75)\"><ellipse cx=\"0\" cy=\"0\" rx=\"34\" ry=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-28\" y=\"12\" width=\"11\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-8\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"10\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"36\" cy=\"-10\" r=\"17\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M48 -2 q10 18 2 34 q-2 4 -6 0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"30\" cy=\"-10\" rx=\"9\" ry=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"42\" cy=\"-14\" r=\"2.2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><path d=\"M-34 -4 q-10 6 -8 16\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(85 260) scale(-1.0 1.0)\"><ellipse cx=\"0\" cy=\"0\" rx=\"34\" ry=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-28\" y=\"12\" width=\"11\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-8\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"10\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"36\" cy=\"-10\" r=\"17\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M48 -2 q10 18 2 34 q-2 4 -6 0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"30\" cy=\"-10\" rx=\"9\" ry=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"42\" cy=\"-14\" r=\"2.2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><path d=\"M-34 -4 q-10 6 -8 16\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(275 265) scale(1.05 1.05)\"><ellipse cx=\"0\" cy=\"0\" rx=\"34\" ry=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-28\" y=\"12\" width=\"11\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"-8\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"10\" y=\"14\" width=\"11\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"36\" cy=\"-10\" r=\"17\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M48 -2 q10 18 2 34 q-2 4 -6 0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"30\" cy=\"-10\" rx=\"9\" ry=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"42\" cy=\"-14\" r=\"2.2\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><path d=\"M-34 -4 q-10 6 -8 16\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "3",
      objasnjenje: "Slonova ima 8. Kad 2 obojiš plavo, ostaje 6, pola plavo i pola crveno: po 3. Crvenih je 3, a plavih 5.",
      izvor: "zadatak 48, str. 17"
    },
    {
      id: 186,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Tri „matematička lančića“. Kad popuniš sva prazna polja u ova tri lančića, odgovori koje od slova M, N ili K ima najveću vrednost. Uvek „idi“ odozgo nadole!",
      slika: "<svg viewBox=\"0 0 400 262\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><line x1=\"45\" y1=\"18\" x2=\"85\" y2=\"50\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"82\" y=\"26\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+7</text><line x1=\"85\" y1=\"50\" x2=\"45\" y2=\"82\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"48\" y=\"58\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">−9</text><line x1=\"45\" y1=\"82\" x2=\"85\" y2=\"114\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"82\" y=\"90\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+6</text><line x1=\"85\" y1=\"114\" x2=\"45\" y2=\"146\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"48\" y=\"122\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+8</text><line x1=\"45\" y1=\"146\" x2=\"85\" y2=\"178\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"82\" y=\"154\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">−8</text><line x1=\"85\" y1=\"178\" x2=\"45\" y2=\"210\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"48\" y=\"186\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+4</text><line x1=\"45\" y1=\"210\" x2=\"85\" y2=\"242\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"82\" y=\"218\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">−1</text><circle cx=\"45\" cy=\"18\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"45\" y=\"23\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">8</text><circle cx=\"85\" cy=\"50\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"45\" cy=\"82\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"85\" cy=\"114\" r=\"13\" fill=\"#FFF1CE\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"85\" y=\"119\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">M</text><circle cx=\"45\" cy=\"146\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"85\" cy=\"178\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"45\" cy=\"210\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"85\" cy=\"242\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"85\" y=\"247\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">15</text><line x1=\"170\" y1=\"34\" x2=\"210\" y2=\"66\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"207\" y=\"42\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+2</text><line x1=\"210\" y1=\"66\" x2=\"170\" y2=\"98\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"173\" y=\"74\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">−4</text><line x1=\"170\" y1=\"98\" x2=\"210\" y2=\"130\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"207\" y=\"106\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+2</text><line x1=\"210\" y1=\"130\" x2=\"170\" y2=\"162\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"173\" y=\"138\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">−7</text><line x1=\"170\" y1=\"162\" x2=\"210\" y2=\"194\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"207\" y=\"170\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+6</text><line x1=\"210\" y1=\"194\" x2=\"170\" y2=\"226\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"173\" y=\"202\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+4</text><circle cx=\"170\" cy=\"34\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"170\" y=\"39\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">7</text><circle cx=\"210\" cy=\"66\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"98\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"210\" cy=\"130\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"162\" r=\"13\" fill=\"#FFF1CE\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"170\" y=\"167\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">N</text><circle cx=\"210\" cy=\"194\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"226\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"170\" y=\"231\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">10</text><line x1=\"345\" y1=\"26\" x2=\"305\" y2=\"58\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"308\" y=\"34\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">−7</text><line x1=\"305\" y1=\"58\" x2=\"345\" y2=\"90\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"342\" y=\"66\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+4</text><line x1=\"345\" y1=\"90\" x2=\"305\" y2=\"122\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"308\" y=\"98\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+3</text><line x1=\"305\" y1=\"122\" x2=\"345\" y2=\"154\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"342\" y=\"130\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">−6</text><line x1=\"345\" y1=\"154\" x2=\"305\" y2=\"186\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"308\" y=\"162\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+5</text><line x1=\"305\" y1=\"186\" x2=\"345\" y2=\"218\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"342\" y=\"194\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+1</text><circle cx=\"345\" cy=\"26\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"345\" y=\"31\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">20</text><circle cx=\"305\" cy=\"58\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"345\" cy=\"90\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"305\" cy=\"122\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"345\" cy=\"154\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"305\" cy=\"186\" r=\"13\" fill=\"#FFF1CE\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"305\" y=\"191\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">K</text><circle cx=\"345\" cy=\"218\" r=\"13\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"345\" y=\"223\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">20</text></svg>",
      opcije: ["M", "N", "K", "P", "Svi su jednaki"],
      odgovor: "K",
      objasnjenje: "M = 8 + 7 − 9 + 6 = 12. N = 7 + 2 − 4 + 2 − 7 = 0. K = 20 − 7 + 4 + 3 − 6 + 5 = 19. Najveće je K.",
      izvor: "zadatak 52, str. 19"
    },
    {
      id: 187,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Ova veverica je odlučila da u svoju kućicu odnese samo one lešnike i pečurke na kojima rezultat računanja iznosi 6. Koliko će pečuraka, a koliko lešnika veverica odneti svojoj kući?",
      slika: "<svg viewBox=\"0 0 400 270\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><rect x=\"4\" y=\"4\" width=\"392\" height=\"262\" rx=\"0\" fill=\"#F3FAEC\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M14 50 A30 26 0 0 1 74 50 Z\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"35\" y=\"50\" width=\"18\" height=\"22\" rx=\"5\" fill=\"#FFF3DC\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"44\" y=\"43\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">10−2</text><ellipse cx=\"112\" cy=\"50\" rx=\"24\" ry=\"22\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M90 42 Q112 20 134 42 Q112 34 90 42 Z\" fill=\"#7CB342\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"112\" y=\"56\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">2+3</text><path d=\"M150 50 A30 26 0 0 1 210 50 Z\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"171\" y=\"50\" width=\"18\" height=\"22\" rx=\"5\" fill=\"#FFF3DC\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"180\" y=\"43\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">1+5</text><ellipse cx=\"248\" cy=\"50\" rx=\"24\" ry=\"22\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M226 42 Q248 20 270 42 Q248 34 226 42 Z\" fill=\"#7CB342\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"248\" y=\"56\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">3+3</text><ellipse cx=\"316\" cy=\"50\" rx=\"24\" ry=\"22\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M294 42 Q316 20 338 42 Q316 34 294 42 Z\" fill=\"#7CB342\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"316\" y=\"56\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">3+3</text><path d=\"M48 114 A30 26 0 0 1 108 114 Z\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"69\" y=\"114\" width=\"18\" height=\"22\" rx=\"5\" fill=\"#FFF3DC\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"78\" y=\"107\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">20−10</text><path d=\"M116 114 A30 26 0 0 1 176 114 Z\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"137\" y=\"114\" width=\"18\" height=\"22\" rx=\"5\" fill=\"#FFF3DC\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"146\" y=\"107\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">10−4</text><ellipse cx=\"214\" cy=\"114\" rx=\"24\" ry=\"22\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M192 106 Q214 84 236 106 Q214 98 192 106 Z\" fill=\"#7CB342\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"214\" y=\"120\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">17−6</text><path d=\"M252 114 A30 26 0 0 1 312 114 Z\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"273\" y=\"114\" width=\"18\" height=\"22\" rx=\"5\" fill=\"#FFF3DC\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"282\" y=\"107\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">4+2</text><ellipse cx=\"350\" cy=\"114\" rx=\"24\" ry=\"22\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M328 106 Q350 84 372 106 Q350 98 328 106 Z\" fill=\"#7CB342\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"350\" y=\"120\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">2+2</text><ellipse cx=\"44\" cy=\"178\" rx=\"24\" ry=\"22\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M22 170 Q44 148 66 170 Q44 162 22 170 Z\" fill=\"#7CB342\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"44\" y=\"184\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">12−6</text><path d=\"M82 178 A30 26 0 0 1 142 178 Z\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"103\" y=\"178\" width=\"18\" height=\"22\" rx=\"5\" fill=\"#FFF3DC\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"112\" y=\"171\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">7+5</text><path d=\"M150 178 A30 26 0 0 1 210 178 Z\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"171\" y=\"178\" width=\"18\" height=\"22\" rx=\"5\" fill=\"#FFF3DC\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"180\" y=\"171\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">9+9</text><path d=\"M218 178 A30 26 0 0 1 278 178 Z\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"239\" y=\"178\" width=\"18\" height=\"22\" rx=\"5\" fill=\"#FFF3DC\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"248\" y=\"171\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">9+8</text><ellipse cx=\"316\" cy=\"178\" rx=\"24\" ry=\"22\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M294 170 Q316 148 338 170 Q316 162 294 170 Z\" fill=\"#7CB342\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"316\" y=\"184\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">4+2</text><path d=\"M48 242 A30 26 0 0 1 108 242 Z\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"69\" y=\"242\" width=\"18\" height=\"22\" rx=\"5\" fill=\"#FFF3DC\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"78\" y=\"235\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">15−9</text><ellipse cx=\"146\" cy=\"242\" rx=\"24\" ry=\"22\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M124 234 Q146 212 168 234 Q146 226 124 234 Z\" fill=\"#7CB342\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"146\" y=\"248\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">18+3</text><path d=\"M184 242 A30 26 0 0 1 244 242 Z\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"205\" y=\"242\" width=\"18\" height=\"22\" rx=\"5\" fill=\"#FFF3DC\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"214\" y=\"235\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">14−8</text></svg>",
      opcije: ["pečuraka 4, lešnika 4", "pečuraka 5, lešnika 5", "pečuraka 5, lešnika 4", "pečuraka 5, lešnika 6", "pečuraka 6, lešnika 4"],
      odgovor: "pečuraka 5, lešnika 4",
      objasnjenje: "Rezultat 6 imaju pečurke 1+5, 10−4, 4+2, 15−9, 14−8 (5 pečuraka) i lešnici 3+3, 3+3, 12−6, 4+2 (4 lešnika).",
      izvor: "zadatak 62, str. 21"
    },
    {
      id: 188,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Oboj balone. Na slici vidiš balone koje treba da obojiš u pet boja ovako: najveći balon treba da bude crvene boje i da se nalazi između plavog i žutog, žuti treba da bude do zelenog, roze balon takođe do zelenog. Kojom bojom će biti obojen balon broj 4?",
      slika: "<svg viewBox=\"0 0 400 170\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><ellipse cx=\"45\" cy=\"70\" rx=\"24\" ry=\"30\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><polygon points=\"45,100 40,107 50,107\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M45 107 q-8 14 0 26 q8 12 0 22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"45\" y=\"77\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">1</text><ellipse cx=\"125\" cy=\"75\" rx=\"38\" ry=\"48\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><polygon points=\"125,123 120,130 130,130\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M125 130 q-8 14 0 26 q8 12 0 22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"125\" y=\"82\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2</text><ellipse cx=\"210\" cy=\"60\" rx=\"27\" ry=\"35\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><polygon points=\"210,95 205,102 215,102\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M210 102 q-8 14 0 26 q8 12 0 22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"210\" y=\"67\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><ellipse cx=\"290\" cy=\"70\" rx=\"28\" ry=\"36\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><polygon points=\"290,106 285,113 295,113\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M290 113 q-8 14 0 26 q8 12 0 22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"290\" y=\"77\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text><ellipse cx=\"365\" cy=\"72\" rx=\"20\" ry=\"26\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><polygon points=\"365,98 360,105 370,105\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M365 105 q-8 14 0 26 q8 12 0 22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"365\" y=\"79\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">5</text></svg>",
      opcije: ["Crveno", "Plavo", "Žuto", "Zeleno", "Roze"],
      odgovor: "Zeleno",
      objasnjenje: "Najveći je balon 2 (crven), pa su 1 i 3 plavi i žuti. Žuti mora biti do zelenog, zato je 3 žut, 4 zelen, 5 roze, a 1 plav.",
      izvor: "zadatak 75, str. 24"
    },
    {
      id: 189,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Miloš je od jednakih štapića složio ovakvu figuru. Koliko štapića treba da sklonimo sa te figure tako da ostanu tačno tri jednaka kvadrata?",
      slika: "<svg viewBox=\"0 0 400 190\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><line x1=\"101\" y1=\"85\" x2=\"159\" y2=\"85\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"101\" cy=\"85\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"101\" y1=\"155\" x2=\"159\" y2=\"155\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"101\" cy=\"155\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"171\" y1=\"85\" x2=\"229\" y2=\"85\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"171\" cy=\"85\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"171\" y1=\"155\" x2=\"229\" y2=\"155\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"171\" cy=\"155\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"241\" y1=\"85\" x2=\"299\" y2=\"85\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"241\" cy=\"85\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"241\" y1=\"155\" x2=\"299\" y2=\"155\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"241\" cy=\"155\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"95\" y1=\"91\" x2=\"95\" y2=\"149\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"95\" cy=\"91\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"165\" y1=\"91\" x2=\"165\" y2=\"149\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"165\" cy=\"91\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"235\" y1=\"91\" x2=\"235\" y2=\"149\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"235\" cy=\"91\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"305\" y1=\"91\" x2=\"305\" y2=\"149\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"305\" cy=\"91\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"171\" y1=\"15\" x2=\"229\" y2=\"15\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"171\" cy=\"15\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"165\" y1=\"21\" x2=\"165\" y2=\"79\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"165\" cy=\"21\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"235\" y1=\"21\" x2=\"235\" y2=\"79\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"235\" cy=\"21\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/></svg>",
      opcije: ["0", "1", "2", "3", "To je nemoguće"],
      odgovor: "1",
      objasnjenje: "Dovoljno je skloniti donji štapić srednjeg kvadrata. Ostaju levi, desni i gornji kvadrat.",
      izvor: "zadatak 76, str. 24"
    },
    {
      id: 190,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Uzmi 12 jednakih štapića, pa složi 3 jednaka kvadrata, kao na slici. Zaista, lak zadatak! Ali, Miloš kaže da i od 10 jednakih štapića može da složi 3 jednaka kvadrata. Na koliko različitih načina Miloš to može da učini?",
      slika: "<svg viewBox=\"0 0 400 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><line x1=\"36\" y1=\"40\" x2=\"94\" y2=\"40\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36\" cy=\"40\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"36\" y1=\"110\" x2=\"94\" y2=\"110\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36\" cy=\"110\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"30\" y1=\"46\" x2=\"30\" y2=\"104\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"46\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"46\" x2=\"100\" y2=\"104\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"46\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"161\" y1=\"40\" x2=\"219\" y2=\"40\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"161\" cy=\"40\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"161\" y1=\"110\" x2=\"219\" y2=\"110\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"161\" cy=\"110\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"155\" y1=\"46\" x2=\"155\" y2=\"104\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"155\" cy=\"46\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"225\" y1=\"46\" x2=\"225\" y2=\"104\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"225\" cy=\"46\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"286\" y1=\"40\" x2=\"344\" y2=\"40\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"286\" cy=\"40\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"286\" y1=\"110\" x2=\"344\" y2=\"110\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"286\" cy=\"110\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"46\" x2=\"280\" y2=\"104\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"280\" cy=\"46\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"350\" y1=\"46\" x2=\"350\" y2=\"104\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"350\" cy=\"46\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/></svg>",
      opcije: ["0", "1", "2", "3", "To je nemoguće"],
      odgovor: "2",
      objasnjenje: "Prvi način: tri kvadrata u nizu (susedni dele štapić). Drugi način: dva kvadrata dole i jedan iznad jednog od njih.",
      izvor: "zadatak 77, str. 24"
    },
    {
      id: 191,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Popuni prazna polja, sva osim osenčenih, brojevima od 1 do 5, tako da se svaki broj pojavi samo jednom i da oba primera oduzimanja budu tačna. Vodoravno se čita sleva nadesno, a uspravno odozgo nadole. Koji broj će se naći umesto znaka pitanja?",
      slika: "<svg viewBox=\"0 0 400 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><defs><pattern id=\"u113h\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#33324A\" stroke-width=\"2\"/></pattern><pattern id=\"u113d\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\"><circle cx=\"2.5\" cy=\"2.5\" r=\"1.1\" fill=\"#33324A\"/></pattern><pattern id=\"u113l\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\"><line x1=\"0\" y1=\"2.5\" x2=\"5\" y2=\"2.5\" stroke=\"#33324A\" stroke-width=\"2.2\"/></pattern></defs><rect x=\"60\" y=\"20\" width=\"46\" height=\"46\" rx=\"0\" fill=\"url(#u113h)\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"60\" y=\"66\" width=\"46\" height=\"46\" rx=\"0\" fill=\"url(#u113h)\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"60\" y=\"112\" width=\"46\" height=\"46\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"83\" y=\"143\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><rect x=\"106\" y=\"112\" width=\"46\" height=\"46\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"129\" y=\"143\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">−</text><rect x=\"152\" y=\"112\" width=\"46\" height=\"46\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"198\" y=\"112\" width=\"46\" height=\"46\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"221\" y=\"143\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">=</text><rect x=\"244\" y=\"20\" width=\"46\" height=\"46\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"244\" y=\"66\" width=\"46\" height=\"46\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"267\" y=\"97\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">−</text><rect x=\"244\" y=\"112\" width=\"46\" height=\"46\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"244\" y=\"158\" width=\"46\" height=\"46\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"267\" y=\"189\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">=</text><rect x=\"244\" y=\"204\" width=\"46\" height=\"46\" rx=\"0\" fill=\"#FFE1E8\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"267\" y=\"235\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#E0245E\">?</text></svg>",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "4",
      objasnjenje: "Vodoravno: 3 − 2 = 1. Uspravno: 5 − 1 = 4. Tako je svaki broj od 1 do 5 upotrebljen jednom.",
      izvor: "zadatak 113, str. 37"
    },
    {
      id: 192,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Pokušaj da budeš matematički istraživač! U svaki prazan kvadratić upisuje se rezultat računa iz prethodnog polja (prati strelice). Koji broj treba da bude upisan umesto znaka pitanja?",
      slika: "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><rect x=\"10\" y=\"10\" width=\"104\" height=\"40\" rx=\"4\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"62\" y=\"38\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">6 + 4</text><rect x=\"148\" y=\"10\" width=\"104\" height=\"40\" rx=\"4\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><rect x=\"158\" y=\"19\" width=\"22\" height=\"22\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"216\" y=\"38\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+ 5</text><rect x=\"286\" y=\"10\" width=\"104\" height=\"40\" rx=\"4\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><rect x=\"296\" y=\"19\" width=\"22\" height=\"22\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"354\" y=\"38\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">− 3</text><rect x=\"286\" y=\"90\" width=\"104\" height=\"40\" rx=\"4\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><rect x=\"296\" y=\"99\" width=\"22\" height=\"22\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"354\" y=\"118\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+ 8</text><rect x=\"286\" y=\"170\" width=\"104\" height=\"40\" rx=\"4\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><rect x=\"296\" y=\"179\" width=\"22\" height=\"22\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"354\" y=\"198\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">− 10</text><rect x=\"148\" y=\"170\" width=\"104\" height=\"40\" rx=\"4\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><rect x=\"158\" y=\"179\" width=\"22\" height=\"22\" rx=\"0\" fill=\"#FFE1E8\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"169\" y=\"197\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#E0245E\">?</text><text x=\"216\" y=\"198\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">− 8</text><rect x=\"10\" y=\"170\" width=\"104\" height=\"40\" rx=\"4\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><rect x=\"20\" y=\"179\" width=\"22\" height=\"22\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"78\" y=\"198\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">+ 7</text><rect x=\"10\" y=\"90\" width=\"104\" height=\"40\" rx=\"4\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><rect x=\"20\" y=\"99\" width=\"22\" height=\"22\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"78\" y=\"118\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">− 3</text><line x1=\"114\" y1=\"30\" x2=\"138\" y2=\"30\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"148,30 138,24 138,36\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><line x1=\"252\" y1=\"30\" x2=\"276\" y2=\"30\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"286,30 276,24 276,36\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><line x1=\"338\" y1=\"50\" x2=\"338\" y2=\"80\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"338,90 344,80 332,80\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><line x1=\"338\" y1=\"130\" x2=\"338\" y2=\"160\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"338,170 344,160 332,160\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><line x1=\"286\" y1=\"190\" x2=\"262\" y2=\"190\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"252,190 262,196 262,184\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><line x1=\"148\" y1=\"190\" x2=\"124\" y2=\"190\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"114,190 124,196 124,184\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><line x1=\"62\" y1=\"170\" x2=\"62\" y2=\"140\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"62,130 56,140 68,140\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><line x1=\"62\" y1=\"90\" x2=\"62\" y2=\"60\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"62,50 56,60 68,60\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/></svg>",
      opcije: ["6", "8", "9", "10", "20"],
      odgovor: "10",
      objasnjenje: "6 + 4 = 10, 10 + 5 = 15, 15 − 3 = 12, 12 + 8 = 20, 20 − 10 = 10. Na mestu znaka pitanja je 10 (pa 10 − 8 = 2, 2 + 7 = 9, 9 − 3 = 6).",
      izvor: "zadatak 115, str. 38"
    },
    {
      id: 193,
      kategorija: "sabiranje-oduzimanje",
      tezina: 2,
      tekst: "Sigurno ti je poznato da je 11 − 1 = 10. U zbirkama zanimljivih zadataka možemo pročitati i ovakav tekst: „Napiši broj 10 pomoću tri jedinice i znakova računskih operacija.“ Koji od ovih zapisa daje broj 10?",
      opcije: ["1 + 1 + 1", "11 − 1", "111", "1 + 11", "11 + 1"],
      odgovor: "11 − 1",
      objasnjenje: "U zapisu 11 − 1 su tri jedinice, a rezultat je 10. Ostali zapisi daju 3, 111 ili 12.",
      izvor: "zadatak 116, str. 38"
    },
    {
      id: 194,
      kategorija: "logicke-zagonetke",
      tezina: 3,
      tekst: "Kako će Steva u sobi oblika kvadrata da rasporedi 6 stolica, tako da pored svakog zida budu po 2 stolice? Steva to može da uradi na više načina. Jedan od ispravnih rasporeda je da Steva postavi:",
      opcije: ["po 2 stolice u tri ugla sobe", "po 3 stolice u dva susedna ugla sobe", "po 3 stolice u dva suprotna ugla sobe (jedna stolica u samom uglu, a druge dve sa njenih raznih strana)", "po dve stolice na sredini dve suprotne strane, a po jednu na sredine ostalih dveju strana", "po 2 stolice na sredine triju strana sobe"],
      odgovor: "po 3 stolice u dva suprotna ugla sobe (jedna stolica u samom uglu, a druge dve sa njenih raznih strana)",
      objasnjenje: "Stolica u samom uglu stoji pored dva zida odjednom. U dva suprotna ugla tako svaki zid dobije tačno 2 stolice.",
      izvor: "zadatak 121, str. 40"
    },
    {
      id: 195,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Ovakve „kuće“ još niste videli! U kući sa brojem 13 na svakom „spratu“ postoje po tri broja čiji je zbir 13. Pronađi ih! Zatim idemo u kuću sa brojem 12. Očekujemo da na svakom njenom „spratu“ postoje po tri broja čiji je zbir 12. Ali, to nije tačno. Na kom „spratu“ je nemoguće naći tri broja čiji je zbir 12? (Spratovi su označeni pored kuće.)",
      slika: "<svg viewBox=\"0 0 400 245\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><polygon points=\"16,70 98,0 180,70\" fill=\"#FFD6A5\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"98\" y=\"56\" font-size=\"22\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">13</text><rect x=\"30\" y=\"70\" width=\"136\" height=\"160\" rx=\"0\" fill=\"#FFF8EC\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"47\" y=\"93\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><text x=\"81\" y=\"93\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">7</text><text x=\"115\" y=\"93\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><text x=\"149\" y=\"93\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text><line x1=\"30\" y1=\"102\" x2=\"166\" y2=\"102\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"47\" y=\"125\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text><text x=\"81\" y=\"125\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">5</text><text x=\"115\" y=\"125\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">5</text><text x=\"149\" y=\"125\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text><line x1=\"30\" y1=\"134\" x2=\"166\" y2=\"134\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"47\" y=\"157\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">5</text><text x=\"81\" y=\"157\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><text x=\"115\" y=\"157\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">6</text><text x=\"149\" y=\"157\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2</text><line x1=\"30\" y1=\"166\" x2=\"166\" y2=\"166\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"47\" y=\"189\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">6</text><text x=\"81\" y=\"189\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">7</text><text x=\"115\" y=\"189\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2</text><text x=\"149\" y=\"189\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">5</text><line x1=\"30\" y1=\"198\" x2=\"166\" y2=\"198\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"47\" y=\"221\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">7</text><text x=\"81\" y=\"221\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">8</text><text x=\"115\" y=\"221\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">5</text><text x=\"149\" y=\"221\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">1</text><line x1=\"64\" y1=\"70\" x2=\"64\" y2=\"230\" stroke=\"#B9A98F\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"98\" y1=\"70\" x2=\"98\" y2=\"230\" stroke=\"#B9A98F\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"70\" x2=\"132\" y2=\"230\" stroke=\"#B9A98F\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"230\" width=\"164\" height=\"8\" rx=\"0\" fill=\"#7CB342\" stroke=\"#33324A\" stroke-width=\"1.5\"/><polygon points=\"206,102 288,32 370,102\" fill=\"#FFD6A5\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"288\" y=\"88\" font-size=\"22\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">12</text><rect x=\"220\" y=\"102\" width=\"136\" height=\"128\" rx=\"0\" fill=\"#FFF8EC\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"237\" y=\"125\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><text x=\"271\" y=\"125\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">7</text><text x=\"305\" y=\"125\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2</text><text x=\"339\" y=\"125\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text><text x=\"382\" y=\"124\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#7A6A55\">4.</text><line x1=\"220\" y1=\"134\" x2=\"356\" y2=\"134\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"237\" y=\"157\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">5</text><text x=\"271\" y=\"157\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">6</text><text x=\"305\" y=\"157\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text><text x=\"339\" y=\"157\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2</text><text x=\"382\" y=\"156\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#7A6A55\">3.</text><line x1=\"220\" y1=\"166\" x2=\"356\" y2=\"166\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"237\" y=\"189\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">1</text><text x=\"271\" y=\"189\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">7</text><text x=\"305\" y=\"189\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">8</text><text x=\"339\" y=\"189\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">1</text><text x=\"382\" y=\"188\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#7A6A55\">2.</text><line x1=\"220\" y1=\"198\" x2=\"356\" y2=\"198\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"237\" y=\"221\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text><text x=\"271\" y=\"221\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">7</text><text x=\"305\" y=\"221\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">5</text><text x=\"339\" y=\"221\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><text x=\"382\" y=\"220\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#7A6A55\">1.</text><line x1=\"254\" y1=\"102\" x2=\"254\" y2=\"230\" stroke=\"#B9A98F\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"288\" y1=\"102\" x2=\"288\" y2=\"230\" stroke=\"#B9A98F\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"322\" y1=\"102\" x2=\"322\" y2=\"230\" stroke=\"#B9A98F\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><rect x=\"206\" y=\"230\" width=\"164\" height=\"8\" rx=\"0\" fill=\"#7CB342\" stroke=\"#33324A\" stroke-width=\"1.5\"/><text x=\"392\" y=\"30\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"end\" fill=\"#7A6A55\">sprat</text></svg>",
      opcije: ["1", "2", "3", "4", "Na svakom spratu se mogu naći takva tri broja"],
      odgovor: "2",
      objasnjenje: "Na 2. spratu su brojevi 1, 7, 8, 1. Od njih se ne mogu izabrati tri broja sa zbirom 12. Na ostalim spratovima mogu: 4+5+3, 6+4+2, 3+7+2.",
      izvor: "zadatak 123, str. 41"
    },
    {
      id: 196,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Koju figuru, a, b, v ili g, treba nacrtati umesto znaka ? da bi cela slika, sastavljena od 9 figura, imala i vodoravno i uspravno logičan raspored figura?",
      slika: "<svg viewBox=\"0 0 400 315\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><rect x=\"106\" y=\"10\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"34\" r=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><polygon points=\"270,8 298,58 242,58\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"130,70 158,120 102,120\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"176\" y=\"72\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"270\" cy=\"96\" r=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"130\" cy=\"158\" r=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><polygon points=\"200,132 228,182 172,182\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"270\" y=\"168\" font-size=\"30\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#E0245E\">?</text><line x1=\"70\" y1=\"218\" x2=\"330\" y2=\"218\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"71\" y=\"232\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"95\" y=\"306\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">a</text><circle cx=\"165\" cy=\"256\" r=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"165\" y=\"306\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">b</text><polygon points=\"235,230 263,280 207,280\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"235\" y=\"306\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">v</text><rect x=\"281\" y=\"232\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"293\" y=\"244\" width=\"24\" height=\"24\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"305\" y=\"306\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">g</text></svg>",
      opcije: ["a", "b", "v", "g", "Nijednu od ponuđenih"],
      odgovor: "a",
      objasnjenje: "U svakom redu i u svakoj koloni treba da budu jedan kvadrat, jedan krug i jedan trougao. Nedostaje kvadrat, a to je figura a.",
      izvor: "zadatak 125, str. 42"
    },
    {
      id: 197,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Koju figuru treba nacrtati umesto znaka ? da bi cela slika imala logičan raspored figura?",
      slika: "<svg viewBox=\"0 0 400 285\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><defs><pattern id=\"k126h\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#33324A\" stroke-width=\"2\"/></pattern><pattern id=\"k126d\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\"><circle cx=\"2.5\" cy=\"2.5\" r=\"1.1\" fill=\"#33324A\"/></pattern><pattern id=\"k126l\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\"><line x1=\"0\" y1=\"2.5\" x2=\"5\" y2=\"2.5\" stroke=\"#33324A\" stroke-width=\"2.2\"/></pattern></defs><circle cx=\"140\" cy=\"32\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M125.2 17.2 A21 21 0 0 0 154.8 46.8 Z\" fill=\"url(#k126h)\" stroke=\"none\"/><line x1=\"124.4\" y1=\"16.4\" x2=\"155.6\" y2=\"47.6\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"140\" cy=\"32\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><circle cx=\"202\" cy=\"32\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"202\" y1=\"10\" x2=\"202\" y2=\"54\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"202\" cy=\"32\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><circle cx=\"264\" cy=\"32\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M243 32 A21 21 0 0 0 285 32 Z\" fill=\"url(#k126d)\" stroke=\"none\"/><line x1=\"242\" y1=\"32\" x2=\"286\" y2=\"32\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"264\" cy=\"32\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><circle cx=\"140\" cy=\"90\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M140 69 A21 21 0 0 0 140 111 Z\" fill=\"url(#k126d)\" stroke=\"none\"/><line x1=\"140\" y1=\"68\" x2=\"140\" y2=\"112\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"140\" cy=\"90\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><circle cx=\"202\" cy=\"90\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M181 90 A21 21 0 0 0 223 90 Z\" fill=\"url(#k126h)\" stroke=\"none\"/><line x1=\"180\" y1=\"90\" x2=\"224\" y2=\"90\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"202\" cy=\"90\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><circle cx=\"264\" cy=\"90\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"248.4\" y1=\"74.4\" x2=\"279.6\" y2=\"105.6\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"264\" cy=\"90\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><text x=\"140\" y=\"158\" font-size=\"30\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#E0245E\">?</text><circle cx=\"202\" cy=\"148\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M187.2 133.2 A21 21 0 0 0 216.8 162.8 Z\" fill=\"url(#k126d)\" stroke=\"none\"/><line x1=\"186.4\" y1=\"132.4\" x2=\"217.6\" y2=\"163.6\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"202\" cy=\"148\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><circle cx=\"264\" cy=\"148\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M264 127 A21 21 0 0 0 264 169 Z\" fill=\"url(#k126h)\" stroke=\"none\"/><line x1=\"264\" y1=\"126\" x2=\"264\" y2=\"170\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"264\" cy=\"148\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><line x1=\"50\" y1=\"196\" x2=\"350\" y2=\"196\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"76\" cy=\"232\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M61.2 217.2 A21 21 0 0 0 90.8 246.8 Z\" fill=\"url(#k126h)\" stroke=\"none\"/><line x1=\"60.4\" y1=\"216.4\" x2=\"91.6\" y2=\"247.6\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"76\" cy=\"232\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><text x=\"76\" y=\"278\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">a</text><circle cx=\"138\" cy=\"232\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"116\" y1=\"232\" x2=\"160\" y2=\"232\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"138\" cy=\"232\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><text x=\"138\" y=\"278\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">b</text><circle cx=\"200\" cy=\"232\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M179 232 A21 21 0 0 0 221 232 Z\" fill=\"#33324A\" stroke=\"none\"/><line x1=\"178\" y1=\"232\" x2=\"222\" y2=\"232\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"232\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><text x=\"200\" y=\"278\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">v</text><circle cx=\"262\" cy=\"232\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M241 232 A21 21 0 0 0 283 232 Z\" fill=\"url(#k126h)\" stroke=\"none\"/><line x1=\"240\" y1=\"232\" x2=\"284\" y2=\"232\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"262\" cy=\"232\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><text x=\"262\" y=\"278\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">g</text><circle cx=\"324\" cy=\"232\" r=\"22\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"324\" cy=\"232\" r=\"22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\"/><text x=\"324\" y=\"278\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">d</text></svg>",
      opcije: ["a", "b", "v", "g", "d"],
      odgovor: "b",
      objasnjenje: "U svakom redu i koloni ima po jedna uspravna, jedna vodoravna i jedna kosa linija, i po jedan krug šrafiran, jedan sa tačkicama i jedan prazan. Nedostaje prazan krug sa vodoravnom linijom: b.",
      izvor: "zadatak 126, str. 42"
    },
    {
      id: 198,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Pomozi maci! Među sličicama označenim brojevima 1, 2, 3 i 4 treba pronaći onu koju maca treba da postavi u polje označeno znakom pitanja. Koja je to sličica?",
      slika: "<svg viewBox=\"0 0 400 240\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><rect x=\"170\" y=\"10\" width=\"74\" height=\"74\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M185.0 25.0 Q207.0 47.0 229.0 25.0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"179\" cy=\"25\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"195\" y1=\"36\" x2=\"195\" y2=\"73\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"207\" y1=\"36\" x2=\"207\" y2=\"73\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"219\" y1=\"36\" x2=\"219\" y2=\"73\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><rect x=\"244\" y=\"10\" width=\"74\" height=\"74\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"259\" y1=\"33\" x2=\"303\" y2=\"33\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"309\" cy=\"33\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"281\" y1=\"33\" x2=\"281\" y2=\"73\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><rect x=\"318\" y=\"10\" width=\"74\" height=\"74\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M333.0 41.0 Q355.0 19.0 377.0 41.0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"348\" y1=\"31\" x2=\"348\" y2=\"73\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"362\" y1=\"31\" x2=\"362\" y2=\"73\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><rect x=\"170\" y=\"84\" width=\"74\" height=\"74\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"185\" y1=\"107\" x2=\"229\" y2=\"107\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"179\" cy=\"107\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"200\" y1=\"107\" x2=\"200\" y2=\"147\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"214\" y1=\"107\" x2=\"214\" y2=\"147\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><rect x=\"244\" y=\"84\" width=\"74\" height=\"74\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M259.0 115.0 Q281.0 93.0 303.0 115.0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"309\" cy=\"115\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"269\" y1=\"105\" x2=\"269\" y2=\"147\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"281\" y1=\"105\" x2=\"281\" y2=\"147\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"293\" y1=\"105\" x2=\"293\" y2=\"147\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><rect x=\"318\" y=\"84\" width=\"74\" height=\"74\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M333.0 99.0 Q355.0 121.0 377.0 99.0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"355\" y1=\"110\" x2=\"355\" y2=\"147\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><rect x=\"170\" y=\"158\" width=\"74\" height=\"74\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M185.0 189.0 Q207.0 167.0 229.0 189.0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"179\" cy=\"189\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"207\" y1=\"179\" x2=\"207\" y2=\"221\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><rect x=\"244\" y=\"158\" width=\"74\" height=\"74\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M259.0 173.0 Q281.0 195.0 303.0 173.0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"309\" cy=\"173\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"274\" y1=\"184\" x2=\"274\" y2=\"221\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"288\" y1=\"184\" x2=\"288\" y2=\"221\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><rect x=\"318\" y=\"158\" width=\"74\" height=\"74\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"355\" y=\"206\" font-size=\"30\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#E0245E\">?</text><rect x=\"14\" y=\"10\" width=\"64\" height=\"64\" rx=\"0\" fill=\"#FFF8EC\" stroke=\"#33324A\" stroke-width=\"2\"/><g transform=\"translate(46 42) scale(0.82)\"><path d=\"M-22 -22 Q0 0 22 -22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"-28\" cy=\"-22\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"0\" y1=\"-11\" x2=\"0\" y2=\"26\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><text x=\"46\" y=\"98\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">1</text><rect x=\"90\" y=\"10\" width=\"64\" height=\"64\" rx=\"0\" fill=\"#FFF8EC\" stroke=\"#33324A\" stroke-width=\"2\"/><g transform=\"translate(122 42) scale(0.82)\"><line x1=\"-22\" y1=\"-14\" x2=\"22\" y2=\"-14\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"-14\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"-7\" y1=\"-14\" x2=\"-7\" y2=\"26\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"7\" y1=\"-14\" x2=\"7\" y2=\"26\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><text x=\"122\" y=\"98\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2</text><rect x=\"14\" y=\"128\" width=\"64\" height=\"64\" rx=\"0\" fill=\"#FFF8EC\" stroke=\"#33324A\" stroke-width=\"2\"/><g transform=\"translate(46 160) scale(0.82)\"><line x1=\"-22\" y1=\"-14\" x2=\"22\" y2=\"-14\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"-12\" y1=\"-14\" x2=\"-12\" y2=\"26\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"0\" y1=\"-14\" x2=\"0\" y2=\"26\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"12\" y1=\"-14\" x2=\"12\" y2=\"26\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><text x=\"46\" y=\"216\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><rect x=\"90\" y=\"128\" width=\"64\" height=\"64\" rx=\"0\" fill=\"#FFF8EC\" stroke=\"#33324A\" stroke-width=\"2\"/><g transform=\"translate(122 160) scale(0.82)\"><path d=\"M-22 -6 Q0 -28 22 -6\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"-12\" y1=\"-16\" x2=\"-12\" y2=\"26\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"0\" y1=\"-16\" x2=\"0\" y2=\"26\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"12\" y1=\"-16\" x2=\"12\" y2=\"26\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><text x=\"122\" y=\"216\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text></svg>",
      opcije: ["1", "2", "3", "4", "Nijedna"],
      odgovor: "3",
      objasnjenje: "U svakom redu i koloni ima po jedan luk, jedna ravna crta i jedan „osmeh“, po jedan kružić levo, desno i nijedan, i po 1, 2 i 3 nožice. Nedostaje ravna crta bez kružića sa 3 nožice: sličica 3.",
      izvor: "zadatak 127, str. 43"
    },
    {
      id: 199,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Kako treba da bude ukrašena (ili osenčena) zastavica koja ovde nedostaje?",
      slika: "<svg viewBox=\"0 0 400 256\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><defs><pattern id=\"z128h\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#33324A\" stroke-width=\"2\"/></pattern><pattern id=\"z128d\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\"><circle cx=\"2.5\" cy=\"2.5\" r=\"1.1\" fill=\"#33324A\"/></pattern><pattern id=\"z128l\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\"><line x1=\"0\" y1=\"2.5\" x2=\"5\" y2=\"2.5\" stroke=\"#33324A\" stroke-width=\"2.2\"/></pattern></defs><rect x=\"80\" y=\"8\" width=\"80\" height=\"80\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"94\" y1=\"18\" x2=\"94\" y2=\"78\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"94\" y=\"18\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><rect x=\"160\" y=\"8\" width=\"80\" height=\"80\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"174\" y1=\"18\" x2=\"174\" y2=\"78\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"174,18 224,18 210,33 224,48 174,48\" fill=\"url(#z128l)\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><rect x=\"240\" y=\"8\" width=\"80\" height=\"80\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"254\" y1=\"18\" x2=\"254\" y2=\"78\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"254,18 304,18 254,48\" fill=\"url(#z128d)\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><rect x=\"80\" y=\"88\" width=\"80\" height=\"80\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"94\" y1=\"98\" x2=\"94\" y2=\"158\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"94,98 144,98 130,113 144,128 94,128\" fill=\"url(#z128d)\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><rect x=\"160\" y=\"88\" width=\"80\" height=\"80\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"200\" y=\"139\" font-size=\"30\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#E0245E\">?</text><rect x=\"240\" y=\"88\" width=\"80\" height=\"80\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"254\" y1=\"98\" x2=\"254\" y2=\"158\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"254\" y=\"98\" width=\"50\" height=\"30\" rx=\"0\" fill=\"url(#z128l)\" stroke=\"#33324A\" stroke-width=\"2.2\"/><rect x=\"80\" y=\"168\" width=\"80\" height=\"80\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"94\" y1=\"178\" x2=\"94\" y2=\"238\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"94,178 144,178 94,208\" fill=\"url(#z128l)\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><rect x=\"160\" y=\"168\" width=\"80\" height=\"80\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"174\" y1=\"178\" x2=\"174\" y2=\"238\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"174\" y=\"178\" width=\"50\" height=\"30\" rx=\"0\" fill=\"url(#z128d)\" stroke=\"#33324A\" stroke-width=\"2.2\"/><rect x=\"240\" y=\"168\" width=\"80\" height=\"80\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"254\" y1=\"178\" x2=\"254\" y2=\"238\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"254,178 304,178 290,193 304,208 254,208\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/></svg>",
      opcije: ["Tačkicama", "Vodoravnim linijama", "Uspravnim linijama", "Neobojena (trouglasta)", "Nemoguće je utvrditi"],
      odgovor: "Neobojena (trouglasta)",
      objasnjenje: "U svakom redu i koloni zastavice su različitog oblika i različito ukrašene. Nedostaje trouglasta zastavica bez šara.",
      izvor: "zadatak 128, str. 43"
    },
    {
      id: 200,
      kategorija: "slikovne-zagonetke",
      tezina: 1,
      tekst: "Ovo sada nije težak zadatak! Kog oblika bi trebalo da bude maska koja nedostaje?",
      slika: "<svg viewBox=\"0 0 400 228\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><rect x=\"92\" y=\"6\" width=\"72\" height=\"72\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"101\" y=\"15\" width=\"54\" height=\"54\" rx=\"0\" fill=\"#FFF1CE\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"116\" y1=\"35\" x2=\"124\" y2=\"35\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"35\" x2=\"140\" y2=\"35\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"128\" y1=\"38\" x2=\"128\" y2=\"46\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M119.0 51.0 Q128.0 59.0 137.0 51.0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"164\" y=\"6\" width=\"72\" height=\"72\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"200\" cy=\"42\" r=\"28\" fill=\"#E4FBF8\" stroke=\"#33324A\" stroke-width=\"2.2\"/><circle cx=\"192\" cy=\"36\" r=\"3.2\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"208\" cy=\"36\" r=\"3.2\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"200\" y1=\"38\" x2=\"200\" y2=\"46\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"193\" y1=\"54\" x2=\"207\" y2=\"54\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"236\" y=\"6\" width=\"72\" height=\"72\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"272,12 302,69 242,69\" fill=\"#FFE1E8\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><rect x=\"261\" y=\"39\" width=\"6\" height=\"6\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"277\" y=\"39\" width=\"6\" height=\"6\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"272\" y1=\"44\" x2=\"272\" y2=\"52\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M263.0 63.0 Q272.0 55.0 281.0 63.0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"92\" y=\"78\" width=\"72\" height=\"72\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"128\" cy=\"114\" r=\"28\" fill=\"#E4FBF8\" stroke=\"#33324A\" stroke-width=\"2.2\"/><rect x=\"117\" y=\"105\" width=\"6\" height=\"6\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"133\" y=\"105\" width=\"6\" height=\"6\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"128\" y1=\"110\" x2=\"128\" y2=\"118\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M119.0 129.0 Q128.0 121.0 137.0 129.0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"164\" y=\"78\" width=\"72\" height=\"72\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"200,84 230,141 170,141\" fill=\"#FFE1E8\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><line x1=\"188\" y1=\"113\" x2=\"196\" y2=\"113\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"204\" y1=\"113\" x2=\"212\" y2=\"113\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"116\" x2=\"200\" y2=\"124\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M191.0 129.0 Q200.0 137.0 209.0 129.0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"236\" y=\"78\" width=\"72\" height=\"72\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"245\" y=\"87\" width=\"54\" height=\"54\" rx=\"0\" fill=\"#FFF1CE\" stroke=\"#33324A\" stroke-width=\"2.2\"/><circle cx=\"264\" cy=\"108\" r=\"3.2\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"280\" cy=\"108\" r=\"3.2\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"272\" y1=\"110\" x2=\"272\" y2=\"118\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"265\" y1=\"126\" x2=\"279\" y2=\"126\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"92\" y=\"150\" width=\"72\" height=\"72\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"128,156 158,213 98,213\" fill=\"#FFE1E8\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"120\" cy=\"186\" r=\"3.2\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"136\" cy=\"186\" r=\"3.2\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"128\" y1=\"188\" x2=\"128\" y2=\"196\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"121\" y1=\"204\" x2=\"135\" y2=\"204\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"164\" y=\"150\" width=\"72\" height=\"72\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"173\" y=\"159\" width=\"54\" height=\"54\" rx=\"0\" fill=\"#FFF1CE\" stroke=\"#33324A\" stroke-width=\"2.2\"/><rect x=\"189\" y=\"177\" width=\"6\" height=\"6\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"205\" y=\"177\" width=\"6\" height=\"6\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"200\" y1=\"182\" x2=\"200\" y2=\"190\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M191.0 201.0 Q200.0 193.0 209.0 201.0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"236\" y=\"150\" width=\"72\" height=\"72\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"272\" y=\"197\" font-size=\"30\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#E0245E\">?</text></svg>",
      opcije: ["Trougaonog", "Kvadratnog", "Pravougaonog", "Kružnog", "Nemoguće je utvrditi"],
      odgovor: "Kružnog",
      objasnjenje: "U svakom redu treba da postoje kvadratna, kružna i trougaona maska. U trećem redu nedostaje kružna.",
      izvor: "zadatak 129, str. 44"
    },
    {
      id: 201,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Produži dalje. Uoči pravilo po kojem su crtani ovi „zmajevi“, pa zamisli još dva „zmaja“ u produžetku. Koja figura će se naći na poslednjem „zmaju“ u tom novom nizu?",
      slika: "<svg viewBox=\"0 0 400 200\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><polygon points=\"40,14 64,58 40,102 16,58\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40,48 49,65 31,65\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M40 102 q-12 16 0 30 q12 14 0 28 q-10 12 0 22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"78,14 130,14 104,112\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"96\" y=\"32\" width=\"16\" height=\"16\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><path d=\"M104 112 q-12 16 0 30 q12 14 0 28 q-10 12 0 22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"168,14 192,58 168,102 144,58\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"168\" cy=\"58\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><path d=\"M168 102 q-12 16 0 30 q12 14 0 28 q-10 12 0 22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"206,14 258,14 232,112\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"232,30 241,47 223,47\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M232 112 q-12 16 0 30 q12 14 0 28 q-10 12 0 22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"296,14 320,58 296,102 272,58\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"288\" y=\"50\" width=\"16\" height=\"16\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><path d=\"M296 102 q-12 16 0 30 q12 14 0 28 q-10 12 0 22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"334,14 386,14 360,112\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"360\" cy=\"40\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><path d=\"M360 112 q-12 16 0 30 q12 14 0 28 q-10 12 0 22\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
      opcije: ["Trougao", "Kvadrat", "Neobojeni krug", "Krug obojen crnom bojom", "Neka nova figura"],
      odgovor: "Kvadrat",
      objasnjenje: "Figure se ponavljaju redom: trougao, kvadrat, crni krug. Sedmi zmaj dobija trougao, a osmi kvadrat.",
      izvor: "zadatak 130, str. 44"
    },
    {
      id: 202,
      kategorija: "slikovne-zagonetke",
      tezina: 1,
      tekst: "Ima li ovde kvadrata? Koje među figurama označenim brojevima 1, 2, 3 i 4 predstavljaju kvadrate?",
      slika: "<svg viewBox=\"0 0 400 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><polygon points=\"20,140 60,70 150,70 110,140\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"85\" y=\"112\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">1</text><rect x=\"170\" y=\"40\" width=\"60\" height=\"100\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"200\" y=\"96\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2</text><rect x=\"250\" y=\"95\" width=\"45\" height=\"45\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"272\" y=\"125\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><rect x=\"310\" y=\"50\" width=\"80\" height=\"80\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><text x=\"350\" y=\"98\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text></svg>",
      opcije: ["Figura 1", "Figura 2", "Samo figura 3", "Samo figura 4", "Figure 3 i 4 predstavljaju kvadrate"],
      odgovor: "Figure 3 i 4 predstavljaju kvadrate",
      objasnjenje: "Kvadrat ima četiri jednake stranice i prave uglove. To su figure 3 i 4, bez obzira što su različite veličine.",
      izvor: "zadatak 158, str. 53"
    },
    {
      id: 203,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Koliko kvadrata ima na sledećoj slici?",
      slika: "<svg viewBox=\"0 0 400 190\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><g transform=\"translate(200 95) rotate(0)\"><rect x=\"-60\" y=\"-60\" width=\"120\" height=\"120\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><line x1=\"0\" y1=\"-60\" x2=\"0\" y2=\"60\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"-60\" y1=\"0\" x2=\"60\" y2=\"0\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></g></svg>",
      opcije: ["2", "3", "4", "5", "6"],
      odgovor: "5",
      objasnjenje: "Ima 4 mala kvadrata i još 1 veliki kvadrat koji ih sve obuhvata: 4 + 1 = 5.",
      izvor: "zadatak 159, str. 54"
    },
    {
      id: 204,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Koliko kvadrata ima na sledećoj slici?",
      slika: "<svg viewBox=\"0 0 400 190\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><g transform=\"translate(200 95) rotate(36)\"><rect x=\"-60\" y=\"-60\" width=\"120\" height=\"120\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><line x1=\"0\" y1=\"-60\" x2=\"0\" y2=\"60\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"-60\" y1=\"0\" x2=\"60\" y2=\"0\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></g></svg>",
      opcije: ["2", "3", "4", "5", "6"],
      odgovor: "5",
      objasnjenje: "Ima 4 mala i 1 veliki kvadrat, kao i kad slika nije okrenuta. Položaj ne menja broj kvadrata.",
      izvor: "zadatak 160, str. 54"
    },
    {
      id: 205,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Kad utvrdiš na kojoj od ove dve slike ima više kvadrata, prvoj ili drugoj, odgovori kolika je razlika između ta dva broja.",
      slika: "<svg viewBox=\"0 0 400 230\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><rect x=\"40\" y=\"30\" width=\"140\" height=\"140\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><polygon points=\"110,30 180,100 110,170 40,100\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"75\" y=\"65\" width=\"70\" height=\"70\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\"/><polygon points=\"230,80 300,25 370,80\" fill=\"#FFD6A5\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"230\" y=\"80\" width=\"140\" height=\"140\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"250\" y=\"105\" width=\"34\" height=\"34\" rx=\"0\" fill=\"#BDE0FE\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"300\" y=\"105\" width=\"34\" height=\"34\" rx=\"0\" fill=\"#BDE0FE\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"316\" y=\"166\" width=\"54\" height=\"54\" rx=\"0\" fill=\"#FFF1CE\" stroke=\"#33324A\" stroke-width=\"2.5\"/></svg>",
      opcije: ["1", "2", "3", "4", "Na obe slike je isti broj kvadrata"],
      odgovor: "1",
      objasnjenje: "Na prvoj slici su 3 kvadrata (spoljni, okrenuti i unutrašnji). Na drugoj su 4 (zid kuće, dva prozora i vrata). Razlika je 1.",
      izvor: "zadatak 161, str. 54"
    },
    {
      id: 206,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Kojim brojem je označena slika na kojoj ima najviše kvadrata?",
      slika: "<svg viewBox=\"0 0 400 140\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><rect x=\"10\" y=\"20\" width=\"80\" height=\"80\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"100\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"10\" y1=\"60\" x2=\"90\" y2=\"60\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"150,18 192,60 150,102 108,60\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"129\" y=\"39\" width=\"42\" height=\"42\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"205\" y=\"20\" width=\"80\" height=\"80\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><polygon points=\"245,20 285,60 245,100 205,60\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"225\" y=\"40\" width=\"40\" height=\"40\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"303\" y=\"18\" width=\"84\" height=\"84\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"317\" y=\"32\" width=\"56\" height=\"56\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"331\" y=\"46\" width=\"28\" height=\"28\" rx=\"0\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.5\"/><line x1=\"345\" y1=\"18\" x2=\"345\" y2=\"102\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"303\" y1=\"60\" x2=\"387\" y2=\"60\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"50\" y=\"132\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">1</text><text x=\"150\" y=\"132\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2</text><text x=\"245\" y=\"132\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><text x=\"345\" y=\"132\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text></svg>",
      opcije: ["1", "2", "3", "4", "Na svim slikama je isti broj kvadrata"],
      odgovor: "4",
      objasnjenje: "Na slici 1 ima 5 kvadrata, na slici 2 ima 2, na slici 3 ima 3, a na slici 4 čak 15: tamo se slika 1 ponavlja tri puta, sve manja i manja.",
      izvor: "zadatak 162, str. 55"
    },
    {
      id: 207,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Kojim brojem je označen čajnik koji se razlikuje od ostalih?",
      slika: "<svg viewBox=\"0 0 400 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><rect x=\"5\" y=\"5\" width=\"94\" height=\"125\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"15\" y=\"24\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"start\" fill=\"#33324A\">1</text><polygon points=\"27,82 -3,60 3,54 33,100\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M33 70 Q31 34 55 34 Q79 34 77 70\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"55\" cy=\"94\" rx=\"34\" ry=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M37 74 Q55 60 73 74\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"49\" y=\"58\" width=\"12\" height=\"7\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"103\" y=\"5\" width=\"94\" height=\"125\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"113\" y=\"24\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"start\" fill=\"#33324A\">2</text><polygon points=\"125,82 95,60 101,54 131,100\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M131 70 Q129 34 153 34 Q177 34 175 70\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"153\" cy=\"94\" rx=\"34\" ry=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M135 74 Q153 60 171 74\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"147\" y=\"58\" width=\"12\" height=\"7\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"201\" y=\"5\" width=\"94\" height=\"125\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"211\" y=\"24\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"start\" fill=\"#33324A\">3</text><polygon points=\"223,82 193,60 199,54 229,100\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M229 70 Q227 34 251 34 Q275 34 273 70\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"46\" x2=\"237\" y2=\"50\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"270\" y1=\"46\" x2=\"265\" y2=\"50\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><ellipse cx=\"251\" cy=\"94\" rx=\"34\" ry=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M233 74 Q251 60 269 74\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"245\" y=\"58\" width=\"12\" height=\"7\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"299\" y=\"5\" width=\"94\" height=\"125\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"309\" y=\"24\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"start\" fill=\"#33324A\">4</text><polygon points=\"321,82 291,60 297,54 327,100\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M327 70 Q325 34 349 34 Q373 34 371 70\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"349\" cy=\"94\" rx=\"34\" ry=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><path d=\"M331 74 Q349 60 367 74\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"343\" y=\"58\" width=\"12\" height=\"7\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/></svg>",
      opcije: ["1", "2", "3", "4", "Svi čajnici su jednaki"],
      odgovor: "3",
      objasnjenje: "Drška čajnika broj 3 ima dve bele crtice, a drške ostalih čajnika nemaju.",
      izvor: "zadatak 168, str. 56"
    },
    {
      id: 208,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Među sledećim rečenicama samo je jedna netačna. Koja? Na ovoj slici vidimo:",
      slika: "<svg viewBox=\"0 0 400 330\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><g transform=\"translate(0 18)\"><ellipse cx=\"200\" cy=\"165\" rx=\"190\" ry=\"132\" fill=\"#EAF4E1\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"269.8\" y=\"39.5\" width=\"20\" height=\"34\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"266.8,39.5 292.8,39.5 279.8,15.5\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"276.8\" y=\"49.5\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"367.6\" y=\"124\" width=\"20\" height=\"34\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"364.6,124 390.6,124 377.6,100\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"374.6\" y=\"134\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"331.7\" y=\"228.8\" width=\"20\" height=\"34\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"328.7,228.8 354.7,228.8 341.7,204.8\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"338.7\" y=\"238.8\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"189.1\" y=\"275\" width=\"20\" height=\"34\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"186.1,275 212.1,275 199.1,251\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"196.1\" y=\"285\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"47.1\" y=\"227.8\" width=\"20\" height=\"34\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"44.1,227.8 70.1,227.8 57.1,203.8\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"54.1\" y=\"237.8\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"12.8\" y=\"122.8\" width=\"20\" height=\"34\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"9.8,122.8 35.8,122.8 22.8,98.8\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"19.8\" y=\"132.8\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"111.9\" y=\"39\" width=\"20\" height=\"34\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"108.9,39 134.9,39 121.9,15\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"118.9\" y=\"49\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><ellipse cx=\"200\" cy=\"228\" rx=\"100\" ry=\"34\" fill=\"#9AD0F5\" stroke=\"#33324A\" stroke-width=\"2\"/><ellipse cx=\"130\" cy=\"222\" rx=\"13\" ry=\"7\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><path d=\"M139 219 Q144 202 138 202\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"138,201 132,203 138,205\" fill=\"#FFB300\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><ellipse cx=\"165\" cy=\"238\" rx=\"13\" ry=\"7\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><path d=\"M174 235 Q179 218 173 218\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"173,217 167,219 173,221\" fill=\"#FFB300\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><ellipse cx=\"195\" cy=\"215\" rx=\"13\" ry=\"7\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><path d=\"M204 212 Q209 195 203 195\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"203,194 197,196 203,198\" fill=\"#FFB300\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><ellipse cx=\"225\" cy=\"240\" rx=\"13\" ry=\"7\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><path d=\"M234 237 Q239 220 233 220\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"233,219 227,221 233,223\" fill=\"#FFB300\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><ellipse cx=\"255\" cy=\"220\" rx=\"13\" ry=\"7\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><path d=\"M264 217 Q269 200 263 200\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"263,199 257,201 263,203\" fill=\"#FFB300\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><ellipse cx=\"280\" cy=\"236\" rx=\"13\" ry=\"7\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><path d=\"M289 233 Q294 216 288 216\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"288,215 282,217 288,219\" fill=\"#FFB300\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><ellipse cx=\"150\" cy=\"208\" rx=\"13\" ry=\"7\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><path d=\"M159 205 Q164 188 158 188\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"158,187 152,189 158,191\" fill=\"#FFB300\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><rect x=\"150\" y=\"110\" width=\"100\" height=\"60\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2.2\"/><path d=\"M188 170 v-22 a12 12 0 0 1 24 0 v22\" fill=\"#8B5E3C\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"144\" y=\"67\" width=\"16\" height=\"45\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"141,67 163,67 152,43\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"149\" y=\"77\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"164\" y=\"52\" width=\"16\" height=\"60\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"161,52 183,52 172,28\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"169\" y=\"62\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"180\" y=\"37\" width=\"16\" height=\"75\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"177,37 199,37 188,13\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"185\" y=\"47\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"192\" y=\"22\" width=\"16\" height=\"90\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"189,22 211,22 200,-2\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"197\" y=\"32\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"204\" y=\"37\" width=\"16\" height=\"75\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"201,37 223,37 212,13\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"209\" y=\"47\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"220\" y=\"52\" width=\"16\" height=\"60\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"217,52 239,52 228,28\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"225\" y=\"62\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"240\" y=\"67\" width=\"16\" height=\"45\" rx=\"0\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"237,67 259,67 248,43\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"245\" y=\"77\" width=\"6\" height=\"9\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"87\" y=\"116\" width=\"6\" height=\"16\" rx=\"0\" fill=\"#8B5E3C\" stroke=\"#33324A\" stroke-width=\"1.5\"/><circle cx=\"90\" cy=\"106\" r=\"13\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><rect x=\"107\" y=\"171\" width=\"6\" height=\"16\" rx=\"0\" fill=\"#8B5E3C\" stroke=\"#33324A\" stroke-width=\"1.5\"/><circle cx=\"110\" cy=\"161\" r=\"13\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><rect x=\"307\" y=\"116\" width=\"6\" height=\"16\" rx=\"0\" fill=\"#8B5E3C\" stroke=\"#33324A\" stroke-width=\"1.5\"/><circle cx=\"310\" cy=\"106\" r=\"13\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><rect x=\"287\" y=\"171\" width=\"6\" height=\"16\" rx=\"0\" fill=\"#8B5E3C\" stroke=\"#33324A\" stroke-width=\"1.5\"/><circle cx=\"290\" cy=\"161\" r=\"13\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><rect x=\"117\" y=\"81\" width=\"6\" height=\"16\" rx=\"0\" fill=\"#8B5E3C\" stroke=\"#33324A\" stroke-width=\"1.5\"/><circle cx=\"120\" cy=\"71\" r=\"13\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><rect x=\"277\" y=\"81\" width=\"6\" height=\"16\" rx=\"0\" fill=\"#8B5E3C\" stroke=\"#33324A\" stroke-width=\"1.5\"/><circle cx=\"280\" cy=\"71\" r=\"13\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/><rect x=\"72\" y=\"156\" width=\"6\" height=\"16\" rx=\"0\" fill=\"#8B5E3C\" stroke=\"#33324A\" stroke-width=\"1.5\"/><circle cx=\"75\" cy=\"146\" r=\"13\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2\"/></g></svg>",
      opcije: ["7 labudova", "7 stabala", "7 kula oko dvorca", "7 riba u jezeru", "7 kula na dvorcu"],
      odgovor: "7 riba u jezeru",
      objasnjenje: "Labudova, stabala, kula oko dvorca i kula na dvorcu ima po 7. Riba u jezeru se ne vidi nijedna.",
      izvor: "zadatak 170, str. 57"
    },
    {
      id: 209,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Samo kako ti oko pokazuje! Pera i Marko su drugovi iz istog odeljenja. Oni žure u školu, svako kroz svoj lavirint. Pokušaj, samo gledanjem, kaže se još i „golim okom“, da proceniš koji dečak treba da pređe kraći put da bi stigao do škole.",
      slika: "<svg viewBox=\"0 0 400 310\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><g transform=\"translate(0 10)\"><rect x=\"150\" y=\"8\" width=\"100\" height=\"40\" rx=\"0\" fill=\"#FFD6A5\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"144,8 200,-2 256,8\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"158\" y=\"18\" width=\"10\" height=\"12\" rx=\"0\" fill=\"#BDE0FE\" stroke=\"#33324A\" stroke-width=\"1.5\"/><rect x=\"176\" y=\"18\" width=\"10\" height=\"12\" rx=\"0\" fill=\"#BDE0FE\" stroke=\"#33324A\" stroke-width=\"1.5\"/><rect x=\"194\" y=\"18\" width=\"10\" height=\"12\" rx=\"0\" fill=\"#BDE0FE\" stroke=\"#33324A\" stroke-width=\"1.5\"/><rect x=\"212\" y=\"18\" width=\"10\" height=\"12\" rx=\"0\" fill=\"#BDE0FE\" stroke=\"#33324A\" stroke-width=\"1.5\"/><rect x=\"230\" y=\"18\" width=\"10\" height=\"12\" rx=\"0\" fill=\"#BDE0FE\" stroke=\"#33324A\" stroke-width=\"1.5\"/><text x=\"200\" y=\"64\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">ŠKOLA</text><rect x=\"250\" y=\"80\" width=\"130\" height=\"198\" rx=\"0\" fill=\"#FFF8EC\" stroke=\"#33324A\" stroke-width=\"3\"/><line x1=\"250\" y1=\"102\" x2=\"346\" y2=\"102\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"284\" y1=\"124\" x2=\"380\" y2=\"124\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"146\" x2=\"346\" y2=\"146\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"284\" y1=\"168\" x2=\"380\" y2=\"168\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"190\" x2=\"346\" y2=\"190\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"284\" y1=\"212\" x2=\"380\" y2=\"212\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"234\" x2=\"346\" y2=\"234\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"284\" y1=\"256\" x2=\"380\" y2=\"256\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"80\" width=\"90\" height=\"102\" rx=\"0\" fill=\"#FFF8EC\" stroke=\"#33324A\" stroke-width=\"3\"/><line x1=\"30\" y1=\"114\" x2=\"86\" y2=\"114\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"148\" x2=\"120\" y2=\"148\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"315\" y=\"300\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">Pera</text><text x=\"75\" y=\"200\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">Marko</text><line x1=\"75\" y1=\"178\" x2=\"75\" y2=\"183\" stroke=\"#33324A\" stroke-width=\"0\" stroke-linecap=\"round\"/></g></svg>",
      opcije: ["Marko", "Pera", "Putevi su im jednaki", "Zavisi ko trči do škole", "To je nemoguće uraditi „golim okom“"],
      odgovor: "Marko",
      objasnjenje: "Markov lavirint je mali i ima samo nekoliko krivina, a Perin put mnogo puta vijuga levo-desno. Marko prelazi kraći put.",
      izvor: "zadatak 171, str. 58"
    },
    {
      id: 210,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Veselog čovečuljka obično crtamo sa osmehom, a tužnog sa tužnim ustima, kao gore na slici. Na koliko različitih načina možemo „ukrasiti“ donji par čovečuljaka?",
      slika: "<svg viewBox=\"0 0 400 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><circle cx=\"60\" cy=\"40\" r=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"52\" cy=\"34\" r=\"2.4\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"68\" cy=\"34\" r=\"2.4\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><line x1=\"60\" y1=\"37\" x2=\"60\" y2=\"44\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M50 49 Q60 58 70 49\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"100\" y=\"46\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"start\" fill=\"#33324A\">veseo</text><circle cx=\"250\" cy=\"40\" r=\"24\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"242\" cy=\"34\" r=\"2.4\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"258\" cy=\"34\" r=\"2.4\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><line x1=\"250\" y1=\"37\" x2=\"250\" y2=\"44\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M240 56 Q250 47 260 56\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"290\" y=\"46\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"start\" fill=\"#33324A\">tužan</text><line x1=\"20\" y1=\"82\" x2=\"380\" y2=\"82\" stroke=\"#B9A98F\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><circle cx=\"165\" cy=\"135\" r=\"30\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"157\" cy=\"129\" r=\"2.4\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"173\" cy=\"129\" r=\"2.4\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><line x1=\"165\" y1=\"132\" x2=\"165\" y2=\"139\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"209.9\" cy=\"124.1\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"214.6\" cy=\"115.5\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"221.6\" cy=\"108.8\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"230.4\" cy=\"104.5\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"240\" cy=\"103\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"249.6\" cy=\"104.5\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"258.4\" cy=\"108.8\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"265.4\" cy=\"115.5\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"270.1\" cy=\"124.1\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><circle cx=\"240\" cy=\"135\" r=\"30\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.5\"/><circle cx=\"232\" cy=\"129\" r=\"2.4\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"248\" cy=\"129\" r=\"2.4\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><line x1=\"240\" y1=\"132\" x2=\"240\" y2=\"139\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
      opcije: ["1", "2", "3", "4", "6"],
      odgovor: "4",
      objasnjenje: "Oba vesela; prvi veseo, a drugi tužan; prvi tužan, a drugi veseo; oba tužna. To su 4 načina.",
      izvor: "zadatak 172, str. 59"
    },
    {
      id: 211,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Zeka treba da stigne do kuće, ali tako što može da prolazi samo preko onih polja na kojima su brojevi manji od 7. Koliki je zbir svih brojeva na koje je Zeka na tom putu naišao?",
      slika: "<svg viewBox=\"0 0 400 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><line x1=\"100\" y1=\"30\" x2=\"162\" y2=\"30\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"30\" x2=\"100\" y2=\"92\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"30\" x2=\"224\" y2=\"30\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"92\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"30\" x2=\"286\" y2=\"30\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"30\" x2=\"224\" y2=\"92\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"286\" y1=\"30\" x2=\"286\" y2=\"92\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"92\" x2=\"162\" y2=\"92\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"92\" x2=\"100\" y2=\"154\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"92\" x2=\"224\" y2=\"92\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"92\" x2=\"162\" y2=\"154\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"92\" x2=\"286\" y2=\"92\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"92\" x2=\"224\" y2=\"154\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"286\" y1=\"92\" x2=\"286\" y2=\"154\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"154\" x2=\"162\" y2=\"154\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"154\" x2=\"100\" y2=\"216\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"154\" x2=\"224\" y2=\"154\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"154\" x2=\"162\" y2=\"216\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"154\" x2=\"286\" y2=\"154\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"154\" x2=\"224\" y2=\"216\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"286\" y1=\"154\" x2=\"286\" y2=\"216\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"216\" x2=\"162\" y2=\"216\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"216\" x2=\"224\" y2=\"216\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"216\" x2=\"286\" y2=\"216\" stroke=\"#C9B79C\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"30\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"100\" y=\"37\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">6</text><circle cx=\"162\" cy=\"30\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"162\" y=\"37\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">5</text><circle cx=\"224\" cy=\"30\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"224\" y=\"37\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">8</text><circle cx=\"286\" cy=\"30\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"286\" y=\"37\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">1</text><circle cx=\"100\" cy=\"92\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"100\" y=\"99\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">10</text><circle cx=\"162\" cy=\"92\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"162\" y=\"99\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text><circle cx=\"224\" cy=\"92\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"224\" y=\"99\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2</text><circle cx=\"286\" cy=\"92\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"286\" y=\"99\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><circle cx=\"100\" cy=\"154\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"100\" y=\"161\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">8</text><circle cx=\"162\" cy=\"154\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"162\" y=\"161\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">5</text><circle cx=\"224\" cy=\"154\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"224\" y=\"161\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">9</text><circle cx=\"286\" cy=\"154\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"286\" y=\"161\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">6</text><circle cx=\"100\" cy=\"216\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"100\" y=\"223\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">7</text><circle cx=\"162\" cy=\"216\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"162\" y=\"223\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">6</text><circle cx=\"224\" cy=\"216\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"224\" y=\"223\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">8</text><circle cx=\"286\" cy=\"216\" r=\"18\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"286\" y=\"223\" font-size=\"19\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><line x1=\"40\" y1=\"30\" x2=\"72\" y2=\"30\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"82,30 70,24 70,36\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><text x=\"40\" y=\"64\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">Zeka</text><circle cx=\"30\" cy=\"22\" r=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><ellipse cx=\"25\" cy=\"4\" rx=\"3.5\" ry=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><ellipse cx=\"35\" cy=\"4\" rx=\"3.5\" ry=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"308\" y1=\"216\" x2=\"324\" y2=\"216\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"328\" y=\"200\" width=\"40\" height=\"34\" rx=\"0\" fill=\"#FFD6A5\" stroke=\"#33324A\" stroke-width=\"2\"/><polygon points=\"322,200 348,176 374,200\" fill=\"#E8574B\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/></svg>",
      opcije: ["18", "26", "29", "31", "36"],
      odgovor: "29",
      objasnjenje: "Postoji samo jedan takav put: 6, 5, 4, 2, 3, 6, 3. Zbir je 6 + 5 + 4 + 2 + 3 + 6 + 3 = 29.",
      izvor: "zadatak 175, str. 60"
    },
    {
      id: 212,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Šta nam govore terazije? Dobro pogledaj sliku, pa pokušaj da odgovoriš koliko kilograma ima ova lubenica.",
      slika: "<svg viewBox=\"0 0 400 200\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><path d=\"M120 190 L280 190 L250 160 L150 160 Z\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"194\" y=\"92\" width=\"12\" height=\"70\" rx=\"0\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"80\" y1=\"100\" x2=\"320\" y2=\"100\" stroke=\"#33324A\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"100\" r=\"7\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><line x1=\"100\" y1=\"100\" x2=\"100\" y2=\"120\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M45 120 Q100 138 155 120 Z\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"300\" y1=\"100\" x2=\"300\" y2=\"120\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M245 120 Q300 138 355 120 Z\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"88\" r=\"32\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2.5\"/><path d=\"M82 58 Q74.8 88 82 118\" fill=\"none\" stroke=\"#1B5E20\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M94 58 Q91.6 88 94 118\" fill=\"none\" stroke=\"#1B5E20\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M106 58 Q108.4 88 106 118\" fill=\"none\" stroke=\"#1B5E20\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M118 58 Q125.2 88 118 118\" fill=\"none\" stroke=\"#1B5E20\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"268,120 298,120 293,96 273,96\" fill=\"#9AA5B1\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"277\" y=\"89\" width=\"12\" height=\"7\" rx=\"2\" fill=\"#9AA5B1\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"283\" y=\"114\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">1 kg</text><polygon points=\"302,120 332,120 327,88 307,88\" fill=\"#9AA5B1\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"311\" y=\"81\" width=\"12\" height=\"7\" rx=\"2\" fill=\"#9AA5B1\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"317\" y=\"114\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">5 kg</text></svg>",
      opcije: ["4", "5", "6", "12", "16"],
      odgovor: "6",
      objasnjenje: "Terazije su u ravnoteži. Na drugom tasu su tegovi od 1 kg i 5 kg, pa lubenica ima 1 + 5 = 6 kg.",
      izvor: "zadatak 180, str. 62"
    },
    {
      id: 213,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Šta nam govore terazije? Dobro pogledaj sliku, pa pokušaj da odgovoriš koliko kilograma ima ova lubenica.",
      slika: "<svg viewBox=\"0 0 400 200\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><path d=\"M120 190 L280 190 L250 160 L150 160 Z\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"194\" y=\"92\" width=\"12\" height=\"70\" rx=\"0\" fill=\"#C98A42\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"80\" y1=\"100\" x2=\"320\" y2=\"100\" stroke=\"#33324A\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"100\" r=\"7\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><line x1=\"100\" y1=\"100\" x2=\"100\" y2=\"120\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M45 120 Q100 138 155 120 Z\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"300\" y1=\"100\" x2=\"300\" y2=\"120\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M245 120 Q300 138 355 120 Z\" fill=\"#E9E3D7\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"88\" r=\"32\" fill=\"#4CAF6D\" stroke=\"#2E7D4F\" stroke-width=\"2.5\"/><path d=\"M82 58 Q74.8 88 82 118\" fill=\"none\" stroke=\"#1B5E20\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M94 58 Q91.6 88 94 118\" fill=\"none\" stroke=\"#1B5E20\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M106 58 Q108.4 88 106 118\" fill=\"none\" stroke=\"#1B5E20\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M118 58 Q125.2 88 118 118\" fill=\"none\" stroke=\"#1B5E20\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"251,120 281,120 276,96 256,96\" fill=\"#9AA5B1\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"260\" y=\"89\" width=\"12\" height=\"7\" rx=\"2\" fill=\"#9AA5B1\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"266\" y=\"114\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">1 kg</text><polygon points=\"285,120 315,120 310,94 290,94\" fill=\"#9AA5B1\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"294\" y=\"87\" width=\"12\" height=\"7\" rx=\"2\" fill=\"#9AA5B1\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"300\" y=\"114\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">2 kg</text><polygon points=\"319,120 349,120 344,92 324,92\" fill=\"#9AA5B1\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"328\" y=\"85\" width=\"12\" height=\"7\" rx=\"2\" fill=\"#9AA5B1\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"334\" y=\"114\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">3 kg</text></svg>",
      opcije: ["6", "8", "10", "12", "16"],
      odgovor: "6",
      objasnjenje: "Terazije su u ravnoteži. Na drugom tasu su tegovi od 1 kg, 2 kg i 3 kg, pa lubenica ima 1 + 2 + 3 = 6 kg.",
      izvor: "zadatak 181, str. 62"
    },
    {
      id: 214,
      kategorija: "sabiranje-oduzimanje",
      tezina: 3,
      tekst: "Šta ovde piše? Dobro pogledaj sledeći zapis:\n* + 7 = *5\nJedna zvezdica krije jednu cifru. Koju cifru krije prva zvezdica? Pazi, račun mora da bude tačan!",
      opcije: ["3", "4", "7", "8", "Zadatak ima više rešenja"],
      odgovor: "8",
      objasnjenje: "Zbir dva jednocifrena broja nije veći od 18, pa je *5 zapravo 15. Onda je * + 7 = 15, a to je 8 + 7.",
      izvor: "zadatak 184, str. 63"
    },
    {
      id: 215,
      kategorija: "slikovne-zagonetke",
      tezina: 2,
      tekst: "Šta rade Aca i Pera? Aca pokazuje koliki je 1 metar, a Pera meri svoju visinu pored metra. Može li ova slika, bar približno, da nam pokaže Perinu visinu?",
      slika: "<svg viewBox=\"0 0 400 212\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><circle cx=\"110\" cy=\"60\" r=\"18\" fill=\"#FFD9B3\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"95\" y=\"80\" width=\"30\" height=\"55\" rx=\"6\" fill=\"#5C7AEA\" stroke=\"#33324A\" stroke-width=\"2.5\"/><line x1=\"98\" y1=\"135\" x2=\"96\" y2=\"185\" stroke=\"#33324A\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"122\" y1=\"135\" x2=\"124\" y2=\"185\" stroke=\"#33324A\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"40\" y=\"88\" width=\"140\" height=\"14\" rx=\"0\" fill=\"#FFE08A\" stroke=\"#33324A\" stroke-width=\"2\"/><line x1=\"54\" y1=\"88\" x2=\"54\" y2=\"95\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"68\" y1=\"88\" x2=\"68\" y2=\"95\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"82\" y1=\"88\" x2=\"82\" y2=\"95\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"96\" y1=\"88\" x2=\"96\" y2=\"95\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"88\" x2=\"110\" y2=\"95\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"124\" y1=\"88\" x2=\"124\" y2=\"95\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"138\" y1=\"88\" x2=\"138\" y2=\"95\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"152\" y1=\"88\" x2=\"152\" y2=\"95\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"166\" y1=\"88\" x2=\"166\" y2=\"95\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"110\" y=\"122\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">1 m</text><text x=\"110\" y=\"205\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">Aca</text><rect x=\"320\" y=\"85\" width=\"14\" height=\"100\" rx=\"0\" fill=\"#FFE08A\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"352\" y=\"140\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"start\" fill=\"#33324A\">1 m</text><line x1=\"320\" y1=\"95\" x2=\"327\" y2=\"95\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"320\" y1=\"105\" x2=\"327\" y2=\"105\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"320\" y1=\"115\" x2=\"327\" y2=\"115\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"320\" y1=\"125\" x2=\"327\" y2=\"125\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"320\" y1=\"135\" x2=\"327\" y2=\"135\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"320\" y1=\"145\" x2=\"327\" y2=\"145\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"320\" y1=\"155\" x2=\"327\" y2=\"155\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"320\" y1=\"165\" x2=\"327\" y2=\"165\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"320\" y1=\"175\" x2=\"327\" y2=\"175\" stroke=\"#33324A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><circle cx=\"290\" cy=\"42\" r=\"17\" fill=\"#FFD9B3\" stroke=\"#33324A\" stroke-width=\"2.5\"/><rect x=\"276\" y=\"60\" width=\"28\" height=\"62\" rx=\"6\" fill=\"#E76F51\" stroke=\"#33324A\" stroke-width=\"2.5\"/><line x1=\"282\" y1=\"122\" x2=\"281\" y2=\"185\" stroke=\"#33324A\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"298\" y1=\"122\" x2=\"299\" y2=\"185\" stroke=\"#33324A\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"185\" x2=\"370\" y2=\"185\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"290\" y=\"205\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">Pera</text></svg>",
      opcije: ["Pera je niži od 1 m.", "Pera je visok tačno 1 m.", "Pera je viši od 1 m.", "Pera je visok 2 m.", "Pera i Aca su iste visine."],
      odgovor: "Pera je viši od 1 m.",
      objasnjenje: "Perina glava je iznad vrha metra koji stoji pored njega, pa je Pera viši od 1 m.",
      izvor: "zadatak 203, str. 68"
    },
    {
      id: 216,
      kategorija: "slikovne-zagonetke",
      tezina: 1,
      tekst: "I na kraju: da se preslišamo! Koliko cifara znaš?",
      slika: "<svg viewBox=\"0 0 400 80\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><g transform=\"translate(24 40) rotate(-6)\"><rect x=\"-16\" y=\"-20\" width=\"32\" height=\"40\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"0\" y=\"9\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">0</text></g><g transform=\"translate(63 40) rotate(4)\"><rect x=\"-16\" y=\"-20\" width=\"32\" height=\"40\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"0\" y=\"9\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">1</text></g><g transform=\"translate(102 40) rotate(-3)\"><rect x=\"-16\" y=\"-20\" width=\"32\" height=\"40\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"0\" y=\"9\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">2</text></g><g transform=\"translate(141 40) rotate(7)\"><rect x=\"-16\" y=\"-20\" width=\"32\" height=\"40\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"0\" y=\"9\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">3</text></g><g transform=\"translate(180 40) rotate(-5)\"><rect x=\"-16\" y=\"-20\" width=\"32\" height=\"40\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"0\" y=\"9\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">4</text></g><g transform=\"translate(219 40) rotate(3)\"><rect x=\"-16\" y=\"-20\" width=\"32\" height=\"40\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"0\" y=\"9\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">5</text></g><g transform=\"translate(258 40) rotate(-7)\"><rect x=\"-16\" y=\"-20\" width=\"32\" height=\"40\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"0\" y=\"9\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">6</text></g><g transform=\"translate(297 40) rotate(5)\"><rect x=\"-16\" y=\"-20\" width=\"32\" height=\"40\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"0\" y=\"9\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">7</text></g><g transform=\"translate(336 40) rotate(-2)\"><rect x=\"-16\" y=\"-20\" width=\"32\" height=\"40\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"0\" y=\"9\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">8</text></g><g transform=\"translate(375 40) rotate(6)\"><rect x=\"-16\" y=\"-20\" width=\"32\" height=\"40\" rx=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"0\" y=\"9\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#fff\">9</text></g></svg>",
      opcije: ["Naravno: 10", "9", "8", "7", "Mnogo"],
      odgovor: "Naravno: 10",
      objasnjenje: "Cifre su 0, 1, 2, 3, 4, 5, 6, 7, 8 i 9. Ima ih 10, a pomoću njih pišemo sve brojeve.",
      izvor: "zadatak 207, str. 70"
    },
    {
      id: 217,
      kategorija: "slikovne-zagonetke",
      tezina: 1,
      tekst: "Kojim brojem je označena torta koja se razlikuje od ostalih?",
      slika: "<svg viewBox=\"0 0 400 240\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><rect x=\"70\" y=\"5\" width=\"260\" height=\"230\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><path d=\"M92 115 q-10 -10 4 -14 q-4 -10 10 -10 L174 91 q14 0 10 10 q14 4 4 14 Z\" fill=\"#FFE1E8\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M106 101 L110 63 Q140 35 170 63 L174 101 Z\" fill=\"#8D5A3B\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M109 73 Q140 67 171 73\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M107 91 Q140 85 173 91\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"118\" y1=\"77\" x2=\"117\" y2=\"87\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"129\" y1=\"77\" x2=\"128.5\" y2=\"87\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"140\" y1=\"77\" x2=\"140\" y2=\"87\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"151\" y1=\"77\" x2=\"151.5\" y2=\"87\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"77\" x2=\"163\" y2=\"87\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"140\" cy=\"43\" r=\"8\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><circle cx=\"140\" cy=\"43\" r=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"114\" y=\"39\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">1</text><path d=\"M217 115 q-10 -10 4 -14 q-4 -10 10 -10 L299 91 q14 0 10 10 q14 4 4 14 Z\" fill=\"#FFE1E8\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M231 101 L235 63 Q265 35 295 63 L299 101 Z\" fill=\"#8D5A3B\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M234 73 Q265 67 296 73\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M232 91 Q265 85 298 91\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"243\" y1=\"77\" x2=\"242\" y2=\"87\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"254\" y1=\"77\" x2=\"253.5\" y2=\"87\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"265\" y1=\"77\" x2=\"265\" y2=\"87\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"276\" y1=\"77\" x2=\"276.5\" y2=\"87\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"287\" y1=\"77\" x2=\"288\" y2=\"87\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"265\" cy=\"43\" r=\"8\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><circle cx=\"265\" cy=\"43\" r=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"239\" y=\"39\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2</text><path d=\"M92 225 q-10 -10 4 -14 q-4 -10 10 -10 L174 201 q14 0 10 10 q14 4 4 14 Z\" fill=\"#FFE1E8\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M106 211 L110 173 Q140 145 170 173 L174 211 Z\" fill=\"#8D5A3B\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M109 183 Q140 177 171 183\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M107 201 Q140 195 173 201\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"118\" y1=\"187\" x2=\"117\" y2=\"197\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"129\" y1=\"187\" x2=\"128.5\" y2=\"197\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"140\" y1=\"187\" x2=\"140\" y2=\"197\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"151\" y1=\"187\" x2=\"151.5\" y2=\"197\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"187\" x2=\"163\" y2=\"197\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"140\" cy=\"153\" r=\"8\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"2.2\"/><text x=\"114\" y=\"149\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3</text><path d=\"M217 225 q-10 -10 4 -14 q-4 -10 10 -10 L299 201 q14 0 10 10 q14 4 4 14 Z\" fill=\"#FFE1E8\" stroke=\"#33324A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M231 211 L235 173 Q265 145 295 173 L299 211 Z\" fill=\"#8D5A3B\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M234 183 Q265 177 296 183\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M232 201 Q265 195 298 201\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"243\" y1=\"187\" x2=\"242\" y2=\"197\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"254\" y1=\"187\" x2=\"253.5\" y2=\"197\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"265\" y1=\"187\" x2=\"265\" y2=\"197\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"276\" y1=\"187\" x2=\"276.5\" y2=\"197\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"287\" y1=\"187\" x2=\"288\" y2=\"197\" stroke=\"#FFD6A5\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"265\" cy=\"153\" r=\"8\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><circle cx=\"265\" cy=\"153\" r=\"3\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><text x=\"239\" y=\"149\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4</text></svg>",
      opcije: ["1", "2", "3", "4", "5"],
      odgovor: "3",
      objasnjenje: "Na vrhu torte broj 3 je crni kružić, a na ostalim tortama beli.",
      izvor: "Mislisa 2019, 1. razred, zad. 1, str. 104"
    },
    {
      id: 218,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Koliko pari jednakih rukavica ima na ovoj slici?",
      slika: "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><g transform=\"translate(40 60) rotate(-30) scale(1 1)\"><path d=\"M-16 26 L-18 -4 Q-20 -30 2 -30 Q20 -30 18 -6 L18 26 Z\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-18 2 Q-34 -4 -30 -16 Q-26 -24 -16 -14\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"2\" cy=\"-10\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"-18\" y=\"26\" width=\"36\" height=\"14\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/></g><g transform=\"translate(110 55) rotate(20) scale(-1 1)\"><path d=\"M-16 26 L-18 -4 Q-20 -30 2 -30 Q20 -30 18 -6 L18 26 Z\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-18 2 Q-34 -4 -30 -16 Q-26 -24 -16 -14\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"2\" cy=\"-10\" r=\"5\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"-18\" y=\"26\" width=\"36\" height=\"14\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"-18\" y1=\"33\" x2=\"18\" y2=\"33\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(180 60) rotate(-15) scale(1 1)\"><path d=\"M-16 26 L-18 -4 Q-20 -30 2 -30 Q20 -30 18 -6 L18 26 Z\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-18 2 Q-34 -4 -30 -16 Q-26 -24 -16 -14\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"-18\" y=\"26\" width=\"36\" height=\"14\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"-18\" y1=\"30\" x2=\"18\" y2=\"30\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"-18\" y1=\"36\" x2=\"18\" y2=\"36\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(250 55) rotate(35) scale(1 1)\"><path d=\"M-16 26 L-18 -4 Q-20 -30 2 -30 Q20 -30 18 -6 L18 26 Z\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-18 2 Q-34 -4 -30 -16 Q-26 -24 -16 -14\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"2\" cy=\"-10\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"-18\" y=\"26\" width=\"36\" height=\"14\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"2.2\"/></g><g transform=\"translate(330 60) rotate(-20) scale(-1 1)\"><path d=\"M-16 26 L-18 -4 Q-20 -30 2 -30 Q20 -30 18 -6 L18 26 Z\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-18 2 Q-34 -4 -30 -16 Q-26 -24 -16 -14\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"2\" cy=\"-10\" r=\"5\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"-18\" y=\"26\" width=\"36\" height=\"14\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/></g><g transform=\"translate(55 165) rotate(25) scale(1 1)\"><path d=\"M-16 26 L-18 -4 Q-20 -30 2 -30 Q20 -30 18 -6 L18 26 Z\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-18 2 Q-34 -4 -30 -16 Q-26 -24 -16 -14\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"-18\" y=\"26\" width=\"36\" height=\"14\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"-18\" y1=\"33\" x2=\"18\" y2=\"33\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(130 170) rotate(-35) scale(1 1)\"><path d=\"M-16 26 L-18 -4 Q-20 -30 2 -30 Q20 -30 18 -6 L18 26 Z\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-18 2 Q-34 -4 -30 -16 Q-26 -24 -16 -14\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"2\" cy=\"-10\" r=\"5\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"-18\" y=\"26\" width=\"36\" height=\"14\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"-18\" y1=\"30\" x2=\"18\" y2=\"30\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"-18\" y1=\"36\" x2=\"18\" y2=\"36\" stroke=\"#33324A\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(205 165) rotate(15) scale(-1 1)\"><path d=\"M-16 26 L-18 -4 Q-20 -30 2 -30 Q20 -30 18 -6 L18 26 Z\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-18 2 Q-34 -4 -30 -16 Q-26 -24 -16 -14\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"2\" cy=\"-10\" r=\"6\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><rect x=\"-18\" y=\"26\" width=\"36\" height=\"14\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"-18\" y1=\"33\" x2=\"18\" y2=\"33\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(280 170) rotate(-10) scale(-1 1)\"><path d=\"M-16 26 L-18 -4 Q-20 -30 2 -30 Q20 -30 18 -6 L18 26 Z\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-18 2 Q-34 -4 -30 -16 Q-26 -24 -16 -14\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"-18\" y=\"26\" width=\"36\" height=\"14\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"2.2\"/></g><g transform=\"translate(350 165) rotate(30) scale(1 1)\"><path d=\"M-16 26 L-18 -4 Q-20 -30 2 -30 Q20 -30 18 -6 L18 26 Z\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-18 2 Q-34 -4 -30 -16 Q-26 -24 -16 -14\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"2\" cy=\"-10\" r=\"5\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><rect x=\"-18\" y=\"26\" width=\"36\" height=\"14\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2.2\"/><line x1=\"-18\" y1=\"33\" x2=\"18\" y2=\"33\" stroke=\"#33324A\" stroke-width=\"3\" stroke-linecap=\"round\"/></g></svg>",
      opcije: ["1 par", "2 para", "3 para", "4 para", "5 pari"],
      odgovor: "1 par",
      objasnjenje: "Jednake su samo dve rukavice sa crnom tačkom i jednom trakom na manžetni. Sve ostale se razlikuju po šari ili manžetni.",
      izvor: "Mislisa 2019, 1. razred, zad. 4, str. 105"
    },
    {
      id: 219,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Od jednakih štapića složeno je 5 kvadrata. Koliko najmanje štapića treba da uklonimo da bi na slici ostala samo 3 kvadrata?",
      slika: "<svg viewBox=\"0 0 400 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><line x1=\"31\" y1=\"40\" x2=\"89\" y2=\"40\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"31\" cy=\"40\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"31\" y1=\"110\" x2=\"89\" y2=\"110\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"31\" cy=\"110\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"101\" y1=\"40\" x2=\"159\" y2=\"40\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"101\" cy=\"40\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"101\" y1=\"110\" x2=\"159\" y2=\"110\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"101\" cy=\"110\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"171\" y1=\"40\" x2=\"229\" y2=\"40\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"171\" cy=\"40\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"171\" y1=\"110\" x2=\"229\" y2=\"110\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"171\" cy=\"110\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"241\" y1=\"40\" x2=\"299\" y2=\"40\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"241\" cy=\"40\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"241\" y1=\"110\" x2=\"299\" y2=\"110\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"241\" cy=\"110\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"311\" y1=\"40\" x2=\"369\" y2=\"40\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"311\" cy=\"40\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"311\" y1=\"110\" x2=\"369\" y2=\"110\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"311\" cy=\"110\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"25\" y1=\"46\" x2=\"25\" y2=\"104\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"25\" cy=\"46\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"95\" y1=\"46\" x2=\"95\" y2=\"104\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"95\" cy=\"46\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"165\" y1=\"46\" x2=\"165\" y2=\"104\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"165\" cy=\"46\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"235\" y1=\"46\" x2=\"235\" y2=\"104\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"235\" cy=\"46\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"305\" y1=\"46\" x2=\"305\" y2=\"104\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"305\" cy=\"46\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/><line x1=\"375\" y1=\"46\" x2=\"375\" y2=\"104\" stroke=\"#C98A42\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"375\" cy=\"46\" r=\"4.5\" fill=\"#E53935\" stroke=\"#B71C1C\" stroke-width=\"1.2\"/></svg>",
      opcije: ["2", "3", "4", "5", "6"],
      odgovor: "4",
      objasnjenje: "Uklone se gornji i donji štapić drugog i četvrtog kvadrata. Ostaju prvi, treći i peti kvadrat.",
      izvor: "Mislisa 2019, 1. razred, zad. 10, str. 107"
    },
    {
      id: 220,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Kad otkriješ pravilo po kojem je od slike 1 nastala slika 2, onda po istom pravilu zamisli kako treba popuniti zvezdicama sliku 4, gledajući sliku 3. Koliko će kvadratića na slici 4 ostati bez zvezdice?",
      slika: "<svg viewBox=\"0 0 400 280\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><text x=\"115\" y=\"18\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">Slika 1</text><text x=\"285\" y=\"18\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">Slika 2</text><rect x=\"70\" y=\"26\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"100\" y=\"26\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"130\" y=\"26\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"70\" y=\"56\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"100\" y=\"56\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"130\" y=\"56\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"70\" y=\"86\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"100\" y=\"86\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"130\" y=\"86\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"240\" y=\"26\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"270\" y=\"26\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"300\" y=\"26\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"240\" y=\"56\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"270\" y=\"56\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"300\" y=\"56\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"240\" y=\"86\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"270\" y=\"86\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"300\" y=\"86\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1.8\"/><path d=\"M186 66 h22 M186 76 h22 M202 60 l12 11 l-12 11\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"55\" y=\"135\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"85\" y=\"135\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"100\" y=\"159\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">*</text><rect x=\"115\" y=\"135\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"145\" y=\"135\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"160\" y=\"159\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">*</text><rect x=\"55\" y=\"165\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"70\" y=\"189\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">*</text><rect x=\"85\" y=\"165\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"115\" y=\"165\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"130\" y=\"189\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">*</text><rect x=\"145\" y=\"165\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"55\" y=\"195\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"70\" y=\"219\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">*</text><rect x=\"85\" y=\"195\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"100\" y=\"219\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">*</text><rect x=\"115\" y=\"195\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"130\" y=\"219\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">*</text><rect x=\"145\" y=\"195\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"160\" y=\"219\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">*</text><rect x=\"55\" y=\"225\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"85\" y=\"225\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"100\" y=\"249\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">*</text><rect x=\"115\" y=\"225\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><text x=\"130\" y=\"249\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">*</text><rect x=\"145\" y=\"225\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"225\" y=\"135\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"255\" y=\"135\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"285\" y=\"135\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"315\" y=\"135\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"225\" y=\"165\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"255\" y=\"165\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"285\" y=\"165\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"315\" y=\"165\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"225\" y=\"195\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"255\" y=\"195\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"285\" y=\"195\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"315\" y=\"195\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"225\" y=\"225\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"255\" y=\"225\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"285\" y=\"225\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><rect x=\"315\" y=\"225\" width=\"30\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"1.8\"/><path d=\"M186 190 h22 M186 200 h22 M202 184 l12 11 l-12 11\" fill=\"none\" stroke=\"#33324A\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"115\" y=\"272\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">Slika 3</text><text x=\"285\" y=\"272\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">Slika 4</text></svg>",
      opcije: ["8", "9", "10", "11", "13"],
      odgovor: "10",
      objasnjenje: "Pravilo: gde je polje bilo obojeno, sada je prazno, i obrnuto. Na slici 3 ima 10 zvezdica, pa na slici 4 tih 10 polja ostaje prazno.",
      izvor: "Mislisa 2019, 1. razred, zad. 11, str. 107"
    },
    {
      id: 221,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Koliko ukupno trouglova ima na ovoj slici?",
      slika: "<svg viewBox=\"0 0 400 210\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><line x1=\"200\" y1=\"15\" x2=\"110\" y2=\"195\" stroke=\"#33324A\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"15\" x2=\"290\" y2=\"195\" stroke=\"#33324A\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><line x1=\"155\" y1=\"105\" x2=\"245\" y2=\"105\" stroke=\"#33324A\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"195\" x2=\"290\" y2=\"195\" stroke=\"#33324A\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"15\" x2=\"200\" y2=\"195\" stroke=\"#33324A\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><line x1=\"155\" y1=\"105\" x2=\"200\" y2=\"195\" stroke=\"#33324A\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><line x1=\"245\" y1=\"105\" x2=\"200\" y2=\"195\" stroke=\"#33324A\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"15\" r=\"4.5\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"155\" cy=\"105\" r=\"4.5\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"200\" cy=\"105\" r=\"4.5\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"245\" cy=\"105\" r=\"4.5\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"110\" cy=\"195\" r=\"4.5\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"200\" cy=\"195\" r=\"4.5\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/><circle cx=\"290\" cy=\"195\" r=\"4.5\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"0\"/></svg>",
      opcije: ["13", "12", "11", "10", "6"],
      odgovor: "13",
      objasnjenje: "Ima 6 malih trouglova, 4 trougla od po dva mala, 2 trougla od po tri mala i 1 veliki trougao: 6 + 4 + 2 + 1 = 13.",
      izvor: "Mislisa 2019, 1. razred, zad. 13, str. 108"
    },
    {
      id: 222,
      kategorija: "slikovne-zagonetke",
      tezina: 3,
      tekst: "Milena je krenula u školu. Ali, da bi stigla do škole ona treba da prelazi redom samo preko onih polja na kojima je rezultat računanja veći od 8. Preko koliko polja ona treba da pređe?",
      slika: "<svg viewBox=\"0 0 400 215\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\"><line x1=\"70\" y1=\"30\" x2=\"132\" y2=\"30\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"30\" x2=\"70\" y2=\"86\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"30\" x2=\"194\" y2=\"30\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"30\" x2=\"132\" y2=\"86\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"194\" y1=\"30\" x2=\"256\" y2=\"30\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"194\" y1=\"30\" x2=\"194\" y2=\"86\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"30\" x2=\"318\" y2=\"30\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"30\" x2=\"256\" y2=\"86\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"318\" y1=\"30\" x2=\"318\" y2=\"86\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"86\" x2=\"132\" y2=\"86\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"86\" x2=\"70\" y2=\"142\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"86\" x2=\"194\" y2=\"86\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"86\" x2=\"132\" y2=\"142\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"194\" y1=\"86\" x2=\"256\" y2=\"86\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"194\" y1=\"86\" x2=\"194\" y2=\"142\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"86\" x2=\"318\" y2=\"86\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"86\" x2=\"256\" y2=\"142\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"318\" y1=\"86\" x2=\"318\" y2=\"142\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"142\" x2=\"132\" y2=\"142\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"142\" x2=\"70\" y2=\"198\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"142\" x2=\"194\" y2=\"142\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"142\" x2=\"132\" y2=\"198\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"194\" y1=\"142\" x2=\"256\" y2=\"142\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"194\" y1=\"142\" x2=\"194\" y2=\"198\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"142\" x2=\"318\" y2=\"142\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"142\" x2=\"256\" y2=\"198\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"318\" y1=\"142\" x2=\"318\" y2=\"198\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"198\" x2=\"132\" y2=\"198\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"198\" x2=\"194\" y2=\"198\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"194\" y1=\"198\" x2=\"256\" y2=\"198\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"198\" x2=\"318\" y2=\"198\" stroke=\"#C9B79C\" stroke-width=\"8\" stroke-linecap=\"round\"/><rect x=\"42\" y=\"13\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"70\" y=\"36\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">6+3</text><rect x=\"104\" y=\"13\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"132\" y=\"36\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3+2</text><rect x=\"166\" y=\"13\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"194\" y=\"36\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">7−5</text><rect x=\"228\" y=\"13\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"256\" y=\"36\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">0+4</text><rect x=\"290\" y=\"13\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"318\" y=\"36\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">0+0</text><rect x=\"42\" y=\"69\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"70\" y=\"92\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">10−1</text><rect x=\"104\" y=\"69\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"132\" y=\"92\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">9−5</text><rect x=\"166\" y=\"69\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"194\" y=\"92\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3+2+4</text><rect x=\"228\" y=\"69\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"256\" y=\"92\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">8−2+3</text><rect x=\"290\" y=\"69\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"318\" y=\"92\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">5+5</text><rect x=\"42\" y=\"125\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"70\" y=\"148\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2+6+1</text><rect x=\"104\" y=\"125\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"132\" y=\"148\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">1+3</text><rect x=\"166\" y=\"125\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"194\" y=\"148\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">6+1+3</text><rect x=\"228\" y=\"125\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"256\" y=\"148\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">2+1</text><rect x=\"290\" y=\"125\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"318\" y=\"148\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4+5</text><rect x=\"42\" y=\"181\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"70\" y=\"204\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">1+8</text><rect x=\"104\" y=\"181\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"132\" y=\"204\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">4+2+4</text><rect x=\"166\" y=\"181\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"194\" y=\"204\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">9+0</text><rect x=\"228\" y=\"181\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"256\" y=\"204\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">3+4</text><rect x=\"290\" y=\"181\" width=\"56\" height=\"34\" rx=\"10\" fill=\"#fff\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"318\" y=\"204\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">8+1</text><line x1=\"18\" y1=\"30\" x2=\"36\" y2=\"30\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"42,30 32,25 32,35\" fill=\"#33324A\" stroke=\"#33324A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><text x=\"22\" y=\"62\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">Milena</text><line x1=\"346\" y1=\"198\" x2=\"356\" y2=\"198\" stroke=\"#33324A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"356\" y=\"176\" width=\"34\" height=\"40\" rx=\"0\" fill=\"#FFD6A5\" stroke=\"#33324A\" stroke-width=\"2\"/><text x=\"373\" y=\"170\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#33324A\">ŠKOLA</text></svg>",
      opcije: ["15", "14", "13", "12", "10"],
      odgovor: "12",
      objasnjenje: "Rezultat veći od 8 imaju polja: 6+3, 10−1, 3+2+4, 8−2+3, 5+5, 2+6+1, 6+1+3, 4+5, 1+8, 4+2+4, 9+0 i 8+1. To je 12 polja.",
      izvor: "Mislisa 2019, 1. razred, zad. 15, str. 108"
    }
  ]
};
