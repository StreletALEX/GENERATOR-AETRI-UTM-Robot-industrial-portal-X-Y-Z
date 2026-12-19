# Îndrumar metodic pentru proiectul de an

## Proiectarea acționării electrice și a sistemului de comandă ale unui robot industrial cu trei axe

**UNIVERSITATEA TEHNICĂ A MOLDOVEI**
**FACULTATEA ENERGETICĂ ȘI INGINERIE ELECTRICĂ**
**DEPARTAMENTUL INGINERIE ELECTRICĂ**

Disciplina: **Acționarea electrică și automatizarea mecanismelor industriale tipice și a roboților**

*Robot industrial cu trei axe — de la sarcini la schema de comandă*

Chișinău
Editura „Tehnica-UTM"
2026

---

Aprobat la ședința Consiliului Facultății Energetică și Inginerie Electrică, proces-verbal nr. _____ din _____ _____ 2026

Îndrumarul metodic este destinat studenților programului de studii 0713.3 — Ingineria Sistemelor Electromecanice, anul IV, semestrul VII (învățământ cu frecvență la zi) și anul V, semestrul IX (învățământ cu frecvență redusă), la unitatea de curs „Acționarea electrică și automatizarea mecanismelor industriale tipice și a roboților" (cod S1 07A149, 6 credite ECTS, unitate de curs de specialitate, la alegere).

Lucrarea prezintă, pas cu pas, metodologia de elaborare a proiectului de an: analiza mașinii de lucru și a procesului tehnologic, calculul sarcinilor statice și dinamice și construirea diagramelor de sarcină, dimensionarea motoarelor și selectarea transmisiilor mecanice, alegerea sistemului de acționare, sinteza schemei de comandă și automatizare, protecțiile și siguranța funcțională. Fiecare pas este însoțit de explicații, valori tipice, greșeli frecvente și cerințe privind conținutul notei explicative.

Îndrumarul include un catalog didactic de componente (motoare, reductoare, transmisii, convertoare, traductoare), formularul de calcul cu relațiile de bază și fișa de autoevaluare a proiectului.

**Autor:** lect. univ., dr. Adrian TURCANU

**Redactor responsabil:** ___

**Recenzent:** ___

© UTM, 2026

---

## Cuprins

- Cuvânt înainte ..... 5
- 0. Organizarea proiectului ..... 5
  - 0.1. Tema și datele inițiale ..... 5
  - 0.2. Conținutul notei explicative ..... 6
  - 0.3. Calendarul ..... 7
  - 0.4. Cum se notează ..... 8
  - 0.5. Fluxul de proiectare ..... 8
- 1. Analiza robotului și a procesului tehnologic ..... 9
  - 1.1. Ce faceți în acest capitol și de ce ..... 9
  - 1.2. Pasul 1.1 — Structura robotului și lanțul cinematic al fiecărei axe ..... 9
  - 1.3. Pasul 1.2 — Ciclul de lucru, ciclograma și productivitatea ..... 10
  - 1.4. Pasul 1.3 — Cerințele față de acționarea electrică și sistemul de comandă ..... 11
  - 1.5. Pasul 1.4 — Legea de mișcare: profilul trapezoidal și cinematica axelor ..... 12
- 2. Sarcinile și diagramele de sarcină
  - 2.1. Ce faceți în acest capitol și de ce ..... 14
  - 2.2. Pasul 2.1 — Masele în mișcare pe fiecare axă ..... 14
  - 2.3. Pasul 2.2 — Forțele statice ..... 15
  - 2.4. Pasul 2.3 — Forța dinamică și forța totală în fiecare fază a mișcării ..... 16
  - 2.5. Pasul 2.4 — Cuplurile la ieșirea axei rotative ..... 17
  - 2.6. Pasul 2.5 — Alegerea și verificarea transmisiei ..... 17
  - 2.7. Pasul 2.6 — Reducerea la arborele motorului ..... 21
  - 2.8. Pasul 2.7 — Diagrama de sarcină, cuplul echivalent și cuplul de vârf ..... 22
- 3. Dimensionarea motoarelor
  - 3.1. Ce faceți în acest capitol și de ce ..... 24
  - 3.2. Pasul 3.1 — Preselecția servomotorului ..... 24
  - 3.3. Pasul 3.2 — Cele cinci verificări ale servomotorului ..... 25
  - 3.4. Pasul 3.3 — Motorul pas cu pas (variantele cu MPP) ..... 27
  - 3.5. Pasul 3.4 — Verificarea reductorului și bilanțul de putere ..... 28
- 4. Selectarea sistemului de acționare ..... 28
  - 4.1. Ce faceți în acest capitol și de ce ..... 28
  - 4.2. Pasul 4.1 — Servo sau pas cu pas: argumentarea ..... 29
  - 4.3. Pasul 4.2 — Servoconvertorul ..... 29
  - 4.4. Pasul 4.3 — Rezistorul de frânare ..... 30
  - 4.5. Pasul 4.4 — Traductoarele de poziție ..... 30
  - 4.6. Pasul 4.5 — Alimentarea, cablurile, lista de aparate ..... 31
- 5. Schema de comandă și automatizare
  - 5.1. Ce faceți în acest capitol și de ce ..... 32
  - 5.2. Pasul 5.1 — Arhitectura sistemului de comandă ..... 32
  - 5.3. Pasul 5.2 — Structura de reglare a unei axe ..... 32
  - 5.4. Pasul 5.3 — Secvența ciclului și lista de intrări/ieșiri ..... 33
  - 5.5. Pasul 5.4 — Referențierea, limitele software și parametrii ciclului ..... 34
- 6. Protecții și siguranță ..... 34
  - 6.1. Ce faceți în acest capitol și de ce ..... 34
  - 6.2. Pasul 6.1 — Protecțiile electrice și ale echipamentului ..... 34
  - 6.3. Pasul 6.2 — Funcțiile de siguranță ..... 35
  - 6.4. Pasul 6.3 — Ce intră în schemă și în lista de aparate ..... 36
- Concluziile proiectului ..... 37
- Bibliografie recomandată ..... 37
- A1. Servomotoare sincrone cu magneți permanenți (MSMP), seria SM ..... 38
- A2. Motoare pas cu pas hibride, 2 faze, 1,8° (200 pași/rot), seria MPP ..... 39
- A3. Reductoare planetare cu joc redus, seria RP ..... 39
- A4. Reductoare armonice, seria RA ..... 40
- A5. Șuruburi cu bile laminate, clasa C7, piuliță cu flanșă ..... 40
- A6. Curele dințate AT10 (poliuretan cu cordaj de oțel) și roți ..... 41
- A7. Cremalieră–pinion (modul m, oțel călit, clasa 6) ..... 41
- A8. Servoconvertoare, seria SC ..... 41
- A9. Drivere pentru motoare pas cu pas, seria DM ..... 42
- A10. Traductoare de poziție ..... 42
- A11. Coeficienți de frecare și randamente orientative ..... 42
- Anexa B. Formularul proiectului ..... 43
- Anexa C. Fișa de autoevaluare (înainte de predare) ..... 45

---

## Cuvânt înainte

Proiectul de an de la AETRI este primul loc din facultate în care veți face ceea ce face un inginer de acționări în fiecare zi: veți pleca de la un caiet de sarcini scris de altcineva (un tehnolog, un client), veți transforma cerințele lui în cifre (viteze, accelerații, forțe, cupluri, momente de inerție), veți alege din cataloage componente reale care se potrivesc între ele și veți argumenta fiecare alegere cu un calcul și cu o verificare. La sfârșit veți avea o soluție completă de acționare pentru un robot industrial cu trei axe: transmisii, motoare, servoconvertoare, traductoare, structura de comandă, protecțiile și funcțiile de siguranță. Nu veți scrie programul de rulare al robotului; veți proiecta însă tot ce trebuie să existe înainte ca cineva să scrie acel program.

De ce un robot și nu un pod rulant sau un lift, cum au fost temele de proiect ale generațiilor anterioare? Pentru că robotul cu trei axe este un pod rulant modern în miniatură: are o axă verticală care ridică o greutate, o axă orizontală care o transportă și o a treia (de rotație sau tot orizontală) care o duce la destinație. Numai că la el toate problemele pe care le-ați studiat la curs apar concentrat și la vedere: diagrama de sarcină (T1), reducerea maselor la arborele motorului și dimensionarea la încălzire (T2), alegerea motorului și a convertorului (T3), pornirea și frânarea cu profil impus (T4), rigiditatea transmisiilor (T5), dinamica axelor și controlul în cascadă (T7). În plus, robotul vă obligă să gândiți trei acționări care lucrează împreună într-un ciclu, nu una singură.

Îndrumarul de față este scris ca un ghid pas cu pas. Fiecare pas spune ce calculați, cum, de ce, ce valori sunt normale și unde greșesc de obicei studenții. Citiți-l o dată în întregime înainte de a începe, apoi reveniți la fiecare pas în timp ce lucrați. Două exemple rezolvate complet, în documente separate, vă arată cum arată o notă explicativă bună: varianta-model V0 (robot cilindric, cu servomotoare, reductor armonic la bază și axă verticală fără contragreutate) și varianta-model VOP (robot portal, cu curea dințată pe axa lungă și contragreutate parțială). Nu le copiați: datele voastre sunt altele și, mai important, evaluatorii vă vor întreba de ce ați luat fiecare decizie.

> **De reținut:** Proiectul nu este notat după cât de mare este motorul ales, ci după cât de bine este argumentat. Un motor de două ori mai mare decât trebuie, ales „ca să fie sigur", este o greșeală de proiectare la fel de gravă ca un motor prea mic: costă mai mult, are inerție mai mare (deci robotul devine mai lent, nu mai rapid) și consumă mai mult.

---

## 0. Organizarea proiectului

### 0.1. Tema și datele inițiale

Fiecare student primește un **caiet de sarcini individual** (document separat, „Caiete de sarcini — variantele 1...20"). Caietul are o parte comună (descrierea robotului, a ciclului de lucru și a cerințelor generale) și o fișă individuală cu mărimile de intrare: masa piesei, masa prehensorului, cursele și timpii de mișcare ai fiecărei axe, masele proprii ale axelor, tipul transmisiei prescris, precizia cerută, accelerația admisă, alimentarea, tipul de acționare (servo, motor pas cu pas sau la alegere). Citiți fișa de două ori: fiecare cifră din ea va reapărea într-un calcul. Două familii de roboți sunt în circulație: **robotul cilindric** (axele R-Z-θ, variantele 1-10) și **robotul portal** (axele X-Y-Z, variantele 11-20). Metoda de calcul este aceeași; diferă doar tipurile de axe pe care le aveți de dimensionat (fig. 0.1 și 0.2).

**Figura 0.1.** Robotul cilindric cu trei axe: rotația bazei θ, translația verticală Z și translația radială R. Punctul A este locul de preluare (la raza maximă), punctul B locul de depunere (la raza minimă).

**Figura 0.2.** Robotul portal (cartezian) cu trei axe liniare X-Y-Z. Axa X poartă grinda Y, axa Y poartă axa Z, axa Z poartă prehensorul și piesa. Ciclul: coborâre Z → prindere → ridicare → deplasare X+Y → coborâre → eliberare → ridicare → întoarcere.

### 0.2. Conținutul notei explicative

Nota explicativă urmează cele șase capitole cerute de fișa disciplinei. Tabelul 0.1 arată ce trebuie să conțină fiecare și cât de mult cântărește la notare.

**Tabelul 0.1.** Conținutul notei explicative și ponderea capitolelor la notare.

| Capitol | Conținut | Pondere |
|---|---|---|
| Foaie de titlu, sarcina (caietul de sarcini semnat), cuprins, introducere | — | — |
| 1. Analiza robotului și a procesului tehnologic | structura cinematică, spațiul de lucru, ciclul de lucru și ciclograma, productivitatea, cerințele față de acționare, legea de mișcare pe fiecare axă (v, a, ε, timpi) | 10 % |
| 2. Sarcinile și diagramele de sarcină | masele în mișcare, forțele statice și dinamice pe fiecare axă, alegerea și verificarea transmisiilor, reducerea la arborele motorului, diagramele de sarcină M(t), cuplul echivalent și cuplul de vârf | 25 % |
| 3. Dimensionarea motoarelor | preselecția, verificările (încălzire, suprasarcină, turație, raportul inerțiilor, frână), alegerea finală a motorului fiecărei axe, bilanțul de putere | 20 % |
| 4. Selectarea sistemului de acționare | argumentarea servo/MPP, servoconvertoare, rezistor de frânare, traductoare, alimentare, lista de aparate | 15 % |
| 5. Schema de comandă și automatizare | arhitectura sistemului, structura de reglare în cascadă, secvența ciclului (diagrama stărilor), lista I/O, interblocări, referențiere | 15 % |
| 6. Protecții și siguranță | protecțiile electrice, funcțiile de siguranță (oprire de urgență, STO, limitatoare, frână), categoriile de oprire, standarde aplicabile | 10 % |
| Concluzii, bibliografie, anexe (extrase de catalog) | — | 5 % |

Volumul recomandat este de 35–50 de pagini A4 (fără anexe), redactate pe formularul UTM cu indicator (foaia „coală" cu chenar și tabel de identificare, ca în modelele de la seminar). Formulele se numerotează pe capitole, (2.7) fiind a șaptea formulă din capitolul 2; figurile și tabelele la fel. Fiecare mărime se scrie cu simbolul, valoarea și unitatea SI (cu spațiu între număr și unitate: 12,5 N·m, 3000 rot/min, 0,75 m/s), cu virgulă ca separator zecimal. Notațiile sunt cele din suportul de curs, anexa A5: viteza unghiulară mecanică Ω [rad/s], turația n [rot/min], accelerația unghiulară ε [rad/s²], cuplul static redus M_s, momentul de inerție total redus J_Σ, raza de raportare r_red.

### 0.3. Calendarul

Proiectul se lucrează în paralel cu cursul, pe măsură ce apar temele de care aveți nevoie. Un ritm care funcționează este cel din tabelul 0.2:

**Tabelul 0.2.** Calendarul orientativ al proiectului.

| Săptămâna | Etapa | Ce predați / discutați la consultație |
|---|---|---|
| 1–2 | primirea caietului de sarcini, analiza robotului, ciclograma, cinematica axelor | cap. 1 (schiță) |
| 3–5 | mase, forțe, alegerea transmisiilor, reducerea la arborele motorului, diagramele de sarcină | cap. 2 |
| 6–8 | dimensionarea și verificarea motoarelor pentru cele trei axe | cap. 3 |
| 9–10 | servoconvertoare, traductoare, rezistor de frânare, lista de aparate | cap. 4 |
| 11–12 | arhitectura de comandă, secvența ciclului, I/O | cap. 5 |
| 13 | protecții, siguranță, concluzii, redactare finală | cap. 6 + nota completă |
| 14–15 | susținerea publică în fața evaluatorilor | — |

Consultațiile sunt săptămânale. Veniți cu calculele făcute și cu întrebări concrete; consultația nu este locul în care se începe capitolul, ci locul în care se verifică.

### 0.4. Cum se notează

Evaluatorii urmăresc cinci lucruri, în această ordine: (1) corectitudinea fizică a calculului: unitățile, semnele, ordinele de mărime; (2) argumentarea alegerilor: de ce acest pas de șurub, de ce acest raport de transmisie, de ce servo și nu pas cu pas; (3) verificările: toate cele cinci verificări ale motorului, verificările transmisiei, ale rezistorului de frânare, ale rezoluției; (4) coerența: aceeași cifră trebuie să apară identic în toate capitolele, iar lista de aparate trebuie să conțină exact ce ați calculat; (5) prezentarea: claritatea textului, figurile, răspunsurile la întrebări. Un proiect în care calculul este corect, dar autorul nu poate explica de ce a apărut randamentul la numitor, nu trece de nota 6.

**Greșeli care duc la refacerea proiectului:** cuplul de vârf calculat fără momentul de inerție al rotorului; diagrama de sarcină a axei verticale fără fazele de menținere; cuplul echivalent calculat ca medie aritmetică, nu pătratică; motorul ales fără verificarea raportului inerțiilor; frâna axei verticale uitată; rezistorul de frânare uitat; lista de aparate care nu corespunde calculului.

### 0.5. Fluxul de proiectare

Figura 0.3 arată drumul pe care îl veți parcurge. Pentru fiecare dintre cele trei axe se repetă pașii 2–7; pașii 1, 8 și 9 se fac o singură dată pentru întregul robot. Două bucle de revenire sunt normale și trebuie să apară explicit în nota explicativă: dacă o verificare a motorului nu trece, schimbați transmisia (pasul șurubului, raportul reductorului) sau motorul; dacă accelerația rezultată depășește accelerația admisă sau dacă niciun motor nu este acceptabil, renegociați timpul mișcării — exact cum ați face cu un client real.

**Figura 0.3.** Fluxul de proiectare al acționării unei axe de robot. Buclele roșii sunt revenirile normale ale oricărui proiect: 1. Analiza robotului, ciclograma (cap. 1) → 2. Cinematica axelor: v, a, ε (profil 1/3) (cap. 1) → 3. Mase, forțe, cupluri la organul de lucru (cap. 2) → 4. Transmisia și reducerea la arborele motorului (cap. 2) → 5. Diagrama de sarcină, M_ech, M_max (cap. 2) → 6. Alegerea motorului + verificări (cap. 3) → 7. Convertor, traductor, frână, rezistor de frânare (cap. 4) → 8. Comanda: structura, secvența ciclului (cap. 5) → 9. Protecții și siguranță (cap. 6). Pentru fiecare dintre cele 3 axe se parcurg pașii 2–7; pașii 1, 8 și 9 sunt comuni robotului.

---

## 1. Analiza robotului și a procesului tehnologic

### 1.1. Ce faceți în acest capitol și de ce

Capitolul 1 pare „descriptiv" și mulți studenți îl tratează ca pe o introducere copiată din curs. Este o greșeală: aici se decid cifrele care conduc tot restul proiectului. Viteza maximă și accelerația fiecărei axe rezultă din cursă și din timpul de mișcare; forța dinamică este masa înmulțită cu accelerația; cuplul de vârf al motorului este, în cea mai mare parte, cuplu dinamic. Cu alte cuvinte, dacă în capitolul 1 alegeți un profil de mișcare prost, în capitolul 3 veți avea un motor de două ori mai mare decât trebuie și nu veți înțelege de ce.

Ce trebuie să iasă din capitolul 1: (a) descrierea structurii robotului și a lanțului cinematic al fiecărei axe (ce mișcă ce); (b) ciclul de lucru, ciclograma și productivitatea; (c) lista cerințelor față de acționarea electrică și sistemul de comandă; (d) pentru fiecare axă — cursa, timpul, viteza maximă, accelerația (liniară și unghiulară), verificarea accelerației admise.

### 1.2. Pasul 1.1 — Structura robotului și lanțul cinematic al fiecărei axe

**Ce faceți.** Descrieți robotul din caietul de sarcini: tipul (cilindric R-Z-θ sau portal X-Y-Z), spațiul de lucru (un sector de cilindru gol, respectiv un paralelipiped), gradele de libertate, organul de lucru (prehensorul cu piesa). Pentru fiecare axă scrieți lanțul cinematic de la motor la organul de lucru: motor → cuplă → șurub cu bile → piuliță → sanie, sau motor → reductor → roată dințată → curea → cărucior, sau motor → reductor armonic → coloană. Desenați o schemă cinematică simplă (ca în fig. 0.1 sau 0.2) și numiți pe ea mărimile: mase, curse, raze.

**De ce contează.** Lanțul cinematic vă spune două lucruri esențiale pentru capitolele următoare: ce mase se mișcă odată cu fiecare axă și care este raza de raportare prin care forța de la organul de lucru devine cuplu la motor. Axele unui robot sunt „stivuite": axa R a robotului cilindric mișcă doar brațul, prehensorul și piesa; axa Z ridică și brațul întreg cu motorul lui; axa θ rotește tot ce se află deasupra ei. La portal, axa X poartă grinda Y, căruciorul Y și axa Z. Cine uită stivuirea subdimensionează axele de jos.

**Explicație.** Prehensorul (gripperul) este dispozitivul care apucă piesa: pneumatic, cu vacuum sau electric. Masa lui, m_g, este permanent pe axă; masa piesei, m_p, este pe axă doar în jumătate din ciclu (de la prindere la eliberare). De aceea toate calculele se fac de două ori: cu piesă și fără piesă (în gol). Cifra care rezultă diferă uneori surprinzător de mult — la axa verticală, forța pe care motorul o ține la oprire este cu 20 % mai mare când piesa este în prehensor.

**Ce scrieți în notă.** Un paragraf despre destinația robotului (de exemplu: alimentarea unei prese cu semifabricate din paletă), schema cinematică, tabelul axelor (tabelul 1.1).

**Tabelul 1.1.** Exemplu de tabel al axelor pentru robotul cilindric (la portal: X poartă Y, Z, prehensor, piesă; Y poartă Z, prehensor, piesă; Z poartă prehensor, piesă).

| Axa | Mișcarea | Cursa | Transmisia prescrisă | Ce poartă (masele în mișcare) |
|---|---|---|---|---|
| θ | rotația bazei | Δθ | reductor (planetar / armonic) | coloana, sania Z, brațul R, prehensorul, piesa |
| Z | translație verticală | h_Z | șurub cu bile (± contragreutate) | sania Z, brațul R, prehensorul, piesa |
| R | translație radială | S_R | șurub cu bile sau curea dințată | brațul, prehensorul, piesa |

### 1.3. Pasul 1.2 — Ciclul de lucru, ciclograma și productivitatea

**Ce faceți.** Descrieți ciclul „ridică și așază" (pick-and-place) din partea comună a caietului de sarcini și desenați ciclograma — diagrama în care, pe orizontală, este timpul și, pe verticală, fiecare axă și prehensorul, cu intervalele în care este activ (fig. 1.1). Calculați timpul ciclului T_c și productivitatea N = 3600/T_c [cicluri/h].

**Figura 1.1.** Ciclograma ciclului „ridică și așază" pentru robotul cilindric (valorile din varianta-model V0). Axele θ și R se mișcă simultan; timpul deplasării este cel mai lung dintre cei doi timpi.

Ciclul definit în caietul de sarcini are opt mișcări. Robotul stă deasupra punctului A cu prehensorul gol: (1) coboară axa Z cu h_Z până la piesă; (2) prinde piesa (pauza t_p); (3) ridică axa Z; (4) axele θ și R (sau X și Y la portal) se deplasează simultan spre B, cu piesa; (5) coboară Z; (6) eliberează piesa (t_p); (7) ridică Z; (8) θ și R se întorc, fără piesă, deasupra lui A. Timpul ciclului este:

$$T_c = 4\,t_Z + 2\,\max(t_\theta,\, t_R) + 2\,t_p \qquad (1.1)$$

la robotul cilindric și $T_c = 4\,t_Z + 2\,\max(t_X,\, t_Y) + 2\,t_p$ la portal. Pentru varianta-model: T_c = 4 · 0,8 + 2 · 1,5 + 2 · 0,5 = 7,2 s, adică 500 de cicluri pe oră.

**De ce contează ciclograma.** Din ea citiți direct două lucruri de care veți avea nevoie în capitolul 2: cât timp fiecare axă se mișcă și cât timp stă (pentru cuplul echivalent) și când poartă piesa și când nu. Pentru axa verticală ciclograma arată în plus ceva ce studenții uită mereu: în timpul deplasării θ–R și al pauzelor, axa Z stă, dar motorul ei lucrează — ține greutatea. Aceste intervale intră în diagrama de sarcină ca faze de menținere.

**Valori tipice.** Roboții de manipulare de clasa 5–30 kg fac 250–700 de cicluri pe oră la curse de 0,3–1 m; pauzele de prindere/eliberare cu prehensor pneumatic sunt de 0,3–0,8 s. Dacă obțineți 2000 de cicluri pe oră, recitiți datele.

**Greșeli frecvente.** Timpii θ și R adunați, deși cele două mișcări se suprapun; cele două pauze uitate; ciclograma desenată „din ochi", fără scară de timp (evaluatorii o observă din prima).

### 1.4. Pasul 1.3 — Cerințele față de acționarea electrică și sistemul de comandă

**Ce faceți.** Din caietul de sarcini și din analiza procesului formulați lista cerințelor, împărțită pe categorii. Este „traducerea" limbajului tehnologului în limbajul inginerului de acționări; o veți folosi din nou în capitolul 4, ca listă de criterii la alegerea sistemului de acționare.

*Cerințe de mișcare:* cursele și timpii pe fiecare axă (deci vitezele și accelerațiile); accelerația maximă admisă la prehensor a_adm (de ce există o limită: la accelerații mari piesa alunecă în bacuri sau ventuza o scapă; în teme, 1,5–6 m/s²); profilul de mișcare (trapezoidal, cu accelerare și frânare de câte o treime din timpul mișcării).

*Cerințe de precizie:* repetabilitatea de poziționare la prehensor ±Δs (0,05–0,5 mm în teme); rezoluția sistemului de măsurare (de regulă de 5–10 ori mai fină decât Δs); jocul transmisiilor și felul în care este tratat (compensare, apropiere unidirecțională).

*Cerințe de regim:* serviciul este intermitent, cu cicluri de câteva secunde, deci motoarele se dimensionează la cuplul echivalent (RMS) pe ciclu, nu la puterea medie; durata de viață cerută transmisiilor (L_h, în ore); numărul de schimburi; temperatura mediului (la 40 °C și peste, cuplul nominal al motorului se ia cu 10 % mai mic, cum cere caietul).

*Cerințe de alimentare și mediu:* rețeaua (3×400 V sau 1×230 V), gradul de protecție (IP54 minim în hală), compatibilitatea electromagnetică.

*Cerințe de comandă:* cele trei axe trebuie coordonate (mișcarea θ–R simultană, cu sosire în același timp); referențierea la pornire; comunicația cu automatul celulei; interfața om-mașină.

*Cerințe de siguranță:* oprirea de urgență, blocarea sigură a cuplului (STO), menținerea axei verticale la cădere de tensiune, protecția operatorului (gard, scanner), limitarea cursei.

**Ce scrieți în notă.** Lista de mai sus, cu valorile din caietul vostru; o frază la fiecare cerință despre ce consecință are ea în proiect („accelerația admisă de 4 m/s² limitează timpul minim al rotației la 1,49 s, vezi pasul 1.4").

### 1.5. Pasul 1.4 — Legea de mișcare: profilul trapezoidal și cinematica axelor

**Ce faceți.** Pentru fiecare axă, din cursa S și timpul t ale mișcării, calculați viteza maximă v_max, accelerația a și timpii de accelerare, mers uniform și frânare. Verificați că a ≤ a_adm. Pentru axa rotativă lucrați cu unghiul Δθ [rad], viteza unghiulară Ω_max și accelerația unghiulară ε, apoi verificați la prehensor accelerația tangențială, a_t = εR_max, și pe cea centripetă, a_c = Ω²_max R_max.

**Profilul.** Caietul de sarcini impune profilul trapezoidal simetric cu t_a = t_c = t_d = t/3 — o treime din timp se accelerează, o treime se merge cu viteză constantă, o treime se frânează (fig. 1.2). Este profilul pe care îl generează implicit orice controler de mișcare și este un compromis bun: profilul triunghiular (fără porțiune constantă) dă accelerația cea mai mică pentru un timp dat, dar viteza cea mai mare; profilul cu porțiune constantă lungă dă viteză mică, dar accelerație mare. La t_a = t/3 aveți:

$$v_{max}=\frac{S}{t-t_a}=\frac{3S}{2t},\qquad a=\frac{v_{max}}{t_a}=\frac{9S}{2t^2} \qquad (1.2)$$

$$t_a=t_c=t_d=t/3$$

**Figura 1.2.** Profilul trapezoidal simetric cu treimi egale: drumul, viteza și accelerația (exemplul axei R din varianta-model: S = 0,5 m, t = 1 s).

**De unde vin formulele.** Aria de sub diagrama vitezei este drumul: un trapez cu baza mare t, baza mică t – 2t_a și înălțimea v_max are aria v_max (t – t_a); egalând cu S obțineți prima relație. Accelerația este panta porțiunii de accelerare. Rețineți-le sub forma „viteza maximă este de 1,5 ori viteza medie" — vă va ajuta să verificați dintr-o privire orice rezultat.

**Verificarea accelerației.** Dacă a > a_adm, mișcarea nu poate fi făcută în timpul cerut cu acest profil. Timpul minim la accelerația admisă este:

$$t_{min}=\sqrt{\frac{9S}{2\,a_{adm}}} \qquad (1.3)$$

și îl rotunjiți în sus la 0,05 s; noul timp intră în ciclogramă și în T_c. Scrieți explicit în notă că ați corectat timpul și de ce — este o decizie de proiectare, nu o greșeală.

**Axa rotativă.** Aceleași formule cu Δθ în loc de S: Ω_max = 3Δθ/(2t_θ), ε = 9Δθ/(2t_θ²). Nu uitați conversia gradelor în radiani: 120° = 2,094 rad. Pentru piesa din prehensor contează două accelerații, amândouă la raza maximă (brațul extins este cazul cel mai defavorabil): cea tangențială, în porțiunile de accelerare și frânare, a_t = εR_max, și cea centripetă, la viteza maximă, a_c = Ω²_max R_max — piesa „vrea" să continue drept, iar prehensorul trebuie să o tragă spre axă. Amândouă trebuie să fie sub a_adm; timpul minim este cel mai mare dintre cei doi:

$$t_{min}=\max\left(\sqrt{\frac{9\Delta\theta\,R_{max}}{2\,a_{adm}}},\;\frac{3\Delta\theta}{2}\sqrt{\frac{R_{max}}{a_{adm}}}\right) \qquad (1.4)$$

Accelerația centripetă este adesea cea care limitează rotațiile mari la raze mari: în varianta-model, la 20 rot/min și 0,9 m, a_c = 3,95 m/s², la un fir de păr sub cei 4 m/s² admiși, în timp ce a_t este 3,77 m/s²; de aceea timpul minim al rotației, 1,49 s, îl dă al doilea termen din (1.4), nu primul (1,46 s). (La sfârșitul accelerării cele două se compun vectorial; controlerul real rotunjește profilul tocmai ca vârful rezultantei să nu depășească limita — în proiect verificăm componentele separat, așa cum cere caietul de sarcini.) Turația echivalentă a axei este n = 60Ω/(2π) [rot/min] — la 2,09 rad/s baza face 20 rot/min, o cifră pe care o veți compara cu turația nominală a motorului când alegeți raportul reductorului.

**Ce scrieți în notă.** Tabelul 1.2 pentru toate axele.

**Tabelul 1.2.** Cinematica axelor (varianta-model V0).

| Axa | S sau Δθ | t [s] | t_a [s] | v_max sau Ω_max | a sau ε | a_t / a_c [m/s²] | ≤ a_adm? |
|---|---|---|---|---|---|---|---|
| Z | 0,4 m | 0,8 | 0,267 | 0,75 m/s | 2,81 m/s² | 2,81 | da (4) |
| θ | 120° = 2,094 rad | 1,5 | 0,5 | 2,094 rad/s (20 rot/min) | 4,19 rad/s² | 3,77 / 3,95 | da (4) |
| R | 0,5 m | 1,0 | 0,333 | 0,75 m/s | 2,25 m/s² | 2,25 | da (4) |

**Valori tipice.** Viteze liniare de 0,3–1,5 m/s, accelerații de 1–6 m/s², viteze unghiulare ale bazei de 1–3 rad/s (10–30 rot/min). Un profil cu a = 20 m/s² nu este „robot rapid", este o greșeală de unități.

**Greșeli frecvente.** Grade în loc de radiani; v_max = S/t (aceea este viteza medie); accelerația unghiulară verificată direct cu a_adm (unitățile nu se potrivesc — trebuie înmulțită cu raza); accelerația centripetă uitată.

**Conexiune cu cursul:** legile de mișcare, șocul (jerk) și profilele „S" sunt în T4; dacă vreți să impresionați evaluatorii, discutați în notă de ce controlerul real va rotunji colțurile profilului trapezoidal (limitarea șocului) și ce înseamnă asta: la același timp de mișcare, accelerația de vârf crește (cu câteva zeci de procente la un profil „S" uzual), în schimb dispar salturile de cuplu care excită elasticitatea transmisiei și fac axa să vibreze la oprire; în practică se acceptă un timp cu câteva procente mai lung.

---

## 2. Sarcinile și diagramele de sarcină

### 2.1. Ce faceți în acest capitol și de ce

Capitolul 2 este inima proiectului și cel mai lung. Aici transformați cinematica din capitolul 1 în forțe la organul de lucru, apoi în cupluri și momente de inerție la arborele motorului, apoi în diagrama de sarcină — cuplul cerut motorului în fiecare moment al ciclului. Din diagrama de sarcină ies cele două cifre care aleg motorul: cuplul echivalent (pentru încălzire) și cuplul de vârf (pentru suprasarcină). Tot aici alegeți transmisiile, pentru că raza de raportare (cea prin care forța devine cuplu) depinde de pasul șurubului, de diametrul roții de curea sau de raportul reductorului.

Ordinea logică este: mase → forțe → transmisie → reducere la motor → diagramă. Veți observa însă că, pentru a reduce la motor, aveți nevoie de momentul de inerție al rotorului, pe care nu-l știți încă, pentru că motorul se alege abia în capitolul 3. Este bucla firească a oricărui proiect de acționare: faceți capitolul 2 cu un motor presupus (din experiență sau din puterea preliminară), alegeți motorul în capitolul 3, apoi reveniți și corectați cifrele cu inerția motorului ales. În nota explicativă prezentați varianta finală, dar spuneți că ați iterat.

### 2.2. Pasul 2.1 — Masele în mișcare pe fiecare axă

**Ce faceți.** Pentru fiecare axă stabiliți masa în translație pe care o accelerează motorul (la axa rotativă, momentul de inerție), separat cu piesă și fără piesă, după regula stivuirii din pasul 1.1.

Pentru robotul cilindric:

$$m_{\Sigma R}=m_R+m_g\,(+m_p),\qquad m_{\Sigma Z}=m_Z+m_R+m_g\,(+m_p)\,(+m_{cw}) \qquad (2.1)$$

unde m_R este masa brațului mobil al axei R, m_Z masa saniei verticale (cu corpul axei R și motorul ei), m_g masa prehensorului, m_p masa piesei și m_cw masa contragreutății, dacă există — toate cu simbolurile din fișa individuală; indicele Σ arată masa totală pusă în mișcare de axa respectivă. Pentru portal, analog: m_ΣZ = m_Z + m_g (+ m_p) (+ m_cw), m_ΣY = m_Y + m_ΣZ, m_ΣX = m_X + m_ΣY, unde m_X, m_Y sunt masele proprii ale cărucioarelor (grinda Y intră în m_X).

**Contragreutatea (fig. 2.1).** La axa verticală, caietul dă gradul de echilibrare α: contragreutatea are masa m_cw = α·m_mort, unde m_mort este toată masa mobilă a axei Z fără piesă (piesa variază, nu poate fi echilibrată). Contragreutatea scade forța statică pe care o ține motorul, dar se adaugă la masa accelerată: motorul accelerează, prin cablul ei, și contragreutatea. Este exact discuția de la troliile echilibrate din T2: echilibrarea ajută la sarcinile statice mari și ciclurile lente, dar la cicluri rapide poate mări cuplul de vârf. Și încă ceva ce se uită ușor: contragreutatea este purtată de axele de dedesubt. La portal, rola ei este pe căruciorul Y, deci m_cw intră și în masele axelor Y și X; la robotul cilindric ea atârnă în coloană, aproape de axa de rotație, și contribuția ei la J_out este neglijată (este cuprinsă în J_0).

**Figura 2.1.** Axa verticală cu contragreutate: forța pe care o vede transmisia, cuplul de menținere și frâna.

Forța pe care o vede transmisia:

$$F = (m_{mort} + m_p - m_{cw})\,g \pm F_f + (m_{mort} + m_p + m_{cw})\,a$$

- contragreutatea scade forța statică (greutatea), dar MĂREȘTE masa accelerată;
- α = 1: greutatea moartă este echilibrată, motorul „vede" static doar piesa;
- fără contragreutate (α = 0), la oprire motorul ține greutatea: M_hold = F_G·r_red/η — intră în M_ech;
- frână de menținere: M_fr ≥ 1,5·M_hold,max (la cădere de tensiune).

**Axa rotativă.** Aici „masa" este momentul de inerție față de axa de rotație, în cazul cel mai defavorabil — brațul extins la R_max, cu piesă:

$$J_{out}=J_0+m_R r_R^2+(m_g+m_p)R_{max}^2 \qquad (2.2)$$

J_0 (din caiet) este momentul de inerție al structurii rotitoare fără braț, prehensor și piesă (coloana, sania Z, corpul axei R); r_R este raza de girație a brațului față de axa de rotație, la brațul extins (din caiet); prehensorul și piesa se tratează ca mase punctuale la R_max. Fără piesă, ultimul termen conține doar m_g. Observați cât de mult cântărește piesa la raza mare: în varianta-model, 8 kg la 0,9 m dau 6,5 kg·m², mai mult decât toată coloana cu sania ei (1,5 kg·m²). Inerția crește cu pătratul razei — de aceea roboții reali își retrag brațul înainte să se rotească repede, iar noi calculăm la R_max tocmai ca să fim acoperiți.

**Ce scrieți în notă.** Un tabel cu masele (sau J_out) fiecărei axe, cu piesă și fără piesă, cu proveniența fiecărui termen.

### 2.3. Pasul 2.2 — Forțele statice

**Ce faceți.** Calculați, pentru fiecare axă liniară, forțele care se opun mișcării independent de accelerație: greutatea neechilibrată (doar la axa verticală), frecarea în ghidaje și rezistențele constante (etanșări, lanț portcablu), forțele tehnologice (în tema noastră nule — robotul doar manipulează).

**Axa orizontală (R, X, Y):** ghidajele liniare cu role sau bile au coeficient de frecare foarte mic, μ = 0,005–0,01, dar etanșările lor și lanțul portcablu adaugă o forță constantă F_0 de 10–100 N, care la sarcini mici domină:

$$F_f=\mu m g+F_0 \qquad (2.3)$$

**Axa verticală:** greutatea neechilibrată și rezistența ghidajelor și etanșărilor (dată direct în caiet ca F_0Z, pentru că sarcina normală pe ghidajele verticale nu este greutatea, ci reacțiunile din momentul de răsturnare):

$$F_G=(m_{mort}+m_p-m_{cw})g,\qquad F_f=F_{0Z} \qquad (2.4)$$

F_G se calculează și fără piesă (m_p = 0). Când α = 1, F_G în gol este zero și motorul ține static doar piesa.

**Semnele.** Greutatea acționează mereu în jos: se adună la forța motorului la urcare și se scade la coborâre. Frecarea se opune mereu mișcării: se adună în orice sens. Această convenție vă va scuti de confuzii în pasul 2.3, unde forțele se adună pe faze.

**Axa rotativă:** cuplul static este doar frecarea în lagărul principal și în etanșări, M_f0 (din caiet, 2–20 N·m); greutatea nu dă cuplu în jurul axei verticale.

**Valori tipice și verificare de plauzibilitate.** Frecarea la o axă orizontală cu ghidaje cu role și 20–50 kg în mișcare este de 20–60 N, de câteva ori mai mică decât forța dinamică (în varianta-model, 22 N față de 51 N la axa R). La axa verticală greutatea domină totul: 47,5 kg înseamnă 466 N, iar frecarea de 40 N este sub 10 %. Dacă la voi frecarea iese comparabilă cu greutatea, verificați μ (0,01, nu 0,1: ghidajele cu role nu sunt glisiere).

**Greșeli frecvente.** μ = 0,2–0,6 (frecarea de alunecare oțel-oțel, luată dintr-un tabel de la T5 sau din anexa A11) aplicat unor ghidaje cu bile; greutatea uitată la axa verticală sau, invers, „greutatea" adăugată la axa orizontală; forța de frecare la axa verticală calculată ca μmg.

### 2.4. Pasul 2.3 — Forța dinamică și forța totală în fiecare fază a mișcării

**Ce faceți.** Forța dinamică este masa în mișcare înmulțită cu accelerația din pasul 1.4, F_din = m·a, calculată cu piesă și fără piesă. Apoi scrieți forța pe care trebuie să o dezvolte motorul în sensul mișcării pentru fiecare dintre cele trei porțiuni (accelerare, mers uniform, frânare) ale fiecărei mișcări:

$$F=sF_G+F_f+\begin{cases}+F_{din} & accelerare\\ 0 & mers\ uniform\\ -F_{din} & frânare\end{cases} \qquad (2.5)$$

cu s = +1 la urcare, s = −1 la coborâre, s = 0 la axele orizontale. O forță negativă înseamnă că sarcina antrenează motorul: acesta frânează și lucrează în regim de generator, iar energia se întoarce în convertor (de ea se ocupă pasul 4.3, rezistorul de frânare).

Axa verticală are patru mișcări pe ciclu (coborâre gol, ridicare cu piesă, coborâre cu piesă, ridicare gol), axele orizontale două (deplasare cu piesă, întoarcere gol); fiecare mișcare are trei porțiuni, deci 12, respectiv 6 faze. Tabelul 2.1 arată fazele axei Z din varianta-model.

**Tabelul 2.1.** Forțele pe fazele ciclului la axa Z (V0: m = 47,5 kg cu piesă, 39,5 kg în gol; a = 2,81 m/s²).

| Mișcarea | Porțiunea | sF_G [N] | F_f [N] | ±F_din [N] | F [N] | Regimul |
|---|---|---|---|---|---|---|
| coborâre gol | accelerare | −387,5 | 40 | +111,1 | −236,4 | frânare |
| | mers uniform | −387,5 | 40 | 0 | −347,5 | frânare |
| | frânare | −387,5 | 40 | −111,1 | −458,6 | frânare |
| ridicare cu piesă | accelerare | +466,0 | 40 | +133,6 | +639,6 | motor (vârf) |
| | mers uniform | +466,0 | 40 | 0 | +506,0 | motor |
| | frânare | +466,0 | 40 | −133,6 | +372,4 | motor |
| coborâre cu piesă | accelerare | −466,0 | 40 | +133,6 | −292,4 | frânare |
| | mers uniform | −466,0 | 40 | 0 | −426,0 | frânare |
| | frânare | −466,0 | 40 | −133,6 | −559,6 | frânare |
| ridicare gol | accelerare | +387,5 | 40 | +111,1 | +538,6 | motor |
| | mers uniform | +387,5 | 40 | 0 | +427,5 | motor |
| | frânare | +387,5 | 40 | −111,1 | +316,4 | motor |

**Cum citiți tabelul.** La urcarea cu piesă, în accelerare, motorul învinge greutatea, frecarea și inerția — aici este vârful, 640 N. La coborârea cu piesă, în frânare, motorul trebuie să țină 560 N ca sarcina să nu accelereze în jos: forța este negativă (generator), dar ca valoare absolută este aproape la fel de mare ca vârful. Pentru încălzirea motorului contează valoarea absolută; pentru convertor contează semnul (energia recuperată). Observați și că la o axă orizontală forța la mers uniform este doar frecarea — motorul unui robot orizontal lucrează practic numai la accelerări și frânări.

**Greșeli frecvente.** Forța dinamică cu masa fără piesă la o mișcare cu piesă; semnul greutății inversat la coborâre; frânarea tratată ca „forță zero" (nu este — este forță de semn contrar).

### 2.5. Pasul 2.4 — Cuplurile la ieșirea axei rotative

**Ce faceți.** La axa θ nu aveți forțe, ci direct cupluri la ieșirea reductorului (la coloană): cuplul dinamic M_din = J_out·ε și frecarea M_f0. Pe cele trei porțiuni ale fiecărei rotații:

$$M_{out}=M_{f0}+\begin{cases}+J_{out}\varepsilon & accelerare\\ 0 & mers\ uniform\\ -J_{out}\varepsilon & frânare\end{cases} \qquad (2.6)$$

cu J_out cu piesă la rotirea spre B și fără piesă la întoarcere. În varianta-model: 15,08 kg·m² × 4,19 rad/s² = 63,1 N·m dinamic, plus 8 N·m frecare → 71,1 N·m la accelerare; la mers uniform doar 8 N·m. Cuplul static este aproape nimic; axa rotativă a unui robot este o axă pur dinamică, tot cuplul ei se duce în accelerarea maselor. Consecința o veți vedea în capitolul 3: motorul ei nu se alege după putere, ci după momentul de inerție.

### 2.6. Pasul 2.5 — Alegerea și verificarea transmisiei

Transmisia este cea care fixează raza de raportare r_red (distanța fictivă la care forța de la organul de lucru se aplică pe arborele motorului) și, prin ea, raportul dintre turația motorului și viteza organului de lucru. Alegerea ei este un compromis între trei lucruri: turația motorului trebuie să fie apropiată de cea nominală (ca să folosiți motorul), momentul de inerție reflectat al sarcinii trebuie să fie de același ordin cu al rotorului (ca să puteți regla) și transmisia trebuie să reziste (forță, viteză critică, durabilitate).

#### 2.6.1. Șurubul cu bile (axele Z, R, Y)

**Figura 2.2.** Lanțul cinematic al unei axe liniare cu șurub cu bile și reducerea forțelor și a maselor la arborele motorului.

Reducerea la arborele motorului: r_red = P/(2π); M_s = F·r_red/η; J_Σ = J_r + J_c + J_s + m·r_red²; ε_mot = a/r_red.

**Pasul.** Turația șurubului la viteza maximă este n_s = 60·v_max/P (cu P în m). Alegeți din catalog (anexa A, tabelul A5) cel mai mic pas pentru care n_s ≤ 0,95·n_N al familiei de motoare vizate (3000 rot/min la servomotoarele uzuale; 600 rot/min la motoarele pas cu pas, care pierd cuplul la turație). De ce cel mai mic pas care trece: pasul mic înseamnă cuplu mic la motor, rezoluție fină și inerție reflectată mică; pasul mare înseamnă turație mică și cuplu mare. În varianta-model, la 0,75 m/s pasul de 10 mm ar cere 4500 rot/min (prea mult), pasul de 16 mm dă 2812 rot/min (bine).

$$r_{red}=\frac{P}{2\pi} \qquad (2.7)$$

**Diametrul.** Pentru pasul ales, luați cel mai mic diametru d_0 din catalog care trece cele cinci verificări de mai jos. Lungimea șurubului este cursa plus piulița, cursele de siguranță de la capete (30–50 mm fiecare, cât se frânează axa cu decelerația de oprire rapidă a convertorului, vezi pasul 5.4) și lagărele: luați L = S + 0,15 m și distanța dintre lagăre L_c = S + 0,10 m.

1. **Valoarea d_0·n**: d_0·n_s ≤ 70 000 (mm·rot/min) pentru șuruburi laminate standard — limita de viteză a bilelor în piuliță.

2. **Turația critică** (turația la care șurubul, ca orice arbore lung și subțire, intră în rezonanță de încovoiere și „bate"): n_s ≤ 0,8·n_cr, cu

$$n_{cr}=f_n\frac{d_r}{L_c^2}\cdot10^7\ [rot/min],\quad d_r,\ L_c\ in\ mm \qquad (2.8)$$

unde d_r este diametrul la fundul filetului (din catalog) și f_n depinde de rezemare: 18,9 pentru lagăr fix la un capăt și liber-rezemat la celălalt (cazul obișnuit), 27,4 pentru fix–fix, 12,1 pentru rezemat–rezemat. Șuruburile lungi și subțiri intră în rezonanță la turații mici — de aceea la cursa de 2–3 m a axei X de portal se folosește curea sau cremalieră, nu șurub.

3. **Flambajul** (numai când șurubul este comprimat — sarcina împinge piulița spre lagărul fix): F_max ≤ 0,5·F_k, cu F_k = f_k·d_r⁴/L_c²·10⁴ [N], f_k = 20,4 (fix–rezemat), 40,6 (fix–fix). La axa verticală cu motorul sus șurubul lucrează întins și flambajul nu apare, dar verificarea se face oricum — nu știți cum va monta constructorul.

4. **Sarcina statică:** F_max ≤ C_0a/2 (coeficient de siguranță static 2).

5. **Durabilitatea:** durata de viață a rulmentului liniar care este piulița cu bile,

$$L_{10}=\left(\frac{C_a}{F_m}\right)^{3}\cdot10^{6}\ rotatii,\qquad L_{10h}=\frac{L_{10}}{60\,n_m}\geq L_h \qquad (2.9)$$

unde C_a este capacitatea dinamică din catalog, F_m sarcina medie cubică pe ciclu și n_m turația medie pe ciclu (inclusiv pauzele):

$$F_m=\left(\frac{\sum|F_i|^{3}n_i t_i}{\sum n_i t_i}\right)^{1/3},\qquad n_m=\frac{\sum n_i t_i}{T_c} \qquad (2.10)$$

cu F_i forța din tabelul fazelor și n_i turația medie a șurubului în faza i (jumătate din n_s pe porțiunile de accelerare și frânare). Explicație: oboseala rulmentului depinde de cubul sarcinii, deci fazele cu forță mare contează disproporționat; media cubică este echivalentul „cuplului echivalent" pentru rulmenți. L_h cerută este în caiet (15 000–25 000 h, adică 4–6 ani în două schimburi, la ≈ 4000 h/an).

**Momentul de inerție al șurubului** — un cilindru plin de oțel: J_s = J'·L, cu J' din catalog (pentru d_0 = 16 mm, J' ≈ 0,5·10⁻⁴ kg·m² pe metru; crește cu puterea a patra a diametrului, de aceea un șurub gros lung poate avea inerție mai mare decât sarcina). Adăugați cupla elastică (J_c ≈ 0,2·10⁻⁴ kg·m² la capete de arbore de până la 20 mm, ≈ 0,6·10⁻⁴ kg·m² la 25–32 mm) și, la axa verticală, discul frânei (din catalogul motorului).

Randamentul șurubului cu bile este 0,90–0,95; șurubul trapezoidal (cu piuliță de bronz), pe care unii îl propun „pentru că este autofrânant", are 0,3–0,45 și transformă în căldură mai mult de jumătate din puterea motorului — nu îl folosiți pentru axe de robot.

#### 2.6.2. Cureaua dințată (axele R, X, Y cu curse lungi)

**Figura 2.3.** Transmisia cu curea dințată: mărimile geometrice și modelul elastic al celor două ramuri.

Geometria: roata motoare z dinți, d_p = z·p/π; r_red = d_p/(2i); F_curea = F_s + m₂a ≤ F_adm; c = c_sp(1/L₁ + 1/L₂).

**Geometria.** Roata dințată AT10 (pas 10 mm) cu z dinți are diametrul primitiv d_p = z·p/π; z = 25 dă d_p = 79,6 mm. Turația roții la v_max este n_r = 60·v_max/(πd_p) — la 0,75 m/s, doar 180 rot/min. Motorul de 3000 rot/min are deci nevoie de un reductor planetar cu i = 10–16 între el și roată; alegeți din catalog (tabelul A3) raportul cel mai mare pentru care n_r·i ≤ 0,95·n_N, iar mărimea reductorului după cuplul la ieșire, M_out = F_max·d_p/(2η_c), cu η_c randamentul curelei (trebuie 1,2·M_out ≤ M_max al reductorului, cu aceeași rezervă de 20 % ca la motor, și, ca la §2.6.4, cuplul echivalent la ieșire ≤ M_N). Raza de raportare devine:

$$r_{red}=\frac{d_p}{2i} \qquad (2.11)$$

**Cureaua.** Forța din ramura întinsă este forța la organul de lucru (F_max din tabelul fazelor); alegeți lățimea pentru F_adm ≥ 1,3·F_max (tabelul A6). Randamentul 0,96.

**Inerțiile.** Două roți (cilindri plini de oțel cu lățimea curelei), J_roți = 2 · ½·m_r(d_p/2)², și masa curelei (două ramuri de lungimea cursei) redusă ca masă în translație, m_curea(d_p/2)²: toate se reduc la arborele motorului împărțind la i².

**Rigiditatea, sau de ce nu puteți folosi curea oriunde.** Cureaua este un arc; sania de masă m prinsă între două ramuri de rigiditate c₁ = c_sp/L₁, c₂ = c_sp/L₂ oscilează cu pulsația proprie ω_e = √((c₁+c₂)/m). Frecvența f_e = ω_e/2π este cea mai mică la mijlocul cursei, unde nicio ramură nu este scurtă (fig. 2.3, dreapta). Regula de proiectare: f_e trebuie să fie de cel puțin 3–5 ori mai mare decât banda buclei de poziție pe care o doriți (10–30 Hz la o servoaxă obișnuită), adică f_e ≥ 30–50 Hz în poziția cea mai defavorabilă; sub această valoare regulatorul de poziție nu poate fi acordat strâns și axa vibrează la oprire. Calculați f_e în două poziții, la capătul cursei (L₁ ≈ 0,15 m) și la mijloc (L₁ = L₂), și judecați după valoarea de la mijloc: peste 30 Hz, axă precisă fără discuție; între 15 și 30 Hz (la portalurile lungi este regula, nu excepția) acceptabil pentru o axă de transport, cu bucla de poziție acordată la f_e/3–f_e/5, compensare anticipativă și, dacă precizia o cere, riglă liniară pe cărucior; sub 15 Hz alegeți altă soluție: curea mai lată, principiul „omega" (motorul pe cărucior, cureaua fixată la capete, ramuri de lungime constantă) sau cremalieră. Exemplul VOP (axa X, 33 Hz la capăt, 17 Hz la mijloc) arată cum se argumentează cazul din mijloc. Este exact modelul cu două mase și legătură elastică din T2 și T5, aplicat unei curele.

**Rezemarea forțelor.** La curea, forța de întindere inițială (pretensionarea, de ~1,5 ori forța utilă) încarcă lagărele roților; menționați-o în notă, dar nu o calculați.

#### 2.6.3. Cremaliera cu pinion (axa X a portalurilor mari)

Pinionul cu modulul m și z dinți are d_p = m·z; forța tangențială admisă crește cu modulul (tabelul A7). Cinematic se tratează ca o curea cu d_p mic (40–100 mm), deci tot cu reductor planetar; r_red = d_p/(2i), randament 0,95. Avantajul față de curea: rigiditate practic infinită și cursă nelimitată; dezavantajul: jocul dintre dinți (se compensează cu pinion dublu pretensionat sau în software) și zgomotul.

#### 2.6.4. Reductorul axei rotative

**Figura 2.4.** Axa rotativă: momentele de inerție la ieșirea reductorului și reducerea lor la motor.

- momentul de inerție la ieșirea reductorului (cazul cel mai defavorabil: brațul extins, cu piesă): J_out = J_0 + m_R·r_R² + (m_g + m_p)·R_max²;
- cuplul la ieșire: M_out = J_out·ε + M_f0;
- la motor: M = M_out/(i·η_red) + (J_r + J_red)·ε·i; J'_out = J_out/i²;
- jocul reductorului la prehensor: Δs_joc = (joc[arcmin]/60)·(π/180)·R_max;
- accelerația tangențială la prehensor: a_t = ε·R_max ≤ a_adm.

**Raportul.** Baza se rotește cu 10–30 rot/min, motorul cu 2000–3000: i = 100–160. Două limite îl încadrează: de sus, turația motorului, i ≤ 0,95·n_N/n_θ; de jos, raportul inerțiilor (pasul 3.2) — inerția sarcinii reflectată la motor este J_out/i² și scade cu pătratul raportului, deci raportul mare este prietenul motorului mic. Figura 3.1 din capitolul 3 arată cele două limite pe același grafic. Alegeți raportul cel mai mare disponibil în catalog sub limita de turație.

**Tipul.** Trei familii intră în discuție: reductorul planetar (2 trepte pentru i ≥ 12, randament 0,94, joc 5–15 arcmin; varianta „joc redus" 3–5 arcmin), reductorul armonic (o treaptă, i = 50–160, joc practic nul, „mișcare pierdută" ≤ 1 arcmin, randament 0,65–0,85, compact) și reductorul cicloidal (RV; joc ≤ 1 arcmin, rigid, pentru roboți de 50–500 kg). Alegerea o face jocul: jocul unghiular al reductorului se vede la prehensor ca o eroare liniară

$$\Delta s_{joc}=\frac{joc[\mathrm{arcmin}]}{60}\cdot\frac{\pi}{180}\cdot R_{max} \qquad (2.12)$$

Un reductor planetar standard cu 7 arcmin, la R_max = 0,9 m, dă 1,8 mm — de 18 ori mai mult decât precizia cerută de 0,1 mm. Regula de decizie: dacă Δs_joc ≤ Δs, reductorul este bun ca atare; dacă Δs < Δs_joc ≤ 3Δs, este acceptabil cu compensarea jocului în controller (parametrul de backlash al servoconvertorului) și apropiere unidirecțională a punctelor (poziționarea se face mereu din același sens) — soluția standard în practică; dacă Δs_joc > 3Δs, schimbați clasa reductorului. În varianta-model drumul a fost: planetar standard (1,83 mm) → planetar joc redus (1,31 mm) → armonic (0,26 mm, acceptabil cu compensare). Scrieți acest drum în notă — este argumentarea pe care o așteaptă evaluatorii.

**Verificările reductorului:** cuplul de vârf la ieșire M_out,max ≤ M_max (cuplul de accelerare admis din catalog), cuplul echivalent la ieșire M_out,ech ≤ M_N, turația de intrare n_mot ≤ n_in,max. La armonic, M_N este dat la 2000 rot/min intrare — la turații mai mari se deratează; verificați în catalog.

**Ce scrieți în notă pentru fiecare axă:** transmisia aleasă cu toate datele de catalog, tabelul verificărilor (mărimea calculată, limita, verdict), r_red și lista inerțiilor.

### 2.7. Pasul 2.6 — Reducerea la arborele motorului

**Ce faceți.** Transformați forțele și masele de la organul de lucru în cupluri și momente de inerție la arborele motorului, cu raza de raportare a transmisiei alese. Este operația centrală din T2 (§2.2), aplicată de trei ori.

Cuplul corespunzător unei forțe F din tabelul fazelor:

$$M_F=\frac{F\,r_{red}}{\eta}\ (F>0,\ motorul\ antrenează),\qquad M_F=F\,r_{red}\,\eta\ (F<0,\ sarcina\ antrenează) \qquad (2.13)$$

Randamentul η este produsul randamentelor din lanț (șurub × reductor, sau curea × reductor). *De ce se schimbă locul randamentului:* pierderile din transmisie le plătește mereu cel care dă energia. Când motorul trage, el trebuie să dea forța utilă plus pierderile, deci împărțiți la η; când sarcina cade și motorul frânează, pierderile din transmisie frânează și ele, motorul are de ținut mai puțin, deci înmulțiți cu η. Cine împarte mereu la η supraestimează cuplul de frânare și energia recuperată.

Momentul de inerție total redus:

$$J_\Sigma=J_r+J_{fr}+J_{red}+\frac{J_{tr}+J_c}{i^2}+\frac{m\,r_{tr}^2}{i^2} \qquad (2.14)$$

unde J_r este inerția rotorului (din catalogul motorului — presupus deocamdată), J_fr a discului de frână (axa verticală), J_red a reductorului (raportată la intrare, din catalog), J_tr a șurubului sau a roților de curea, J_c a cuplei, iar m·r²_tr este masa în translație redusă la arborele transmisiei (r_tr = P/2π la șurub, d_p/2 la curea și cremalieră); la șurub i = 1. La axa rotativă termenul de sarcină este J_out/i². Partea exterioară motorului, J_ext = J_Σ − J_r − J_fr (tot ce nu se află pe rotorul motorului), se calculează cu piesă și fără piesă și este cifra din verificarea raportului inerțiilor.

Accelerația unghiulară a motorului: ε_mot = a/r_red (la axa rotativă ε_mot = ε·i). În varianta-model, axa Z: 2,81 m/s² / 2,55 mm = 1104 rad/s² — cifre de ordinul miilor de rad/s² sunt normale la servoaxe.

**Verificare de plauzibilitate.** Inerția masei în translație redusă prin șurub, m(P/2π)², este mică: 47,5 kg cu pas de 16 mm dau 3,1·10⁻⁴ kg·m² — cam cât rotorul unui motor de 1 kW. Dacă la voi iese 3 kg·m², ați uitat să ridicați la pătrat sau ați lăsat pasul în milimetri.

### 2.8. Pasul 2.7 — Diagrama de sarcină, cuplul echivalent și cuplul de vârf

**Ce faceți.** Pentru fiecare fază a ciclului calculați cuplul la arborele motorului:

$$M_i=M_{F,i}+\left(J_r+J_{fr}+J_{red}+J_{tr}+J_c/i^2\right)\varepsilon_{mot,i} \qquad (2.15)$$

Primul termen conține forța din tabelul fazelor (statică și dinamică a maselor în translație, pentru că F_din era deja în F); al doilea adaugă dinamica maselor rotative (rotor, frână, reductor, șurub), cu ε_mot pozitiv la accelerare, negativ la frânare, zero la mers uniform. La axa rotativă, M_F,i este M_out,i redus prin i și η conform (2.13) cu r_red = 1/i.

**Fazele de menținere.** La axa verticală fără contragreutate completă, în toate intervalele în care axa stă (pauzele de prindere/eliberare și deplasările θ–R) motorul ține greutatea neechilibrată:

$$M_{hold}=\frac{F_G\,r_{red}}{\eta} \qquad (2.16)$$

(Împărțirea la η este acoperitoare: la ținerea sarcinii frecarea transmisiei ajută de fapt motorul; pentru dimensionarea frânei puteți lua F_G·r_red·η, dar pentru încălzirea motorului păstrați forma de mai sus.) cu piesă în intervalul dintre ridicarea cu piesă și coborârea cu piesă (transportul și eliberarea), fără piesă în rest. Aceste faze nu au vârf, dar au durată: în varianta-model, 4 s din 7,2 s. Ele sunt de obicei cel mai mare termen din cuplul echivalent al axei Z — iată de ce contragreutatea sau un motor cu cuplu de repaus mare sunt discuții reale la axele verticale. (Frâna de menținere nu este o soluție pentru pauzele din ciclu: frânele electromagnetice sunt făcute pentru a ține la oprire și la cădere de tensiune, nu pentru mii de acționări pe oră.)

**Diagrama.** Desenați M(t) pe un ciclu complet pentru fiecare axă (fig. 2.5), cu semnul cuplului (pozitiv = motor, negativ = generator), și marcați pe ea M_ech și, după alegerea motorului, M_N.

**Figura 2.5.** Diagramele de sarcină ale celor trei axe din varianta-model, cu cuplul echivalent (portocaliu) și cuplul nominal al motorului ales (negru).

**Cuplul echivalent** — cuplul constant care ar încălzi motorul la fel ca ciclul real (T1, §1.4; T2, §2.5):

$$M_{ech}=\sqrt{\frac{\sum_i M_i^2 t_i}{T_c}} \qquad (2.17)$$

Suma se face pe toate fazele, inclusiv menținerile, cu M_i în valoare absolută (pătratul rezolvă semnul), iar numitorul este întregul ciclu, inclusiv pauzele. La servomotoarele fără ventilator (cazul nostru) răcirea la oprire este aceeași ca în mers, deci nu se aplică corecția de răcire înrăutățită din T2; numitorul rămâne T_c. Cuplul echivalent este cifra pentru verificarea la încălzire.

**Cuplul de vârf** M_max = max|M_i| este cel mai mare cuplu în valoare absolută; la axa verticală apare de obicei la accelerarea împotriva greutății (ridicarea cu piesă) sau la frânarea la coborâre, la celelalte axe la accelerarea cu piesă. Este cifra pentru verificarea la suprasarcină.

**Cum citiți figura 2.5.** La axa Z (sus) diagrama are patru „dinți" (mișcările) și platouri lungi (menținerile); cuplul echivalent (1,18 N·m) este apropiat de cuplul de menținere cu piesă (1,28 N·m), semn că menținerea domină. La axele θ și R (mijloc, jos) diagrama este aproape goală: vârfuri scurte la accelerări și frânări, nimic între ele; cuplul echivalent (0,30 și 0,09 N·m) este de 8–15 ori sub cuplul nominal al motoarelor alese. Motoarele acestor axe nu sunt alese pentru încălzire, ci pentru inerție și turație, cum veți vedea în capitolul 3.

**Puterea.** Nu dimensionați motorul după putere, dar calculați-o pentru a avea ordinea de mărime și pentru bilanțul energetic: puterea de vârf la organul de lucru P_v = F_max·v_max/η (516 W la Z, 59 W la R) și la motor P = M_max·Ω_mot. Studenții din anii trecuți alegeau motorul după „puterea preliminară" F·S/t; comparați și veți vedea că ea subestimează de 2–5 ori, pentru că ignoră accelerația.

**Greșeli frecvente.** M_ech calculat ca medie aritmetică; fazele de menținere omise; J_r uitat în termenul dinamic (în varianta-model rotorul este 35–75 % din inerțiile rotative care intră în (2.15)); cuplul de vârf luat din faza de mers uniform.

> **De reținut:** Pentru încălzire contează M_ech pe întregul ciclu, pentru suprasarcină M_max, pentru reglaj J_ext/J_r și pentru viteză n_mot. Aceste patru cifre aleg motorul, nu puterea.

**Conexiune cu cursul:** reducerea maselor și a forțelor (T2 §2.2), dimensionarea la încălzire cu cuplul echivalent (T1 §1.4, T2 §2.5), rigiditatea transmisiilor și pulsația proprie (T2 §2.3, T5), momentul de inerție al axelor de robot (T7 §7.2).

---

## 3. Dimensionarea motoarelor

### 3.1. Ce faceți în acest capitol și de ce

Aveți, pentru fiecare axă, diagrama de sarcină, cuplul echivalent, cuplul de vârf, turația necesară și momentul de inerție exterior redus. Acum alegeți din catalog motorul (cel mai mic care trece toate verificările) și închideți bucla: recalculați diagrama cu momentul de inerție al rotorului motorului ales și verificați din nou. Capitolul se face separat pentru servomotoare sincrone cu magneți permanenți (MSMP, cazul obișnuit) și pentru motoare pas cu pas (MPP, variantele cu sarcini mici), pentru că regulile lor de verificare diferă: servomotorul lucrează în buclă închisă și admite suprasarcini de 3×, motorul pas cu pas lucrează în buclă deschisă și nu admite nicio suprasarcină — dacă cuplul cerut depășește cuplul disponibil, pierde pași și nimeni nu află până când robotul ratează piesa.

### 3.2. Pasul 3.1 — Preselecția servomotorului

**Ce faceți.** Din catalogul didactic (anexa A, tabelul A1) sau dintr-un catalog real, alegeți primul motor care satisface simultan:

- cuplul nominal M_N ≥ M_ech (cu k_amb = 0,9 dacă mediul are 40 °C);
- cuplul maxim al motorului M_max,mot ≥ 1,2·M_max (M_max este cuplul de vârf cerut, din pasul 2.7);
- turația nominală n_N ≥ n_mot (turația necesară la v_max);
- raportul inerțiilor J_ext/J_r ≤ 10.

Ultimul criteriu este de obicei cel care decide la axele de robot. Calculați J_ext cu piesă (cazul defavorabil) și împărțiți la J_r din catalog pentru fiecare candidat, de la cel mai mic în sus; opriți-vă la primul care trece toate cele patru condiții. Un tabel cu 3–4 candidați și verdictul lor este argumentarea cea mai convingătoare pe care o puteți pune în notă.

**De ce contează raportul inerțiilor.** Regulatorul de viteză al servoacționării vede suma J_r + J_ext și trebuie să o controleze prin cuplul motorului. Când sarcina este mult mai grea decât rotorul, orice elasticitate a transmisiei (cupla, șurubul, cureaua) face ca motorul să „nu simtă" sarcina la frecvențe mari: rotorul răspunde, sarcina rămâne în urmă, iar bucla de viteză nu poate fi acordată strâns fără oscilații. Regula empirică a producătorilor: J_ext/J_r ≤ 3–5 pentru axe foarte dinamice (roboți de mare viteză, mașini de ambalat), ≤ 10 recomandat în general, ≤ 20 acceptabil cu autotuning și transmisii rigide, peste 20 — schimbați motorul sau transmisia. Consecința practică, contraintuitivă la început: pentru axa rotativă a robotului, care cere 0,3 N·m echivalent, alegeți un motor de 0,75 kW (2,4 N·m) ca să aibă rotorul destul de greu. Un motor de 0,2 kW ar fi de 60 de ori mai ușor decât sarcina reflectată și nu ar putea fi reglat.

**Alternativa.** Dacă raportul iese prea mare, aveți două pârghii: raportul de transmisie (inerția reflectată scade cu i², deci un pas de șurub mai mic sau un reductor mai mare ajută mult — fig. 3.1) și motorul (un motor de „inerție medie" din același catalog are J_r de 2–3 ori mai mare la același cuplu). Prima pârghie este mai ieftină.

**Figura 3.1.** Raportul inerțiilor și limita de turație în funcție de raportul de transmisie (axa θ din varianta-model). Zona verde este cea în care ambele condiții sunt îndeplinite.

### 3.3. Pasul 3.2 — Cele cinci verificări ale servomotorului

Cu motorul preselectat, recalculați J_Σ cu J_r (și J_fr) reale, refaceți diagrama de sarcină și verificați:

**(1) Încălzirea.** M_ech ≤ k_amb·M_N. Servomotoarele cu magneți permanenți sunt limitate termic de înfășurarea statorului și de magneți; cuplul nominal din catalogul didactic este cel pe care îl pot da continuu la 30 °C ambiant, montate pe o flanșă de aluminiu de dimensiuni standard (catalogele reale îl dau de obicei la 40 °C; citiți nota de subsol). De aceea caietul cere la T_amb = 40 °C o rezervă de 10 % (k_amb = 0,9); adăugați încă 10 % dacă motorul stă într-o carcasă închisă sau pe o placă de oțel mică, lângă o presă caldă. Verificarea se face cu cuplul echivalent pe întregul ciclu, inclusiv menținerile (axa Z).

**(2) Suprasarcina.** 1,2·M_max ≤ M_max,mot. Servomotoarele dau 3 × M_N timp de 1–3 s (limita o pun curentul maxim al convertorului și saturația magnetică); fazele de accelerare ale robotului durează 0,3–0,5 s, deci încadrarea este de obicei confortabilă. Coeficientul 1,2 acoperă frecările neevaluate, șocul profilului real și toleranțele de catalog. Dacă verificarea nu trece, este aproape întotdeauna pentru că raportul inerțiilor era mare — motorul își accelerează greu propria sarcină.

**(3) Turația.** n_mot ≤ n_N. Peste turația nominală cuplul disponibil scade (limitarea de tensiune), iar peste n_max rulmenții și magneții sunt în pericol. Nu proiectați la n_max; țintiți n_mot = 0,6–0,95·n_N — turația mică lasă cuplul nefolosit, turația mare nu lasă rezervă pentru corecțiile regulatorului.

**(4) Raportul inerțiilor.** J_ext/J_r ≤ 10 (sau ≤ 20 argumentat). Cu piesă și fără piesă — la axa θ raportul variază aproape de două ori între cele două cazuri, ceea ce este un argument pentru autotuning adaptiv sau, mai simplu, pentru a acorda regulatorul la cazul cu piesă și a accepta un răspuns puțin mai lent în gol.

**(5) Frâna (axa verticală).** M_fr ≥ 1,5·M_hold, cu M_hold cuplul de menținere cu piesă, din (2.16). Frâna electromagnetică integrată în servomotor este o frână de menținere: se închide fără tensiune (cu arc) și ține axa la oprire și la cădere de rețea; nu este dimensionată pentru frânare dinamică repetată. Coeficientul 1,5 ține seama de uzura garniturii și de șocul la închidere. Dacă motorul care trece verificările 1–4 nu are frână suficientă, treceți la următorul. În varianta-model motorul de 0,4 kW cade la două verificări deodată: raportul inerțiilor 12,7 și frână de 1,3 N·m, sub 1,5 × 1,28 = 1,91 N·m; axa Z a primit motorul de 0,75 kW și pentru frână, și pentru inerție.

**Iterația.** Dacă motorul se schimbă la vreo verificare, refaceți pașii 2.6–2.7 cu noul J_r și verificați din nou. De obicei o singură iterație ajunge; dacă vă plimbați între două motoare, schimbați transmisia.

**Ce scrieți în notă.** Tabelul 3.1 pentru fiecare axă.

**Tabelul 3.1.** Verificările motorului axei Z (varianta-model).

| Verificarea | Mărimea calculată | Limita (motor SM-08-075) | Verdict |
|---|---|---|---|
| încălzire | M_ech = 1,18 N·m | M_N = 2,39 N·m | ✓ (49 %) |
| suprasarcină | 1,2·M_max = 2,33 N·m | M_max,mot = 7,16 N·m | ✓ |
| turație | 2812 rot/min | n_N = 3000 rot/min | ✓ |
| raportul inerțiilor | 3,1 | ≤ 10 | ✓ |
| frâna | 1,5·1,28 = 1,91 N·m | M_fr = 2,5 N·m | ✓ |

### 3.4. Pasul 3.3 — Motorul pas cu pas (variantele cu MPP)

**Figura 3.2.** Curba cuplului disponibil al unui motor pas cu pas hibrid și limita de proiectare de 60 %.

Motorul pas cu pas se alege altfel, pentru că are altă fizică (T3, T7): cuplul lui scade cu turația (curba pull-out, fig. 3.2), pentru că inductanța înfășurării nu lasă curentul să crească la frecvențe mari de comutare; nu are reacție de poziție, deci orice depășire a cuplului disponibil înseamnă pași pierduți; și rezonează la anumite frecvențe de pas. Verificările:

**(1) Cuplul în fiecare fază.** Pentru fiecare fază a ciclului, cuplul cerut trebuie să fie sub 60 % din cuplul disponibil la turația fazei: M_i ≤ 0,6·M_pull-out(n_i). Cel mai critic este sfârșitul accelerării — cuplu dinamic maxim la turație maximă. Curba pull-out depinde de tensiunea driverului (48 V dă de 2–3 ori mai mult cuplu la 600 rot/min decât 24 V); folosiți curba din anexă sau din catalogul motorului pentru driverul ales. Marja de 40 % acoperă rezonanțele, variațiile de frecare și lipsa oricărei reacții.

**(2) Turația.** n_mot ≤ 600–1000 rot/min. Peste 600 rot/min cuplul disponibil scade sub o treime din cuplul de menținere (tabelul A2) și motorul devine ineficient; de aceea pasul șurubului la variantele MPP se alege pentru n_s ≤ 600 rot/min (deci pași mari, 20–25 mm, sau curea cu reductor mic, i = 4–5).

**(3) Raportul inerțiilor.** J_ext/J_r ≤ 5 (≤ 8 tolerabil). Mai strict decât la servo, pentru că nu există regulator care să corecteze: rotorul trebuie să tragă sarcina după el prin cuplul sincronizant, iar la sarcină grea unghiul de sarcină ajunge la limita de stabilitate.

**(4) Menținerea (axa verticală).** Motorul pas cu pas alimentat ține poziția cu cuplul de menținere M_h (de fapt cu ~85 % din el la microstepping); cereți M_h ≥ 1,5·M_hold. La cădere de tensiune el nu ține nimic: axa verticală cu MPP are nevoie de frână de menținere separată (există și motoare pas cu pas cu frână integrată) sau de contragreutate completă. La niciuna dintre variantele cu MPP (3, 7, 13, 17) contragreutatea nu este completă (α = 0; 0,8; 0; 0,5), deci frâna intră obligatoriu în lista de aparate.

**(5) Rezoluția și frecvența pașilor.** Cu pasul unghiular de 1,8° (200 pași/rot) și microstepping 1/16 (3200 micropași/rot), rezoluția liniară este P/3200 (7,8 µm la pasul de 25 mm), suficientă față de Δs/5 = 20 µm. Frecvența maximă a impulsurilor f = n_mot·3200/60 (32 kHz la 600 rot/min) trebuie să fie sub limita driverului și a ieșirii de impulsuri a controlerului (200 kHz uzual).

**Rezonanța.** Rotorul, cuplat elastic (magnetic) la câmpul statorului, are o frecvență proprie care se manifestă la o anumită frecvență de pas, de obicei la 100–300 pași întregi pe secundă (30–90 rot/min): dacă ați auzit vreodată un motor pas cu pas „mârâind" la turație mică, aceea era rezonanța. Microstepping-ul și amortizarea electronică a driverelor moderne o atenuează; menționați-o în notă și arătați că profilul de accelerare trece repede prin ea.

**Driverul.** Se alege după curentul de fază al motorului și după tensiune (tabelul A9): 48 V pentru NEMA 23–34, 24 V ajunge doar la NEMA 17.

### 3.5. Pasul 3.4 — Verificarea reductorului și bilanțul de putere

Cu motorul ales, verificați reductorul axei rotative (§2.6.4): cuplul de vârf la ieșire, cuplul echivalent la ieșire, turația de intrare. La axele cu curea sau cremalieră verificați reductorul planetar la fel.

Încheiați capitolul cu bilanțul de putere: pentru fiecare axă, puterea nominală a motorului ales, puterea de vârf cerută (M_max·Ω_mot) și puterea medie pe ciclu (energia consumată pe ciclu împărțită la T_c — o aproximați cu ΣM_i·Ω_i·t_i/T_c pe fazele motoare). Suma puterilor nominale (1,9 kW în varianta-model) este ceea ce se instalează; suma puterilor medii (77 W în varianta-model) este ceea ce se consumă. O diferență de peste un ordin de mărime este normală la roboți: motoarele stau mai mult decât se mișcă și, când se mișcă, lucrează în vârfuri scurte. Este și argumentul pentru care servoconvertoarele se aleg pe curent, nu pe puterea motorului.

> **De reținut:** Motorul unei axe de robot este ales de raportul inerțiilor și de turație, nu de putere. Dacă motorul vostru are cuplul nominal de 10 ori peste cuplul echivalent, nu ați greșit — verificați însă că nu puteați obține același raport al inerțiilor cu o transmisie mai bună și un motor mai mic.

---

## 4. Selectarea sistemului de acționare

### 4.1. Ce faceți în acest capitol și de ce

În capitolul 3 ați ales motoarele; acum alegeți tot ce le face să funcționeze: tipul sistemului (servo sau pas cu pas, cu argumentare), servoconvertoarele sau driverele, rezistorul de frânare, traductoarele de poziție, alimentarea, cablurile — și întocmiți lista de aparate. Este capitolul în care proiectul devine o „ofertă": orice componentă pe care o scrieți aici trebuie să existe și să se potrivească electric și mecanic cu vecinele ei.

### 4.2. Pasul 4.1 — Servo sau pas cu pas: argumentarea

**Figura 4.1.** Orientare pentru alegerea între motorul pas cu pas și servomotor, în planul cuplu de vârf – turație.

Chiar dacă tipul este prescris în caiet, argumentați-l; la variantele „la alegere" argumentarea este obligatorie. Criteriile (T7, §7.4):

*Pentru servo MSMP:* cuplu constant până la turația nominală, suprasarcină 3×, buclă închisă de poziție (eroarea nu se acumulează, pașii nu se pierd), dinamică ridicată, randament 85–92 %, funcții de siguranță integrate, cost mai mare (motor + encoder + servoconvertor). Practic obligatoriu la sarcini peste 5 kg, viteze peste 0,5 m/s, accelerații peste 2 m/s², cicluri intense.

*Pentru MPP:* cost mic, rezoluție bună fără traductor, cuplu mare la turație mică, comandă simplă (impulsuri + sens); dar cuplul scade cu turația, nu există reacție (sau este opțională: „closed-loop stepper" cu encoder), raport inerții limitat, randament slab (curentul de fază este constant indiferent de sarcină — motorul se încălzește la oprire), zgomot și rezonanțe. Potrivit pentru roboți de laborator și manipulatoare ușoare (1–3 kg, sub 0,6 m/s), cum sunt variantele 3, 7, 13 și 17.

Un argument cantitativ pe care îl puteți face în două rânduri: la varianta-model, axa Z cere 1,9 N·m la 2812 rot/min; cel mai mare motor pas cu pas din catalog (12 N·m menținere) mai are la 2800 rot/min circa 0,7 N·m disponibil (și 60 % din el este 0,4 N·m) — imposibil. Cu MPP axa ar trebui să fie de 4–5 ori mai lentă.

### 4.3. Pasul 4.2 — Servoconvertorul

**Ce faceți.** Pentru fiecare axă alegeți servoconvertorul (tabelul A8) după:

- curentul continuu: I_N ≥ I_ech = M_ech/k_M, unde k_M [N·m/A] este constanta de cuplu a motorului;
- curentul de vârf: I_max ≥ 1,2·I_v = 1,2·M_max/k_M (convertoarele dau 3 × I_N timp de 1–3 s);
- tensiunea: familia 3×400 V (bus 560 V c.c.) sau 1×230 V (bus 320 V c.c.) trebuie să corespundă rețelei din caiet, iar înfășurarea motorului se comandă pentru aceeași familie (motoarele mici din tabelul A1 se livrează în ambele variante; scrieți-o explicit în lista de aparate);
- puterea motorului în domeniul convertorului;
- interfețele: intrarea de encoder compatibilă cu traductorul ales, intrarea STO, magistrala (EtherCAT, PROFINET) către controlerul de mișcare, ieșirea de comandă a frânei.

**Explicație.** Servoconvertorul este un invertor PWM cu control vectorial (T3, §3.4) plus cele trei regulatoare în cascadă (curent, viteză, poziție — capitolul 5). Curentul nominal al lui este limitat termic de tranzistoare, ca și cuplul motorului de înfășurare; de aceea se alege pe același M_ech. La sistemele multi-axă (roboți), producătorii oferă module de axă pe o magistrală de curent continuu comună, alimentată de un modul de rețea: redresorul, chopperul și rezistorul de frânare sunt unice, pe bus, iar când frânarea unei axe coincide cu accelerarea alteia energia trece direct de la una la cealaltă, fără să ajungă în rezistor. Menționați soluția și argumentați-o pentru robotul vostru cu ciclograma în față: în ciclul din caiet, axa Z coboară în timp ce axele orizontale stau, deci schimbul de energie între axe este mic, iar avantajul real rămâne echipamentul comun.

### 4.4. Pasul 4.3 — Rezistorul de frânare

**Ce faceți.** Când axa verticală coboară, sau când orice axă frânează, motorul devine generator și încarcă condensatorul din busul de curent continuu al convertorului; dacă energia nu are unde să se ducă, tensiunea busului crește și convertorul se oprește cu eroare de supratensiune. Soluția obișnuită este chopperul de frânare cu rezistor (T2, §2.6; T4): un tranzistor conectează rezistorul pe bus când tensiunea depășește un prag. Verificați:

**Energia recuperată** — la fiecare coborâre a axei Z motorul primește energia potențială a masei neechilibrate plus energia cinetică frânată la sfârșitul cursei (pierderile din transmisie și motor le neglijăm, acoperitor). Pentru coborârea cu piesă:

$$E_{gen}\approx F_G h_Z+\tfrac{1}{2}m v_{max}^2 \qquad (4.1)$$

Coborârea în gol aduce aceeași energie, calculată cu F_G,gol și cu masa fără piesă; pe ciclu se adună amândouă. Puterea medie de frânare P_br,med = ΣE_gen/T_c trebuie să fie sub puterea continuă a rezistorului (intern sau extern); puterea de vârf P_gen,max = F_G·v_max cere ca rezistorul să nu fie prea mare, R ≤ U²_dc/P_gen,max (cu U_dc tensiunea nominală a busului, acoperitor), dar nici sub R_min admis de chopper. În varianta-model: 200 J la coborârea cu piesă (28 W mediu, dacă ați număra doar această coborâre) și încă 166 J la coborârea în gol, deci circa 51 W pe ciclul de 7,2 s; 349 W vârf; R ≤ 900 Ω. Rezistorul intern de 100 W al convertorului este suficient, cu rezervă. La axele orizontale energia de frânare este doar cea cinetică, ½mv²: neglijabilă la robotul cilindric (6 J la axa R), dar nu la portal, unde căruciorul X de peste 100 kg lansat la 1,2 m/s aduce 100 J la fiecare oprire, două opriri pe ciclu (exemplul VOP) — acolo rezistorul se dimensionează după axa lungă. Dacă P_br,med depășește rezistorul intern (portaluri grele, cicluri rapide), alegeți rezistor extern sau modul de rețea regenerativ (AFE), care întoarce energia în rețea.

### 4.5. Pasul 4.4 — Traductoarele de poziție

**Ce faceți.** Alegeți traductorul de poziție al fiecărei axe (tabelul A10) și verificați rezoluția:

$$\Delta s_{rez}=\frac{deplasarea\ organului\ de\ lucru\ la\ o\ rotație\ a\ motorului}{numărul\ de\ poziții\ pe\ rotație}\leq\frac{\Delta s}{5} \qquad (4.2)$$

La șurub, deplasarea pe rotație este pasul P; la curea, πd_p/i; la axa rotativă, unghiul 2π/i înmulțit cu R_max. Cu un encoder absolut de 20 biți (1 048 576 poziții pe rotație), rezoluția pe un pas de 16 mm este de 0,015 µm — de mii de ori sub cerință. Verificarea nu este niciodată problema la servo; problema sunt jocul (§2.6.4) și elasticitatea (§2.6.2), pe care encoderul de pe motor nu le vede. Discutați în notă: encoderul măsoară motorul, nu prehensorul; dacă precizia cerută este strânsă și transmisia are joc, soluția este un al doilea traductor pe organul de lucru (riglă liniară sau encoder pe axa de ieșire — „buclă dublă") sau compensarea.

**Tipul.** Encoderul absolut multitură (20–23 biți pe rotație × 4096–65 536 ture, tabelul A10) cunoaște poziția la pornire fără referențiere; la un robot care poate fi oprit oriunde, cu piesa în prehensor, acesta este argumentul decisiv. Encoderul incremental (2500 impulsuri × 4 = 10 000 poziții) este mai ieftin, dar cere ciclu de referențiere (homing) la fiecare pornire, cu senzor de referință pe fiecare axă. La MPP, sistemul lucrează fără traductor (poziția este numărul de pași), cu senzor de referință obligatoriu; menționați opțiunea encoderului de verificare a pașilor pierduți.

**Alte traductoare din listă:** senzor de referință (inductiv sau optic) pe fiecare axă (chiar și la absolut, pentru verificare), limitatoare de cursă (capitolul 6), senzorii prehensorului (piesă prezentă, prehensor închis/deschis — optic, vacuum sau inductiv), senzori de prezență piesă în A și în B.

### 4.6. Pasul 4.5 — Alimentarea, cablurile, lista de aparate

**Alimentarea.** Puterea aparentă a sistemului se estimează din suma puterilor nominale ale motoarelor împărțită la randamentul global (~0,85) și la factorul de putere total al redresorului (~0,85–0,9, cu bobină de rețea); pentru un robot cu cicluri intermitente o puteți reduce cu un factor de simultaneitate de 0,6–0,7 (în varianta-model: 1,9/0,85/0,9 ≈ 2,5 kVA, cu simultaneitate ≈ 1,6 kVA). Prevedeți: întrerupător automat general, filtru EMC (pentru încadrarea în limitele de emisie din IEC 61800-3, categoria C2 sau C3 după mediu), bobine de rețea dacă producătorul le cere, sursă de 24 V c.c. pentru comandă, frâne și senzori (dimensionată la suma consumurilor + 30 %).

**Cablurile.** Cablu de motor ecranat (secțiunea după I_N al convertorului, cu lungimea sub limita admisă — de regulă 25–50 m), cablu de encoder ecranat, cablu de frână. Pentru axele care se mișcă (Z pe θ, R pe Z) cablurile trec prin lanțuri portcablu și trebuie să fie de tip „flexibil pentru lanț".

**Lista de aparate.** Tabelul final al capitolului: poziție, denumire, tip (din catalog), parametri principali, bucăți, observații. Trebuie să conțină: motoarele (cu frână, cu encoder), reductoarele, transmisiile (șuruburi, curele, roți), cuplajele, servoconvertoarele sau driverele, modulul de rețea/rezistorul de frânare, filtrul EMC, întrerupătorul, sursa de 24 V, controlerul de mișcare/PLC, senzorii, limitatoarele, prehensorul, aparatele de siguranță (capitolul 6). Fiecare rând trebuie să poată fi urmărit înapoi la un calcul din capitolele 2–4; evaluatorii chiar fac asta, la întâmplare, cu două sau trei rânduri.

**Conexiune cu cursul:** convertoarele și controlul vectorial (T3 §3.4), energia de frânare și rezistorul (T2 §2.6, T4 §4.3), traductoarele (T7 §7.4), alegerea servo/MPP (T7 §7.4).

---

## 5. Schema de comandă și automatizare

### 5.1. Ce faceți în acest capitol și de ce

Aveți acționările; acum le dați „creierul". Capitolul 5 descrie cum sunt comandate cele trei axe pentru a executa ciclul: arhitectura sistemului (cine cu cine comunică), structura de reglare a fiecărei axe (buclele în cascadă), generarea traiectoriei, secvența ciclului (ca diagramă a stărilor, nu ca program) și lista semnalelor de intrare/ieșire. Nu scrieți programul de rulare al robotului; scrieți însă tot ce trebuie să știe cel care îl va scrie: ce hardware are la dispoziție, ce semnale, ce parametri, ce interblocări.

### 5.2. Pasul 5.1 — Arhitectura sistemului de comandă

**Ce faceți.** Desenați schema-bloc a sistemului: automatul programabil (PLC) sau controlerul de mișcare, cele trei servoconvertoare (sau drivere MPP) legate la el printr-o magistrală de timp real, modulele de intrări/ieșiri pentru senzori, prehensor și butoane, interfața om-mașină (panou HMI), circuitul de siguranță (capitolul 6) și legătura cu automatizarea celulei (presa, conveiorul, sistemul de supraveghere). Argumentați alegerile.

**Explicație.** Un robot are nevoie de un controler de mișcare — un calculator care generează, la fiecare 1–4 ms, poziția-referință a fiecărei axe, astfel încât mișcările să înceapă și să se termine coordonat (θ și R ajung în B în același moment, cu profilul din capitolul 1). Două arhitecturi sunt uzuale: (a) PLC cu funcții de mișcare integrate (PLCopen Motion), care trimite referințele de poziție servoconvertoarelor prin EtherCAT sau PROFINET IRT — servoconvertoarele închid buclele de curent și viteză, PLC-ul închide bucla de poziție sau o delegă convertorului; (b) controller de mișcare dedicat (unitatea de comandă a robotului), cu PLC separat pentru logica celulei. Pentru un robot cu trei axe, arhitectura (a) este suficientă și mai ieftină. Magistrala de timp real este obligatorie: cele trei axe trebuie să primească referințele sincron, cu jitter sub 1 µs — o rețea Ethernet obișnuită nu garantează asta.

**Ce scrieți în notă.** Schema-bloc; tabelul componentelor de comandă (PLC/controller, magistrala, module I/O, HMI) cu numărul de intrări și ieșiri necesare (din pasul 5.3).

### 5.3. Pasul 5.2 — Structura de reglare a unei axe

**Figura 5.1.** Structura de reglare în cascadă a unei axe de robot cu servomotor MSMP.

**Ce faceți.** Descrieți structura din fig. 5.1 pentru axele voastre: buclele de curent, viteză și poziție, reacțiile, compensarea anticipativă (feed-forward), benzile de frecvență orientative; ce parametri se acordează și după ce criterii. Este materia din T3 (§3.4) și T7 (§7.4), aplicată.

**Explicație.** Cascada funcționează pentru că fiecare buclă interioară este mult mai rapidă decât cea exterioară, astfel încât cea exterioară o vede ca pe un element ideal: bucla de curent (bandă 1–2 kHz) transformă regulatorul de viteză într-o „sursă de cuplu"; bucla de viteză (100–300 Hz) transformă regulatorul de poziție într-o „sursă de viteză"; bucla de poziție (10–30 Hz la o axă rigidă cu șurub; la o axă lungă cu curea abia 5–10 Hz, cât permite f_e din §2.6.2) închide eroarea de urmărire. Amplificarea buclei de viteză este limitată de prima frecvență proprie mecanică (a cuplei elastice, a curelei sau a reductorului armonic, care este elastic la torsiune) și de raportul inerțiilor (pasul 3.2): aici se plătesc alegerile din capitolele 2–3. Compensarea anticipativă de viteză și de accelerație (referințele v*, a* din generatorul de traiectorie, adunate direct la ieșirea regulatoarelor) reduce eroarea de urmărire pe parcursul profilului fără să mărească amplificările; la roboți este întotdeauna activă.

**Ce scrieți în notă.** Schema; pentru fiecare axă: raportul inerțiilor, prima frecvență proprie mecanică estimată (curea: f_e din §2.6.2; șurub: s-ar putea estima din rigiditatea la torsiune, dar este suficient să spuneți că depășește 100 Hz la lungimi sub 1 m), benzile orientative ale celor trei bucle și metoda de acordare (autotuning-ul servoconvertorului, urmat de verificarea răspunsului la treaptă: suprareglaj sub 5–10 %, fără oscilații la oprire). Menționați limitarea șocului (rotunjirea profilului) ca parametru al generatorului de traiectorie.

### 5.4. Pasul 5.3 — Secvența ciclului și lista de intrări/ieșiri

**Figura 5.2.** Diagrama stărilor ciclului „ridică și așază".

**Ce faceți.** Descrieți ciclul ca diagramă a stărilor (fig. 5.2) sau ca GRAFCET: stările (fiecare mișcare, fiecare pauză), condițiile de tranziție (poziție atinsă — „în fereastră", senzor de piesă prinsă, temporizare) și acțiunile din fiecare stare (comanda de mișcare cu ținta și profilul, comanda prehensorului). Adăugați stările de serviciu: inițializare și referențiere, mod manual (jog), oprire normală la sfârșit de ciclu, oprire de urgență (din orice stare), tratarea erorilor (piesă lipsă în A, piesă neprinsă, eroare de urmărire pe o axă). Apoi întocmiți lista de intrări/ieșiri — semnalele fizice pe care le va vedea programatorul:

*Intrări digitale:* senzor de referință pe fiecare axă (3), limitatoare de cursă (2 per axă liniară, 2 la θ — pentru siguranță se cablează separat, capitolul 6), piesă prezentă în A, loc liber în B, prehensor închis, prehensor deschis, piesă în prehensor (vacuum OK), butoane START/STOP/RESET, comutator AUTO/MANUAL, uși/gard (prin releul de siguranță), semnale de la mașina deservită (presa a terminat ciclul).

*Ieșiri digitale:* prehensor închide/deschide (electrovalvă), lampă de stare (verde/galben/roșu), sirenă, semnal către mașina deservită (piesă depusă), comanda frânei Z (de obicei prin servoconvertor), activarea servoconvertoarelor.

*Semnale pe magistrală:* referințe de poziție/viteză, poziția reală, cuplul real, stări și erori ale fiecărei axe, comanda de referențiere, limite software.

**Ce scrieți în notă.** Diagrama stărilor cu condițiile scrise explicit; tabelul I/O (semnal, tip, senzor/actuator, modulul la care se conectează); paragraful despre interblocări: axa Z nu coboară dacă θ sau R nu sunt „în fereastră"; prehensorul nu se deschide în timpul mișcării; nicio mișcare fără referențiere; mișcarea cu piesă nu depășește accelerația admisă (parametru al profilului).

### 5.5. Pasul 5.4 — Referențierea, limitele software și parametrii ciclului

**Referențierea (homing).** Chiar cu encodere absolute, robotul trebuie să știe unde este „zero" mecanic al fiecărei axe față de masa de lucru: descrieți procedura (deplasare lentă spre senzorul de referință, apoi pe impulsul de zero al encoderului sau pe frontul senzorului; la absolut multitură — o singură dată, la punerea în funcțiune, apoi memorat). La MPP, referențierea este obligatorie la fiecare pornire.

**Limitele software (soft limits):** pozițiile minime și maxime pe fiecare axă, în interiorul limitatoarelor hard, cu o marjă egală cu distanța de frânare la v_max și a: s_fr = v²_max/(2a), adică 0,1 m la axa Z a variantei-model. Limitatoarele hard stau deci la cel puțin 0,1 m după limita software, iar cursa mecanică are și ea marjă; dacă parametrizați în convertor o decelerație de oprire rapidă de 2–3 ori mai mare decât a, marja scade proporțional. Verificați că lungimea șurubului aleasă în pasul 2.5 cuprinde aceste marje.

**Parametrii ciclului** pe care programatorul îi va introduce: coordonatele A și B, înălțimea de transport, profilul (viteze, accelerații, șoc), timpii de prindere/eliberare, numărul de piese; menționați că accelerația admisă a_adm este un parametru de siguranță a piesei și trebuie protejat împotriva modificării de către operator.

---

## 6. Protecții și siguranță

### 6.1. Ce faceți în acest capitol și de ce

Un robot este o mașină care se mișcă repede, cu forțe mari, în spațiul în care pot intra oameni. Capitolul 6 descrie două lucruri diferite, pe care nu trebuie să le amestecați: *protecțiile echipamentului* (motorul, convertorul, transmisia: să nu se distrugă) și *funcțiile de siguranță* (omul: să nu fie rănit). Prima categorie se rezolvă cu aparate obișnuite și cu funcțiile interne ale servoconvertoarelor; a doua se rezolvă cu circuite de siguranță certificate, proiectate după standarde, și nu poate fi lăsată pe seama programului PLC.

### 6.2. Pasul 6.1 — Protecțiile electrice și ale echipamentului

Enumerați și dimensionați (sau alegeți) protecțiile:

*Pe alimentare:* întreruptor automat general (curentul după puterea instalată, caracteristică pentru curenții de conectare ai redresoarelor), protecție diferențială, dacă instalația o prevede, numai de tip B (convertoarele cu redresor trifazat produc curenți de defect cu componentă continuă, pe care tipurile A și AC nu îi văd), filtru EMC, descărcătoare de supratensiune.

*Servoconvertorul* protejează el însuși motorul și pe sine, dar trebuie să scrieți ce funcții activați și cu ce parametri: limitarea curentului (la I_max al motorului, nu al convertorului, dacă convertorul este mai mare), modelul termic I²t al motorului (parametrizat cu I_N și constanta de timp termică), supravegherea termistorului PTC din motor, supratensiunea și subtensiunea busului, scurtcircuitul la ieșire, eroarea de urmărire (diferența dintre poziția-referință și cea reală: cel mai bun detector de piesă blocată, transmisie ruptă sau motor săpătat), limitarea de cuplu (protejează transmisia și piesa la coliziune; setați-o la 1,2–1,5 × M_max calculat), supravegherea encoderului (rupere de cablu).

*Transmisiile:* limitatoarele de cursă hard (protejează șurubul de lovirea lagărului), tampoanele elastice de capăt de cursă, cupla cu limitator de cuplu la axele cu risc de coliziune, supravegherea temperaturii reductorului armonic la cicluri intense.

*Axa verticală:* frâna de menținere (verificată în pasul 3.2), comandată de servoconvertor cu secvența corectă (se deschide după ce motorul are cuplu, se închide înainte ca motorul să piardă cuplul); testul frânei la fiecare pornire (motorul încearcă să învingă frâna închisă cu un cuplu de test); comportarea la cădere de rețea (frâna se închide singură, fără tensiune). Un client vă va întreba, mai devreme sau mai târziu, ce se întâmplă cu piesa de 8 kg dacă se ia curentul în mijlocul transportului; răspunsul trebuie să stea în acest paragraf.

### 6.3. Pasul 6.2 — Funcțiile de siguranță

**Figura 6.1.** Arhitectura funcțiilor de siguranță ale celulei robotizate.

**Ce faceți.** Identificați pericolele (strivire, lovire de brațul în mișcare, cădere a axei Z, cădere a piesei), stabiliți funcțiile de siguranță necesare și arhitectura circuitului (fig. 6.1). Standardele de referință pe care le citați: ISO 12100 (evaluarea riscurilor), ISO 10218-1/-2 (roboți industriali și celule robotizate — cerințe de siguranță), ISO 13849-1 (nivelul de performanță PL al funcțiilor de siguranță; pentru roboți industriali ISO 10218-1 cere de regulă PL d, categoria 3, adică două canale cu monitorizare), EN 60204-1 (echipamentul electric al mașinilor: oprirea de urgență, categoriile de oprire 0, 1, 2), IEC 61800-5-2 (funcțiile de siguranță integrate în acționări: STO, SS1, SLS). Citați-le acolo unde le folosiți, nu doar în bibliografie.

**Funcțiile:**

*Oprirea de urgență* (buton ciupercă, două canale NC, la fiecare loc de operare): oprire de categoria 1, adică servoconvertoarele frânează controlat axele până la oprire (funcția SS1), frâna Z se închide, apoi, la 0,5–1 s de la cererea de oprire, se activează STO. De ce nu categoria 0 (tăierea directă a alimentării)? Pentru că brațul cu 10 kg la 0,75 m/s ar continua liber și axa Z ar cădea pe frână cu toată energia cinetică — frânarea controlată este mai sigură și mai blândă cu mecanica. Categoria 0 (contactorul principal) rămâne ca a doua treaptă.

*Blocarea sigură a cuplului — STO (Safe Torque Off):* intrarea cu două canale a fiecărui servoconvertor care taie impulsurile de comandă ale tranzistoarelor, astfel încât motorul nu poate produce cuplu, indiferent de software. Este funcția prin care releul de siguranță „ține" robotul oprit cât timp cineva este în celulă, fără a tăia alimentarea convertorului (care ar pierde referința și ar cere re-pornire lungă). Notă importantă pentru axa Z: STO nu frânează — axa verticală este ținută de frâna mecanică, de aceea frâna trebuie să fie și ea în lanțul de siguranță (comandată pe două canale sau supravegheată).

*Protecția operatorului:* gard cu ușă cu interblocare (comutator de siguranță cu două canale, eventual cu blocare — ușa nu se deschide până robotul nu s-a oprit) sau scanner laser de zonă cu două câmpuri (câmpul de avertizare trece robotul pe viteză redusă sigură, SLS; câmpul de protecție îl oprește). Alegeți și argumentați după fluxul de piese: dacă operatorul alimentează manual paleta din A, gardul cu ușă este incomod și scannerul este soluția firească.

*Limitele de cursă pe două trepte,* cum cere caietul: limitele software (capitolul 5) și limitatoarele hard NC cu acțiune pozitivă, legate la releul de siguranță (STO la depășire); tampoanele mecanice rămân ultima barieră, dimensionate pentru energia cinetică reziduală.

*Modul manual / de reglare:* viteză redusă sigură (SLS, cel mult 250 mm/s la prehensor, conform ISO 10218-1), comandă cu butoane cu acționare menținută (hold-to-run) și dispozitiv de validare (enabling switch) pe panoul mobil.

*Resetarea:* după orice oprire de siguranță, repornirea cere resetare manuală de la un buton plasat în afara zonei periculoase, cu vedere asupra celulei.

*Arhitectura* (fig. 6.1): dispozitive de intrare (butoanele de oprire de urgență, ușa sau scannerul, limitatoarele) pe două canale → releu sau PLC de siguranță (PL d, cat. 3) → ieșiri către intrările STO ale celor trei servoconvertoare, frâna Z, contactorul principal (cu temporizare), cererea de oprire SS1 către PLC-ul de proces; semnalizare și resetare. Calculul PL nu se cere în proiect, dar trebuie să spuneți ce categorie și ce PL ați ales și de ce.

### 6.4. Pasul 6.3 — Ce intră în schemă și în lista de aparate

Încheiați capitolul cu completarea listei de aparate din capitolul 4 cu: butoanele de oprire de urgență, releul/PLC-ul de siguranță, comutatoarele de ușă sau scannerul, limitatoarele de cursă de siguranță, contactorul principal, lămpile și sirena, butonul de resetare, comutatorul de mod cu cheie, panoul mobil cu dispozitiv de validare (dacă prevedeți mod manual). Și cu schema electrică de principiu a circuitului de siguranță — o pagină în care se vede fiecare canal.

> **De reținut:** Funcțiile de siguranță nu se implementează în programul PLC-ului de proces și nu se „lasă pe mai târziu". Ele se proiectează odată cu acționarea, pentru că decid ce intrări are convertorul (STO), ce frână are motorul, cum se comportă axa Z la cădere de tensiune și ce categorie de oprire suportă mecanica.

**Conexiune cu cursul:** protecțiile acționărilor și schemele de comandă (T2 §2.6, T4), funcțiile de siguranță ale acționărilor și ale celulei robotizate (T7 §7.4–7.5), roboții colaborativi și limitarea forței (T7 §7.5).

---

## Concluziile proiectului

Concluzia nu este un rezumat al cuprinsului, ci răspunsul la întrebarea „ce a rezultat și de ce așa". Scrieți, pentru fiecare axă, soluția finală într-o frază cu cifre (motor, transmisie, convertor, cuplul echivalent față de cel nominal, raportul inerțiilor), apoi trei sau patru observații de inginer: ce a fost criteriul decisiv la fiecare axă (la Z, frâna și menținerea; la θ, jocul reductorului și raportul inerțiilor; la R, turația, adică pasul șurubului), unde ați avut rezerve mari și de ce nu le-ați redus, ce ați schimba dacă timpul ciclului s-ar reduce cu 30 % (care axă devine critică), ce ați verifica pe standul de probe (răspunsul la treaptă, temperatura motorului Z după o oră, funcționarea STO). Evaluatorii citesc concluziile prima dată; scrieți-le ultimele, dar scrieți-le bine.

## Bibliografie recomandată

1. Todos P. *Acționarea electrică și automatizarea mecanismelor industriale tipice și a roboților.* Manuscris, UTM, rev. 2022 (Moodle).
2. Țurcanu A. *AETRI — suport de curs, temele 1–7*, UTM/FEIE, 2026 (Moodle).
3. Todos P. *Elementele sistemelor de acționare electrică.* Editura UTM, 1997.
4. IEC 60050 — Vocabularul electrotehnic internațional (terminologie); ISO 80000-1 — mărimi și unități.
5. ISO 10218-1:2025, ISO 10218-2:2025 — Robotică. Cerințe de siguranță. Partea 1: Roboți industriali; Partea 2: Aplicații și celule cu roboți industriali (înlocuiesc edițiile din 2011).
6. ISO 12100:2010 — Siguranța mașinilor. Principii generale de proiectare. Evaluarea și reducerea riscurilor; ISO 13849-1:2023 — Siguranța mașinilor. Părți ale sistemelor de comandă referitoare la siguranță. Partea 1: Principii generale de proiectare.
7. EN 60204-1:2018 — Siguranța mașinilor. Echipamentul electric al mașinilor. Partea 1.
8. IEC 61800-5-2:2016 — Sisteme de acționare electrică cu viteză variabilă. Partea 5-2: Cerințe de siguranță funcțională; IEC 61800-3:2022 — Partea 3: Cerințe de compatibilitate electromagnetică și metode de încercare.
9. Cataloage de produs (pentru date de catalog reale, în locul catalogului didactic din anexa A): servomotoare și servoconvertoare (Siemens SINAMICS S210 / SIMOTICS S-1FK2, Beckhoff AX8000 / AM8000, Delta ASDA-A3 / ECMA, Yaskawa Sigma-7), reductoare planetare (Neugart PLE/PLN, Apex AB), reductoare armonice (Harmonic Drive CSF/CSG), șuruburi cu bile (Hiwin, THK, Bosch Rexroth), curele dințate (Gates, Optibelt, Mulco), motoare pas cu pas și drivere (Leadshine, Oriental Motor, Nanotec).

---

## Anexa A. Catalog didactic de componente

Valorile din tabelele de mai jos sunt sintetizate din cataloagele producătorilor menționați în bibliografie și sunt fizic consistente între ele (constante de cuplu, inerții, cupluri de vârf), dar denumirile de tip sunt convenționale (SM-, MPP-, RP-, RA-, ŞB, SC-). Ele fac proiectul rezolvabil fără acces la cataloage; dacă folosiți un catalog real (recomandat), puneți în anexa notei explicative paginile relevante și citați-le. Toate valorile sunt în unități SI; momentele de inerție sunt date în 10⁻⁴ kg·m² (= kg·cm²).

### A1. Servomotoare sincrone cu magneți permanenți (MSMP), seria SM

Răcire naturală, clasa de izolație F, IP65, encoder absolut multitură 20 biți, frână de menținere opțională (coloanele M_fr, J_fr). Valorile de cuplu sunt date pentru 30 °C ambiant și montaj pe flanșă de aluminiu standard; la 40 °C se aplică k_amb = 0,9. Cuplul maxim se poate menține 1–3 s; k_M = constanta de cuplu. Coloana U: familia de tensiune a servoconvertorului pentru care se livrează înfășurarea (230/400 = ambele, la comandă).

*Date electrice și de cuplu:*

| Tip | Flanșă [mm] | P_N [kW] | n_N [rot/min] | n_max [rot/min] | M_N [N·m] | M_max [N·m] | I_N [A] | I_max [A] | U [V] |
|---|---|---|---|---|---|---|---|---|---|
| SM-04-010 | 40 | 0,1 | 3000 | 6000 | 0,32 | 0,96 | 0,9 | 2,7 | 230/400 |
| SM-06-020 | 60 | 0,2 | 3000 | 6000 | 0,64 | 1,92 | 1,55 | 4,7 | 230/400 |
| SM-06-040 | 60 | 0,4 | 3000 | 5000 | 1,27 | 3,82 | 2,6 | 7,8 | 230/400 |
| SM-08-075 | 80 | 0,75 | 3000 | 4500 | 2,39 | 7,16 | 5,1 | 15,3 | 230/400 |
| SM-10-100 | 100 | 1 | 3000 | 4500 | 3,18 | 9,55 | 7,3 | 21,9 | 400 |
| SM-10-150 | 100 | 1,5 | 3000 | 4500 | 4,77 | 14,3 | 8,3 | 24,9 | 400 |
| SM-13-200 | 130 | 2 | 3000 | 4000 | 6,37 | 19,1 | 11 | 33 | 400 |
| SM-13-300 | 130 | 3 | 3000 | 4000 | 9,55 | 28,6 | 16 | 48 | 400 |
| SM-18-450 | 180 | 4,5 | 2000 | 3000 | 21,5 | 64,5 | 24 | 72 | 400 |
| SM-18-550 | 180 | 5,5 | 2000 | 3000 | 26,3 | 78,9 | 28 | 84 | 400 |

*Constanta de cuplu, inerții, frână, masă:*

| Tip | k_M [N·m/A] | J_r [10⁻⁴ kg·m²] | M_fr [N·m] | J_fr [10⁻⁴ kg·m²] | m [kg] |
|---|---|---|---|---|---|
| SM-04-010 | 0,36 | 0,037 | 0,32 | 0,01 | 0,5 |
| SM-06-020 | 0,41 | 0,18 | 1,3 | 0,03 | 1 |
| SM-06-040 | 0,49 | 0,28 | 1,3 | 0,03 | 1,4 |
| SM-08-075 | 0,47 | 1,13 | 2,5 | 0,09 | 2,9 |
| SM-10-100 | 0,44 | 2,65 | 4 | 0,15 | 4,3 |
| SM-10-150 | 0,57 | 3,6 | 8 | 0,23 | 5,6 |
| SM-13-200 | 0,58 | 8,2 | 12 | 0,45 | 8,5 |
| SM-13-300 | 0,6 | 11,8 | 12 | 0,45 | 11,5 |
| SM-18-450 | 0,9 | 47 | 30 | 1,8 | 22 |
| SM-18-550 | 0,94 | 58 | 30 | 1,8 | 26 |

### A2. Motoare pas cu pas hibride, 2 faze, 1,8° (200 pași/rot), seria MPP

M_h = cuplul de menținere (static, la curent nominal); I = curentul de fază; R, L = rezistența și inductanța unei faze. Curba cuplului disponibil (pull-out) la driver de 48 V și curent nominal, ca fracțiune din M_h: 0 rot/min → 0,85; 100 rot/min → 0,82; 200 rot/min → 0,72; 300 rot/min → 0,58; 400 rot/min → 0,47; 600 rot/min → 0,33; 800 rot/min → 0,25; 1000 rot/min → 0,19; 1500 rot/min → 0,11 (între puncte se interpolează liniar; peste 1500 rot/min scade hiperbolic). Cuplul de proiectare este 60 % din curbă.

| Tip | NEMA | M_h [N·m] | I [A] | R [Ω] | L [mH] | J_r [10⁻⁴ kg·m²] | m [kg] |
|---|---|---|---|---|---|---|---|
| MPP-17-040 | 17 | 0,4 | 1,7 | 1,5 | 2,8 | 0,054 | 0,28 |
| MPP-23-130 | 23 | 1,3 | 2,8 | 0,9 | 2,5 | 0,28 | 0,7 |
| MPP-23-200 | 23 | 2 | 3 | 1,1 | 3,6 | 0,46 | 1,05 |
| MPP-24-300 | 24 | 3 | 4 | 0,65 | 2,9 | 0,84 | 1,25 |
| MPP-34-450 | 34 | 4,5 | 5 | 0,5 | 4 | 1,4 | 2,3 |
| MPP-34-850 | 34 | 8,5 | 6 | 0,45 | 6,5 | 2,7 | 3,8 |
| MPP-34-120 | 34 | 12 | 6 | 0,6 | 9 | 4,8 | 5,4 |

### A3. Reductoare planetare cu joc redus, seria RP

Rapoarte disponibile: 1 treaptă — 3, 4, 5, 7, 10; 2 trepte — 12, 16, 20, 25, 40, 50, 100. M_N = cuplul nominal continuu la ieșire, M_max = cuplul de accelerare admis (≤ 30 % din timp), J₁/J₂ = inerția raportată la intrare (1 / 2 trepte), joc unghiular standard (1 / 2 trepte); varianta „joc redus" (sufix -R): 3 arcmin (1 treaptă), 5 arcmin (2 trepte), preț +25 %. Randament 0,97 (1 treaptă) / 0,94 (2 trepte).

| Tip | M_N [N·m] | M_max [N·m] | J₁ [10⁻⁴ kg·m²] | J₂ [10⁻⁴ kg·m²] | joc 1 tr. [arcmin] | joc 2 tr. [arcmin] | n_in,max [rot/min] | m [kg] |
|---|---|---|---|---|---|---|---|---|
| RP-040 | 6 | 10 | 0,03 | 0,025 | 12 | 15 | 6000 | 0,4 |
| RP-060 | 18 | 30 | 0,1 | 0,08 | 8 | 10 | 6000 | 1 |
| RP-080 | 44 | 70 | 0,3 | 0,22 | 6 | 8 | 5000 | 2,1 |
| RP-120 | 110 | 180 | 1,5 | 1,1 | 5 | 7 | 4500 | 5,6 |
| RP-160 | 260 | 420 | 5 | 3,6 | 4 | 6 | 4000 | 12,5 |

### A4. Reductoare armonice, seria RA

O treaptă, joc zero, mișcare pierdută ≤ 1 arcmin, randament 0,65–0,85 (se ia 0,75). M_N = cuplul nominal la 2000 rot/min intrare; M_max = cuplul repetat de vârf (accelerare/frânare). J = inerția raportată la intrare.

| Tip | Rapoarte i | M_N [N·m] | M_max [N·m] | J [10⁻⁴ kg·m²] | n_in,max [rot/min] | m [kg] |
|---|---|---|---|---|---|---|
| RA-14 | 50, 80, 100 | 5,4 | 18 | 0,033 | 8500 | 0,35 |
| RA-17 | 50, 80, 100, 120 | 16 | 39 | 0,079 | 7300 | 0,6 |
| RA-20 | 50, 80, 100, 120, 160 | 33 | 64 | 0,193 | 6500 | 0,95 |
| RA-25 | 50, 80, 100, 120, 160 | 51 | 127 | 0,413 | 5600 | 1,5 |
| RA-32 | 50, 80, 100, 120, 160 | 108 | 281 | 1,69 | 4800 | 3,3 |

### A5. Șuruburi cu bile laminate, clasa C7, piuliță cu flanșă

d₀ × P = diametrul nominal × pasul; d_r = diametrul la fundul filetului (pentru turația critică și flambaj); C_a, C_0a = capacitatea de încărcare dinamică și statică; J' = momentul de inerție pe metru de lungime; lungimi disponibile 0,2–3 m. Randament 0,90–0,93 (crește cu pasul). Verificări: d₀n ≤ 70 000; n ≤ 0,8n_cr; F ≤ 0,5F_k; F ≤ C_0a/2; L_10h ≥ L_h.

| Tip | d₀ [mm] | P [mm] | d_r [mm] | C_a [N] | C_0a [N] | J' [10⁻⁴ kg·m²/m] | η |
|---|---|---|---|---|---|---|---|
| ŞB 12×4 | 12 | 4 | 9,9 | 4200 | 7100 | 0,16 | 0,9 |
| ŞB 12×10 | 12 | 10 | 9,5 | 3200 | 5200 | 0,16 | 0,92 |
| ŞB 16×5 | 16 | 5 | 13,2 | 9400 | 17000 | 0,5 | 0,9 |
| ŞB 16×10 | 16 | 10 | 12,8 | 7300 | 12500 | 0,5 | 0,92 |
| ŞB 16×16 | 16 | 16 | 12,5 | 6400 | 10800 | 0,5 | 0,93 |
| ŞB 20×5 | 20 | 5 | 16,8 | 11500 | 23000 | 1,23 | 0,9 |
| ŞB 20×10 | 20 | 10 | 16,2 | 13000 | 25000 | 1,23 | 0,92 |
| ŞB 20×20 | 20 | 20 | 15,8 | 9600 | 17200 | 1,23 | 0,93 |
| ŞB 25×5 | 25 | 5 | 21,5 | 13500 | 31000 | 3 | 0,9 |
| ŞB 25×10 | 25 | 10 | 20,9 | 20500 | 42000 | 3 | 0,92 |
| ŞB 25×25 | 25 | 25 | 20,5 | 16000 | 28000 | 3 | 0,93 |
| ŞB 32×10 | 32 | 10 | 27,8 | 33000 | 75000 | 8,1 | 0,92 |
| ŞB 32×20 | 32 | 20 | 27 | 28000 | 58000 | 8,1 | 0,93 |
| ŞB 40×10 | 40 | 10 | 35,2 | 45000 | 112000 | 19,7 | 0,92 |
| ŞB 40×20 | 40 | 20 | 34,4 | 42000 | 98000 | 19,7 | 0,93 |

Coeficienții de rezemare pentru n_cr = f_n·d_r/L_c² · 10⁷ [rot/min] și F_k = f_k·d_r⁴/L_c² · 10⁴ [N] (d_r, L_c în mm):

| Rezemarea (motor – capăt opus) | f_n | f_k |
|---|---|---|
| încastrat – liber | 4,3 | 2,6 |
| rezemat – rezemat | 12,1 | 10,2 |
| încastrat – rezemat (uzual) | 18,9 | 20,4 |
| încastrat – încastrat | 27,4 | 40,6 |

### A6. Curele dințate AT10 (poliuretan cu cordaj de oțel) și roți

F_adm = forța admisibilă în ramura întinsă; c_sp = rigiditatea specifică a unei ramuri (rigiditatea ramurii de lungime L este c = c_sp/L); m' = masa pe metru. Roți disponibile: z = 20, 25, 32, 40, 50, 60 dinți (d_p = z·10/π mm). Randament 0,96. Pretensionare ≈ 1,5 × forța utilă.

| Tip | Lățime b [mm] | F_adm [N] | c_sp [10⁶ N] | m' [kg/m] |
|---|---|---|---|---|
| AT10-25 | 25 | 900 | 0,62 | 0,11 |
| AT10-32 | 32 | 1200 | 0,8 | 0,14 |
| AT10-50 | 50 | 1900 | 1,25 | 0,22 |
| AT10-75 | 75 | 2900 | 1,9 | 0,33 |

### A7. Cremalieră – pinion (modul m, oțel călit, clasa 6)

Pinioane: m2 z20 (d_p = 40 mm); m2 z25 (d_p = 50 mm); m3 z20 (d_p = 60 mm); m3 z25 (d_p = 75 mm); m4 z20 (d_p = 80 mm). Forța tangențială admisibilă: m2 → 2500 N; m3 → 5500 N; m4 → 9500 N. Randament 0,95; jocul se compensează cu pinion dublu pretensionat sau în software.

### A8. Servoconvertoare, seria SC

Control vectorial, bucle de curent/viteză/poziție, intrare encoder absolut, STO pe două canale (SIL 2 / PL d), EtherCAT. I_N = curent continuu, I_max = 3 × I_N timp de 3 s. Chopper de frânare intern cu rezistor intern de putere P_br; rezistor extern admis ≥ R_min. U_dc = tensiunea busului de curent continuu.

| Tip | Alimentare | I_N [A] | I_max [A] | P_motor,max [kW] | P_br intern [W] | R_min [Ω] | U_dc [V] |
|---|---|---|---|---|---|---|---|
| SC-230-1.5 | 1×230 V | 1,5 | 4,5 | 0,2 | 50 | 100 | 320 |
| SC-230-3 | 1×230 V | 3 | 9 | 0,4 | 60 | 60 | 320 |
| SC-230-6 | 1×230 V | 6 | 18 | 0,75 | 80 | 40 | 320 |
| SC-230-9 | 1×230 V | 9 | 27 | 1,5 | 100 | 30 | 320 |
| SC-400-3 | 3×400 V | 3 | 9 | 1 | 100 | 100 | 560 |
| SC-400-6 | 3×400 V | 6 | 18 | 2 | 150 | 60 | 560 |
| SC-400-9 | 3×400 V | 9 | 27 | 3 | 200 | 40 | 560 |
| SC-400-12 | 3×400 V | 12 | 36 | 4 | 250 | 33 | 560 |
| SC-400-18 | 3×400 V | 18 | 54 | 5,5 | 300 | 27 | 560 |
| SC-400-30 | 3×400 V | 30 | 90 | 11 | 500 | 18 | 560 |

### A9. Drivere pentru motoare pas cu pas, seria DM

Comandă impuls + sens, microstepping selectabil, limitare de curent, frecvența maximă a impulsurilor 200 kHz.

| Tip | Alimentare | I_max [A/fază] | Microstepping |
|---|---|---|---|
| DM-24-2.5 | 24 V | 2,5 | 1/1, 1/2, 1/4, 1/8, 1/16, 1/32 |
| DM-48-4 | 48 V | 4 | 1/1, 1/2, 1/4, 1/8, 1/16, 1/32, 1/64 |
| DM-48-6 | 48 V | 6 | 1/1, 1/2, 1/4, 1/8, 1/16, 1/32, 1/64 |
| DM-80-8 | 80 V | 8 | 1/1, 1/2, 1/4, 1/8, 1/16, 1/32, 1/64 |

### A10. Traductoare de poziție

| Tip | Felul | Poziții pe rotație | Observații |
|---|---|---|---|
| EI-2500 | incremental | 10 000 | 2500 imp/rot, ×4 = 10 000 poz/rot; necesită referențiere (homing) |
| EA-17 | absolut monotură | 131 072 | 131 072 poz/rot; nu necesită homing în cadrul unei ture |
| EA-20-12 | absolut multitură | 1 048 576 | 1 048 576 poz/rot × 4096 ture; poziția absolută a axei |
| EA-23-16 | absolut multitură | 8 388 608 | 8 388 608 poz/rot × 65 536 ture; clasa înaltă |

### A11. Coeficienți de frecare și randamente orientative

| Element | Valoare |
|---|---|
| coeficient de frecare, ghidaj liniar cu role/bile (profilat) | 0,005 |
| coeficient de frecare, ghidaj liniar cu role — cu etanșări, uns | 0,01 |
| coeficient de frecare, ghidaj cu alunecare (bronz/oțel, uns) | 0,1 |
| coeficient de frecare, ghidaj cu alunecare (PTFE/oțel) | 0,05 |
| coeficient de frecare, ghidaj cu alunecare (oțel/oțel, uscat) | 0,2 |
| randament, șurub cu bile | 0,9–0,95 |
| randament, șurub trapezoidal (bronz) | 0,3–0,45 |
| randament, reductor planetar 1 treaptă | 0,96–0,98 |
| randament, reductor planetar 2 trepte | 0,93–0,95 |
| randament, reductor armonic | 0,65–0,85 |
| randament, curea dințată | 0,95–0,98 |
| randament, cremalieră–pinion | 0,94–0,97 |
| randament, reductor melcat | 0,4–0,85 |

---

## Anexa B. Formularul proiectului

| Nr. | Mărimea | Formula | Unde |
|---|---|---|---|
| 1 | timpul ciclului | T_c = 4t_Z + 2max(t_θ, t_R) + 2t_p | (1.1) |
| 2 | profil trapezoidal 1/3 | v_max = 3S/(2t), a = 9S/(2t²), t_a = t/3 | (1.2) |
| 3 | timpul minim la accelerația admisă | t_min = √(9S/(2a_adm)) | (1.3) |
| 4 | axa rotativă | Ω_max = 3Δθ/(2t), ε = 9Δθ/(2t²), a_t = εR_max, a_c = Ω²_max R_max | §1.5 |
| 5 | timpul minim al rotației | t_min = max(√(9ΔθR_max/(2a_adm)), 1,5Δθ√(R_max/a_adm)) | (1.4) |
| 6 | turația | n = 60Ω/(2π) | §1.5 |
| 7 | masele stivuite | m_ΣZ = m_Z + m_R + m_g + m_p + m_cw, m_cw = α·m_mort | (2.1) |
| 8 | momentul de inerție la ieșirea axei rotative | J_out = J_0 + m_R r_R² + (m_g + m_p)R²_max | (2.2) |
| 9 | frecarea (axă orizontală) | F_f = μmg + F_0 | (2.3) |
| 10 | greutatea neechilibrată | F_G = (m_mort + m_p − m_cw)g | (2.4) |
| 11 | forța pe faze | F = sF_G + F_f ± ma | (2.5) |
| 12 | cuplul la ieșirea axei rotative | M_out = M_f0 ± J_out ε | (2.6) |
| 13 | raza de raportare | r_red = P/(2π) (șurub); d_p/(2i) (curea, cremalieră); 1/i (reductor) | (2.7), (2.11) |
| 14 | turația critică a șurubului | n_cr = f_n d_r/L_c² · 10⁷ | (2.8) |
| 15 | flambajul | F_k = f_k d_r⁴/L_c² · 10⁴ | §2.6.1 |
| 16 | durabilitatea șurubului | L_10 = (C_a/F_m)³ · 10⁶, L_10h = L_10/(60n_m) | (2.9) |
| 17 | sarcina medie cubică | F_m = (Σ|F_i|³n_i t_i/Σn_i t_i)^(1/3) | (2.10) |
| 18 | frecvența proprie a curelei | f_e = (1/2π)√(c_sp(1/L₁ + 1/L₂)/m) | §2.6.2 |
| 19 | jocul la prehensor | Δs_joc = (joc/60)(π/180)R_max | (2.12) |
| 20 | cuplul din forță | M_F = Fr_red/η (F > 0); M_F = Fr_red·η (F < 0) | (2.13) |
| 21 | inerția totală redusă | J_Σ = J_r + J_fr + J_red + (J_tr + J_c)/i² + mr²_tr/i² | (2.14) |
| 22 | accelerația motorului | ε_mot = a/r_red; ε_mot = εi | §2.7 |
| 23 | cuplul pe faze | M_i = M_F,i + J_rot·ε_mot,i, cu J_rot = J_r + J_fr + J_red + (J_tr + J_c)/i² | (2.15) |
| 24 | cuplul de menținere | M_hold = F_G r_red/η | (2.16) |
| 25 | cuplul echivalent | M_ech = √(ΣM_i² t_i/T_c) | (2.17) |
| 26 | verificările servomotorului | M_ech ≤ k_amb M_N; 1,2M_max ≤ M_max,mot; n ≤ n_N; J_ext/J_r ≤ 10; M_fr ≥ 1,5M_hold | §3.3 |
| 27 | verificările MPP | M_i ≤ 0,6M_pull-out(n_i); n ≤ 1000; J_ext/J_r ≤ 5; M_h ≥ 1,5M_hold | §3.4 |
| 28 | curentul convertorului | I_ech = M_ech/k_M ≤ I_N; 1,2M_max/k_M ≤ I_max | §4.3 |
| 29 | energia recuperată pe ciclu (ambele coborâri) | E_gen = (F_G,p + F_G,g)h_Z + (m_Σp + m_Σg)v²_max/2; P_br,med = E_gen/T_c; R ≤ U²_dc/P_gen,max | (4.1) |
| 30 | rezoluția | Δs_rez = (deplasare/rot)/N_poz ≤ Δs/5 | (4.2) |
| 31 | distanța de frânare | s_fr = v²_max/(2a) | §5.5 |

---

## Anexa C. Fișa de autoevaluare (înainte de predarea proiectului)

Bifați fiecare rând; evaluatorii vor verifica exact aceste puncte.

1. ☐ Caietul de sarcini (fișa individuală) este atașat și semnat; toate datele lui apar în capitolul 1.
2. ☐ Schema cinematică arată toate cele trei axe, masele și cursele; tabelul axelor spune ce poartă fiecare axă.
3. ☐ Ciclograma are scară de timp; T_c și productivitatea sunt calculate; θ și R se suprapun.
4. ☐ Pentru fiecare axă: v_max, a (sau Ω_max, ε), a_t și verificarea a ≤ a_adm; eventualele corecții de timp sunt explicate.
5. ☐ Masele în mișcare sunt stivuite corect (Z poartă R; X poartă Y și Z); contragreutatea este adunată la masa accelerată.
6. ☐ Forțele sunt calculate pe toate fazele (12 la Z, 6 la axele orizontale), cu semne, cu piesă și fără piesă.
7. ☐ Transmisia fiecărei axe este aleasă cu toate verificările (șurub: d₀n, n_cr, F_k, C_0a, L_10h; curea: F_adm, f_e; reductor: M_max, M_N, n_in, joc).
8. ☐ Jocul reductorului axei θ este calculat la prehensor și comparat cu Δs; măsura adoptată este scrisă.
9. ☐ Reducerea la motor folosește randamentul corect (împărțit la motor, înmulțit la frânare) și include J_r, J_fr, J_red, J_tr.
10. ☐ Diagrama de sarcină este desenată pentru fiecare axă, cu fazele de menținere la Z; M_ech este pătratic, pe întregul ciclu.
11. ☐ Tabelul candidaților de motor și cele cinci verificări (MPP: cele cinci verificări specifice) sunt prezentate pentru fiecare axă.
12. ☐ Motorul ales are J_r folosit în diagrama finală (iterația este închisă).
13. ☐ Servoconvertorul (driverul) fiecărei axe este ales pe I_ech și I_max, cu tensiunea corectă.
14. ☐ Rezistorul de frânare este verificat pentru axa Z (energie, putere medie, putere de vârf, R_min).
15. ☐ Traductorul fiecărei axe este ales; rezoluția este verificată; referențierea este descrisă.
16. ☐ Lista de aparate conține toate componentele și corespunde calculelor (aceleași tipuri, aceleași cifre).
17. ☐ Arhitectura de comandă, structura în cascadă și diagrama stărilor ciclului sunt prezentate; lista I/O este completă.
18. ☐ Protecțiile echipamentului și funcțiile de siguranță (oprire de urgență cat. 1, STO, frâna Z, limitatoare, gard/scanner, PL d cat. 3) sunt descrise cu standardele citate.
19. ☐ Concluziile conțin soluția finală cu cifre și criteriile decisive pe fiecare axă.
20. ☐ Notațiile, unitățile (spațiu, virgulă zecimală) și numerotarea formulelor/figurilor/tabelelor sunt uniforme.




