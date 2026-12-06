# Đina — učenje (1. razred)

Sve što je napravljeno za Đinu, na jednom mestu, odvojeno od advokatske aplikacije.
Uputstvo (podaci o Đini, gradivo, pravila): `PROMPT.md`. Kratka pravila za Claude: `CLAUDE.md` u korenu repozitorijuma.

## Šta postoji

### Aplikacije (rade na Windows 7, otvaraju se dvoklikom na `index.html`, bez interneta)

| Folder | Predmet | Šta je |
|---|---|---|
| `aplikacije/igraonica-matematika/` | matematika, Mislisa | Zekina matematička igraonica: 222 zadatka iz zbirke „Pripremni zadaci za Mislisu“ i testa „Mislisa 2019“, zvezdice, novčići, prodavnica privilegija, roditeljski panel sa PIN-om, sportska tema. Svih 6 fajlova mora biti u istom folderu. Detalji: `CLAUDE.md` u tom folderu. |
| `aplikacije/svet-oko-nas/` | svet oko nas | Interaktivna aplikacija sa pitanjima koja vode dete da samo dođe do odgovora. |

### Testovi za štampu (A4 PDF, ćirilica)

Testovi su podeljeni po predmetu: `matematika-i-mislisa/`, `srpski/`, `svet-oko-nas/`.
Test koji meša sva tri predmeta ide u `kombinovani/`.

| Fajl | Predmet | Napravljen |
|---|---|---|
| `testovi/matematika-i-mislisa/2026-11_Mala-matematicka-avantura_vezba-Test6.pdf` | matematika, brojevi do 10 | nov. 2026 |
| `testovi/matematika-i-mislisa/2026-11_Mislisa-izazov.pdf` | Mislisa, brojevi do 10 | nov. 2026 |

Ova dva testa su napravljena pre današnjih pravila (još imaju „Добро погледај“ i slične
napomene, i nisu povezana pričom). Za vežbu su upotrebljivi, ali novi testovi idu po pravilima.

## Raspored foldera

```
djina/
  README.md                 ← ovaj pregled i plan
  PROMPT.md                 ← uputstvo za Claude (dorađuje se)
  mini-zadaci/              ← praktične aktivnosti van papira i ekrana
  aplikacije/
    igraonica-matematika/   ← matematika + Mislisa (igrica)
    svet-oko-nas/           ← svet oko nas (igrica)
  testovi/
    matematika-i-mislisa/   ← matematika (do 10) i Mislisa zadaci
    srpski/                 ← srpski jezik
    svet-oko-nas/           ← svet oko nas
    kombinovani/            ← sva tri predmeta u jednom testu, kroz jednu priču
```

Imenovanje testova: `GGGG-MM_Naziv-testa.pdf` (npr. `2026-12_Zimska-prica.pdf`),
tako da se sortiraju po datumu.

## Plan dalje

1. **Kombinovani testovi** (glavni pravac): jedan test mesečno ili pred svaki školski test,
   jedna priča kroz ceo test, jedna do dve zamke, bez rešenja. Idu u `testovi/kombinovani/`.
2. **Srpski u aplikaciji**: dodati u igraonicu kategoriju za srpski (slova, Љ/Њ/Џ,
   „napiši šta je na slici“), ili posebnu malu aplikaciju po uzoru na svet oko nas.
3. **Jedan početni ekran**: `djina/index.html` sa tri velika dugmeta
   (Matematika · Svet oko nas · Srpski), da Đina sve otvara sa jednog mesta.
4. **Praktični mini-zadaci**: kratke aktivnosti po kući i napolju (merenje koracima,
   brojanje, mapa sobe), vezane za ono što se radi u školi. Idu u `mini-zadaci/`.
5. **Praćenje**: posle svakog urađenog testa zapisati u ovu datoteku šta joj je bilo teško,
   pa sledeći test cilja baš to.

### Dnevnik (šta je rađeno i šta je bilo teško)

| Datum | Test / aplikacija | Napomena |
|---|---|---|
| | | |
