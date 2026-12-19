# PROIECT DE AN

**UNIVERSITATEA TEHNICĂ A MOLDOVEI**
**FACULTATEA ENERGETICĂ ȘI INGINERIE ELECTRICĂ**
**DEPARTAMENTUL INGINERIE ELECTRICĂ**

la disciplina „Acționarea electrică și automatizarea mecanismelor industriale tipice și a roboților"

**Tema:** Proiectarea acționării electrice și a sistemului de comandă ale unui robot industrial portal (X–Y–Z) cu trei axe pentru manipularea pieselor cu masa de 10 kg, în ciclul „ridică și așază"

**Varianta 0P — model rezolvat**

**NOTĂ EXPLICATIVĂ**

Programul de studii 0713.3 — Ingineria Sistemelor Electromecanice
Unitatea de curs S1 07A149 · Ciclul I — licență

Elaborat: _____ st. gr. _____
Verificat: _____ ȚURCANU Adrian, lect. univ., dr.

*Model elaborat de lect. univ., dr. Adrian ȚURCANU*

**CHIȘINĂU, 2026**

---

## Cuprins

---

## Sarcina proiectului (fișa individuală, varianta-model V0P)

**Tema:** Proiectarea acționării electrice și a sistemului de comandă ale unui robot industrial portal (X-Y-Z) cu trei axe pentru manipularea pieselor cu masa de 10 kg, în ciclul „ridică și așază", conform părții comune a caietului de sarcini.

| Mărimea | Simbol | Valoarea |
|---|---|---|
| masa piesei | m_p | 10 kg |
| masa prehensorului | m_g | 3 kg |
| Axa X — cursa / timpul mișcării | S_X / t_X | 1,8 m / 2,2 s |
| masa căruciorului X (cu grinda Y) | m_X | 70 kg |
| transmisia axei X | — | curea dințată (CD) cu reductor |
| rezistența constantă pe axa X | F_0X | 60 N |
| Axa Y — cursa / timpul mișcării | S_Y / t_Y | 0,9 m / 1,3 s |
| masa căruciorului Y | m_Y | 22 kg |
| transmisia axei Y | — | șurub cu bile (ȘB) |
| rezistența constantă pe axa Y | F_0Y | 30 N |
| Axa Z — cursa / timpul mișcării | h_Z / t_Z | 0,35 m / 0,8 s |
| masa saniei verticale | m_Z | 18 kg |
| gradul de echilibrare | α | 0,5 (contragreutate parțială) |
| transmisia axei Z | — | șurub cu bile (ȘB) |
| rezistența constantă pe axa Z | F_0Z | 35 N |
| coeficientul de frecare al ghidajelor | μ | 0,01 |
| pauza de prindere / eliberare | t_p | 0,5 s |
| accelerația admisă la prehensor | a_adm | 4 m/s² |
| repetabilitatea de poziționare la prehensor | ±Δs | ±0,15 mm |
| durata de viață cerută transmisiilor | L_h | 20 000 h |
| temperatura maximă a mediului | T_amb | 25 °C |
| alimentarea | — | 3 × 400 V, 50 Hz |
| tipul acționării | — | servomotoare MSMP cu servoconvertoare |

## Introducere

Robotul portal proiectat deservește o linie de paletizare: preia cutii de 10 kg de pe un conveior (punctul A) și le așază pe o paletă (punctul B) aflată la 1,8 m pe direcția X și la 0,9 m pe direcția Y, la aceeași înălțime. Cerința tehnologului este de cel puțin 400 de cutii pe oră, cu o repetabilitate de poziționare de ±0,15 mm, în două schimburi, de la rețeaua trifazată a halei. Față de robotul cilindric din exemplul nr. 1, portalul are trei axe de translație, dintre care una lungă (X, cu curea dințată și reductor) și una verticală echilibrată parțial cu contragreutate: două situații pe care exemplul nr. 1 nu le acoperă și care apar la variantele 11–20.

Nota explicativă urmează cele șase capitole din Îndrumar; componentele sunt alese din catalogul didactic (anexa A a Îndrumarului); notațiile sunt cele din anexa A5 a suportului de curs.

---

## 1. Analiza robotului și a procesului tehnologic

### 1.1. Structura robotului și lanțul cinematic al axelor

Robotul are configurație carteziană de tip portal (fig. 1.1): pe două șine paralele fixate pe stâlpi se deplasează căruciorul X, care poartă grinda transversală Y; pe grindă se deplasează căruciorul Y, care poartă axa verticală Z cu prehensorul. Spațiul de lucru este un paralelipiped de 1,8 × 0,9 × 0,35 m. Prehensorul este cu vacuum, pentru cutii de carton, cu senzor de vacuum („piesă prinsă").

**Figura 1.1.** Schema cinematică a robotului portal.

Lanțurile cinematice: axa X — servomotor → reductor planetar → roată dințată → curea dințată AT10 fixată de cărucior (cursă lungă, unde șurubul cu bile ar intra în rezonanță); axa Y — servomotor → cuplă → șurub cu bile → piuliță → cărucior; axa Z — servomotor cu frână → cuplă → șurub cu bile (motorul sus) → sanie, cu contragreutate pe rolă care echilibrează jumătate din masa moartă. Stivuirea axelor (tabelul 1.1): Z mișcă sania, prehensorul, piesa și contragreutatea; Y mișcă în plus căruciorul Y; X mișcă totul, inclusiv grinda.

**Tabelul 1.1.** Axele robotului.

| Axa | Mișcarea | Cursa | Transmisia | Masele în mișcare |
|---|---|---|---|---|
| Z | translație verticală | 0,35 m | șurub cu bile + contragreutate (α = 0,5) | sanie (18 kg) + prehensor (3 kg) + piesă (10 kg) + contragreutate |
| Y | translație transversală | 0,9 m | șurub cu bile | căruciorul Y (22 kg) + axa Z completă |
| X | translație longitudinală | 1,8 m | curea dințată + reductor | căruciorul X cu grinda (70 kg) + axele Y și Z |

### 1.2. Ciclul de lucru, ciclograma și productivitatea

Ciclul (fig. 1.2): coborârea Z (gol) la A; prindere (0,5 s); ridicare cu piesă; deplasarea simultană X (1,8 m în 2,2 s) și Y (0,9 m în 1,3 s) spre B — durata deplasării este timpul cel mai lung, 2,2 s, axa Y terminând cu 0,9 s mai devreme; coborârea B; eliberare (0,5 s); ridicare în gol; întoarcere simultană X–Y.

**Figura 1.2.** Ciclograma robotului portal.

Timpul ciclului, conform (1.1) din Îndrumar, scrisă pentru portal cu t_X și t_Y în locul lui t_θ și t_Z:

$$T_c = 4t_Z + 2\max(t_X, t_Y) + 2t_p = 4\cdot 0{,}8 + 2\cdot\max(2{,}2;\ 1{,}3) + 2\cdot 0{,}5 = 8{,}6\ s$$

unde: t_Z = 0,8 s — timpul unei mișcări a axei Z, care se repetă de patru ori pe ciclu (fișa individuală); t_X = 2,2 s — timpul mișcării axei X (fișa individuală); t_Y = 1,3 s — timpul mișcării axei Y (fișa individuală); dintre cele două se ia cel mai lung, pentru că axele pornesc împreună și deplasarea durează cât axa mai lentă; t_p = 0,5 s — pauza de prindere, respectiv de eliberare (fișa individuală).

Productivitatea:

$$N = 3600/T_c = 3600/8{,}6 = 419\ cicluri/h$$

unde: 3600 — numărul de secunde dintr-o oră; T_c = 8,6 s — timpul ciclului (§1.2). Rezultatul este peste cerința tehnologului de 400 cutii/h ✓.

Din ciclogramă rezultă și timpii de staționare ai axei Z, în care motorul ei ține greutatea neechilibrată. Cu piesă — transportul și eliberarea:

$$t_{h o,p} = max(t_X, t_Y) + t_p = 2{,}2 + 0{,}5 = 2{,}7\ s$$

Fără piesă — întoarcerea și prinderea:

$$t_{h o,g} = max(t_X, t_Y) + t_p = 2{,}2 + 0{,}5 = 2{,}7\ s$$

unde: max(t_X, t_Y) = 2,2 s — durata deplasării A–B, dată de axa mai lentă, X (fișa individuală); t_p = 0,5 s — pauza de prindere/eliberare (fișa individuală). Cele două durate intră în fazele de menținere ale diagramei de sarcină a axei Z (§2.6).

### 1.3. Cerințele față de acționarea electrică și sistemul de comandă

*Mișcare:* profil trapezoidal cu treimi egale; accelerația la prehensor ≤ 4 m/s² (cutia ținută cu vacuum alunecă la accelerații mari); cursa lungă a axei X cere o transmisie rigidă la torsiune, dar fără șurub (rezonanță la 2 m). *Precizie:* ±0,15 mm; rezoluție ≤ 0,03 mm; jocul reductorului axei X se vede direct la prehensor (nu se amplifică cu o rază, ca la robotul cilindric, dar se adună cu elasticitatea curelei). *Regim:* cicluri de 8,6 s, continuu, două schimburi; 20 000 h pentru transmisii; 25 °C, IP54. *Alimentare:* 3 × 400 V. *Comandă:* trei axe coordonate (X și Y simultan), controler de mișcare cu magistrală de timp real, interfață cu conveiorul (piesă în A) și cu sistemul de paletizare (poziția B variabilă de la o cutie la alta — parametru al ciclului). *Siguranță:* oprire de urgență de categoria 1, STO, menținerea axei Z la căderea de tensiune (contragreutatea echilibrează doar jumătate din masa moartă, deci frâna rămâne obligatorie), limitarea cursei pe două trepte, gard cu scanner la zona conveiorului, PL d cat. 3.

### 1.4. Cinematica axelor

Toate cele trei axe sunt de translație, deci pentru profilul trapezoidal cu t_a = t_c = t_d = t/3 viteza maximă și accelerația fiecărei axe se calculează cu (1.2) din Îndrumar, iar verificarea la accelerația admisă și timpul minim cu (1.3). Accelerațiile sunt scrise cu trei zecimale, pentru că intră în forțele dinamice din §2.3 și în accelerațiile unghiulare din §2.5; în tabelul 1.2 apar rotunjite la două.

**Axa Z.** Timpul de accelerare:

$$t_a = \frac{t}{3} = \frac{0{,}8}{3} = 0{,}267\ s$$

Viteza maximă:

$$v_{max} = \frac{3S}{2t} = \frac{3\cdot 0{,}35}{2\cdot 0{,}8} = 0{,}656\ m/s$$

Accelerația:

$$a = \frac{9S}{2t^2} = \frac{9\cdot 0{,}35}{2\cdot 0{,}8^2} = 2{,}461\ m/s^2$$

unde: S = h_Z = 0,35 m — cursa axei Z (fișa individuală); t = t_Z = 0,8 s — timpul mișcării axei Z (fișa individuală). Verificarea: a = 2,46 m/s² ≤ a_adm = 4 m/s² ✓. Timpul minim al mișcării la accelerația admisă, cu (1.3):

$$t_{min} = \sqrt{\frac{9S}{2a_{adm}}} = \sqrt{\frac{9\cdot 0{,}35}{2\cdot 4}} = 0{,}63\ s$$

unde: S = 0,35 m — cursa axei Z (fișa individuală); a_adm = 4 m/s² — accelerația admisă la prehensor (fișa individuală). Timpul din fișă, 0,8 s, este peste t_min, deci se păstrează.

**Axa Y.** Cu aceleași relații:

$$t_a = \frac{t}{3} = \frac{1{,}3}{3} = 0{,}433\ s$$

$$v_{max} = \frac{3S}{2t} = \frac{3\cdot 0{,}9}{2\cdot 1{,}3} = 1{,}038\ m/s$$

$$a = \frac{9S}{2t^2} = \frac{9\cdot 0{,}9}{2\cdot 1{,}3^2} = 2{,}396\ m/s^2$$

$$t_{min} = \sqrt{\frac{9S}{2a_{adm}}} = \sqrt{\frac{9\cdot 0{,}9}{2\cdot 4}} = 1{,}01\ s$$

unde: S = S_Y = 0,9 m — cursa axei Y (fișa individuală); t = t_Y = 1,3 s — timpul mișcării axei Y (fișa individuală); a_adm = 4 m/s² (fișa individuală). Verificarea: a = 2,40 m/s² ≤ 4 m/s² ✓; timpul din fișă, 1,3 s, este peste t_min = 1,01 s.

**Axa X.** Cu aceleași relații:

$$t_a = \frac{t}{3} = \frac{2{,}2}{3} = 0{,}733\ s$$

$$v_{max} = \frac{3S}{2t} = \frac{3\cdot 1{,}8}{2\cdot 2{,}2} = 1{,}227\ m/s$$

$$a = \frac{9S}{2t^2} = \frac{9\cdot 1{,}8}{2\cdot 2{,}2^2} = 1{,}674\ m/s^2$$

$$t_{min} = \sqrt{\frac{9S}{2a_{adm}}} = \sqrt{\frac{9\cdot 1{,}8}{2\cdot 4}} = 1{,}42\ s$$

unde: S = S_X = 1,8 m — cursa axei X (fișa individuală); t = t_X = 2,2 s — timpul mișcării axei X (fișa individuală); a_adm = 4 m/s² (fișa individuală). Verificarea: a = 1,67 m/s² ≤ 4 m/s² ✓; timpul din fișă, 2,2 s, este peste t_min = 1,42 s — axa X are cea mai mare rezervă la accelerație, dar și cursa cea mai lungă, de aceea tot ea dă durata deplasării.

**Tabelul 1.2.** Cinematica axelor.

| Axa | S [m] | t [s] | t_a [s] | v_max [m/s] | a [m/s²] | t_min [s] | a ≤ a_adm |
|---|---|---|---|---|---|---|---|
| Z | 0,35 | 0,8 | 0,267 | 0,656 | 2,46 | 0,63 | ✓ |
| Y | 0,9 | 1,3 | 0,433 | 1,038 | 2,40 | 1,01 | ✓ |
| X | 1,8 | 2,2 | 0,733 | 1,227 | 1,67 | 1,42 | ✓ |

Caietul cere verificarea pe componente; ca informație suplimentară, rezultanta celor două accelerații simultane și perpendiculară din deplasarea X–Y:

$$a = \sqrt{a_X^2 + a_Y^2} = \sqrt{1{,}67^2 + 2{,}40^2} = 2{,}92\ m/s^2$$

unde: a_X = 1,67 m/s² și a_Y = 2,40 m/s² — accelerațiile celor două axe orizontale, care accelerează în același moment (calculate mai sus). Rezultanta rămâne și ea sub 4 m/s² ✓ — la robotul cilindric verificarea corespunzătoare este cea a accelerației centripete, care aici nu apare (nu există rotație).

---

## 2. Sarcinile și diagramele de sarcină

### 2.1. Masele în mișcare

Masele se stivuiesc conform (2.1) din Îndrumar, de la organul de lucru spre bază; la portal axa Z nu poartă niciun braț, deci termenul m_b lipsește, iar în locul lui apare contragreutatea, care se mișcă odată cu sania.

*Axa Z* ridică sania cu prehensorul și, la dus, piesa; contragreutatea coboară când sania urcă, dar este accelerată cu aceeași accelerație, deci intră în masa în mișcare. Masa moartă (toată masa mobilă a axei, fără piesă):

$$m_{mort} = m_Z + m_g = 18 + 3 = 21\ kg$$

Contragreutatea, cu gradul de echilibrare din fișă:

$$m_{cw} = \alpha\, m_{mort} = 0{,}5\cdot 21 = 10{,}5\ kg$$

Masa totală pusă în mișcare, în gol:

$$m_{\Sigma Z} = m_Z + m_g + m_{cw} = 18 + 3 + 10{,}5 = 31{,}5\ kg$$

Cu piesă:

$$m_{\Sigma Z} = m_Z + m_g + m_p + m_{cw} = 18 + 3 + 10 + 10{,}5 = 41{,}5\ kg$$

unde: m_Z = 18 kg — masa saniei verticale, cu piulița și ghidajele ei (fișa individuală); m_g = 3 kg — masa prehensorului cu vacuum (fișa individuală); α = 0,5 — gradul de echilibrare: contragreutate parțială (fișa individuală); m_cw = 10,5 kg — masa contragreutății (calculată mai sus); m_p = 10 kg — masa piesei (fișa individuală).

*Axa Y* deplasează căruciorul Y și tot ce este pe el. Rola contragreutății este montată pe corpul axei Z, adică pe căruciorul Y, deci contragreutatea se deplasează și pe Y și pe X — o adăugăm. În gol:

$$m_{\Sigma Y} = m_Y + m_Z + m_g + m_{cw} = 22 + 18 + 3 + 10{,}5 = 53{,}5\ kg$$

Cu piesă:

$$m_{\Sigma Y} = m_Y + m_Z + m_g + m_p + m_{cw} = 22 + 18 + 3 + 10 + 10{,}5 = 63{,}5\ kg$$

unde: m_Y = 22 kg — masa căruciorului Y, cu motorul și șurubul axei Z (fișa individuală); m_Z = 18 kg, m_g = 3 kg, m_p = 10 kg — ca la axa Z (fișa individuală); m_cw = 10,5 kg — contragreutatea (calculată mai sus).

*Axa X* mișcă totul, inclusiv grinda. În gol:

$$m_{\Sigma X} = m_X + m_{\Sigma Y} = 70 + 53{,}5 = 123{,}5\ kg$$

Cu piesă:

$$m_{\Sigma X} = m_X + m_{\Sigma Y} = 70 + 63{,}5 = 133{,}5\ kg$$

unde: m_X = 70 kg — masa căruciorului X împreună cu grinda Y (fișa individuală); m_ΣY = 53,5 kg în gol, 63,5 kg cu piesă — masa în mișcare a axei Y (calculată mai sus).

Contragreutatea reprezintă 8 % din masa axei X (10,5 din 133,5 kg) și 17 % din masa axei Y (10,5 din 63,5 kg) — o „taxă" pe care o plătesc axele orizontale pentru ușurarea axei verticale; alternativa constructivă fără masă suplimentară este echilibrarea pneumatică (cilindru cu presiune constantă), pe care o discutăm în concluzii.

### 2.2. Forțele statice

*Axa Z (verticală):* greutatea neechilibrată, cu (2.4) din Îndrumar — contragreutatea se scade, pentru că trage în sus tot timpul, indiferent de sensul mișcării. Cu piesă:

$$F_G = (m_{mort} + m_p - m_{cw})\,g = (21 + 10 - 10{,}5)\cdot 9{,}81 = 201{,}1\ N$$

În gol (m_p = 0):

$$F_G = (m_{mort} + m_p - m_{cw})\,g = (21 + 0 - 10{,}5)\cdot 9{,}81 = 103{,}0\ N$$

unde: m_mort = 21 kg — masa moartă a axei Z (§2.1); m_p = 10 kg — masa piesei (fișa individuală); m_cw = 10,5 kg — masa contragreutății (§2.1); g = 9,81 m/s² — accelerația gravitațională (constantă fizică). Frecarea axei verticale este rezistența constantă dată direct în fișă, F_f = F_0Z = 35 N, pentru că sarcina normală pe ghidajele verticale nu este greutatea, ci reacțiunile din momentul de răsturnare. Pentru comparație, fără contragreutate (m_cw = 0) greutatea neechilibrată cu piesă ar fi:

$$F_G = (m_{mort} + m_p - m_{cw})\,g = (21 + 10 - 0)\cdot 9{,}81 = 304{,}1\ N$$

Contragreutatea a redus deci greutatea neechilibrată cu 103 N (de la 304 la 201 N cu piesă), adică exact cu greutatea ei, m_cw·g.

*Axa Y (orizontală):* singura forță statică este frecarea, cu (2.3) din Îndrumar. În gol:

$$F_f = \mu\, m_{\Sigma Y}\, g + F_{0Y} = 0{,}01\cdot 53{,}5\cdot 9{,}81 + 30 = 35{,}2\ N$$

Cu piesă:

$$F_f = \mu\, m_{\Sigma Y}\, g + F_{0Y} = 0{,}01\cdot 63{,}5\cdot 9{,}81 + 30 = 36{,}2\ N$$

*Axa X*, cu aceeași relație. În gol:

$$F_f = \mu\, m_{\Sigma X}\, g + F_{0X} = 0{,}01\cdot 123{,}5\cdot 9{,}81 + 60 = 72{,}1\ N$$

Cu piesă:

$$F_f = \mu\, m_{\Sigma X}\, g + F_{0X} = 0{,}01\cdot 133{,}5\cdot 9{,}81 + 60 = 73{,}1\ N$$

unde: μ = 0,01 — coeficientul de frecare al ghidajelor liniare cu role, cu etanșări (fișa individuală; tabelul A.11); m_ΣY = 53,5 kg în gol, 63,5 kg cu piesă — masa în mișcare a axei Y (§2.1); m_ΣX = 123,5 kg în gol, 133,5 kg cu piesă — masa în mișcare a axei X (§2.1); g = 9,81 m/s² (constantă fizică); F_0Y = 30 N și F_0X = 60 N — rezistențele constante ale etanșărilor și ale lanțurilor portcablu (fișa individuală); pe X rezistența constantă este dublă față de Y, pentru că lanțul portcablu al axei lungi este mai greu și poartă și cablurile axelor Y și Z. Frecarea ghidajelor este de numai 5–13 N, cam o cincime din rezistența constantă; la o axă orizontală de portal forța o dă accelerația, nu frecarea. Forțele tehnologice sunt nule: robotul doar manipulează.

### 2.3. Forțele dinamice și forțele pe fazele ciclului

Forța dinamică este masa în mișcare înmulțită cu accelerația din §1.4, F_din = m_Σ·a, calculată cu piesă și fără piesă; accelerațiile intră cu trei zecimale (§1.4), de aceea ultima zecimală a produselor poate diferi cu 0,1 N față de produsul valorilor rotunjite din tabelul 1.2. Axa Z, în gol și cu piesă:

$$F_{din} = m_{\Sigma Z}\, a = 31{,}5\cdot 2{,}461 = 77{,}5\ N$$

$$F_{din} = m_{\Sigma Z}\, a = 41{,}5\cdot 2{,}461 = 102{,}1\ N$$

Axa Y, în gol și cu piesă:

$$F_{din} = m_{\Sigma Y}\, a = 53{,}5\cdot 2{,}396 = 128{,}2\ N$$

$$F_{din} = m_{\Sigma Y}\, a = 63{,}5\cdot 2{,}396 = 152{,}2\ N$$

Axa X, în gol și cu piesă:

$$F_{din} = m_{\Sigma X}\, a = 123{,}5\cdot 1{,}674 = 206{,}7\ N$$

$$F_{din} = m_{\Sigma X}\, a = 133{,}5\cdot 1{,}674 = 223{,}4\ N$$

unde: m_ΣZ = 31,5 kg în gol, 41,5 kg cu piesă; m_ΣY = 53,5 kg în gol, 63,5 kg cu piesă; m_ΣX = 123,5 kg în gol, 133,5 kg cu piesă — masele în mișcare ale axelor (§2.1); a = 2,461 m/s² pe axa Z, 2,396 m/s² pe axa Y, 1,674 m/s² pe axa X — accelerația profilului (§1.4). Pe axa Z contragreutatea intră în masa accelerată, deci forța dinamică în gol (77,5 N) este cu 50 % mai mare decât ar fi fără ea (21 · 2,461 = 51,7 N).

Forța pe care o dezvoltă motorul în sensul mișcării în fiecare fază se scrie cu (2.5) din Îndrumar, F = sF_G + F_f ± F_din, cu s = +1 la urcare, −1 la coborâre, 0 la axele orizontale. Faza de vârf a axei Z — accelerarea la ridicarea cu piesă:

$$F = s\,F_G + F_f + F_{din} = (+1)\cdot 201{,}1 + 35 + 102{,}1 = 338{,}2\ N$$

Faza cea mai încărcată în regim de generator — frânarea la coborârea cu piesă:

$$F = s\,F_G + F_f - F_{din} = (-1)\cdot 201{,}1 + 35 - 102{,}1 = -268{,}2\ N$$

Prima fază a ciclului — accelerarea la coborârea în gol:

$$F = s\,F_G + F_f + F_{din} = (-1)\cdot 103{,}0 + 35 + 77{,}5 = +9{,}5\ N$$

unde: s = +1 la ridicare, −1 la coborâre — semnul greutății față de sensul mișcării (relația (2.5) din Îndrumar); F_G = 201,1 N cu piesă, 103,0 N în gol — greutatea neechilibrată (§2.2); F_f = 35 N — rezistența constantă a axei Z, care se opune în orice sens (§2.2); F_din = 102,1 N cu piesă, 77,5 N în gol — forța dinamică, cu plus la accelerare și cu minus la frânare (calculată mai sus). Celelalte nouă faze ale axei Z se calculează identic; rezultatele sunt în tabelul 2.1. Forțele negative înseamnă regim de frânare (generator).

**Tabelul 2.1.** Forțele pe fazele ciclului, axa Z (porțiuni de 0,267 s). F_max = 338,2 N.

| Mișcarea | Porțiunea | sF_G [N] | F_f [N] | ±F_din [N] | F [N] |
|---|---|---|---|---|---|
| coborâre gol | accelerare | −103,0 | 35 | +77,5 | +9,5 |
| | mers uniform | −103,0 | 35 | 0 | −68,0 |
| | frânare | −103,0 | 35 | −77,5 | −145,5 |
| ridicare cu piesă | accelerare | +201,1 | 35 | +102,1 | +338,2 |
| | mers uniform | +201,1 | 35 | 0 | +236,1 |
| | frânare | +201,1 | 35 | −102,1 | +134,0 |
| coborâre cu piesă | accelerare | −201,1 | 35 | +102,1 | −64,0 |
| | mers uniform | −201,1 | 35 | 0 | −166,1 |
| | frânare | −201,1 | 35 | −102,1 | −268,2 |
| ridicare gol | accelerare | +103,0 | 35 | +77,5 | +215,5 |
| | mers uniform | +103,0 | 35 | 0 | +138,0 |
| | frânare | +103,0 | 35 | −77,5 | +60,5 |

Prima linie merită o privire: la coborârea în gol, în accelerare, forța este pozitivă, pentru că greutatea neechilibrată (103 N) nu ajunge să învingă frecarea și să accelereze sania împreună cu contragreutatea, deci motorul trebuie să împingă în jos. Este efectul tipic al contragreutății la cicluri rapide: scade forța statică, dar masa accelerată crește.

Axele orizontale (s = 0). Axa Y, faza de vârf — accelerarea deplasării cu piesă:

$$F = s\,F_G + F_f + F_{din} = 0 + 36{,}2 + 152{,}2 = 188{,}4\ N$$

Axa X, faza de vârf — accelerarea deplasării cu piesă:

$$F = s\,F_G + F_f + F_{din} = 0 + 73{,}1 + 223{,}4 = 296{,}5\ N$$

unde: s = 0 — axe orizontale, greutatea nu lucrează în sensul mișcării; F_f = 36,2 N pe Y, 73,1 N pe X — frecarea cu piesă (§2.2); F_din = 152,2 N pe Y, 223,4 N pe X — forța dinamică cu piesă (calculată mai sus). Celelalte cinci faze ale fiecărei axe, cu F_f = 35,2 N și F_din = 128,2 N (Y), respectiv 72,1 N și 206,7 N (X) în gol, sunt în tabelul 2.2. Pe axa X forța de accelerare este de trei ori frecarea; pe Y, de patru ori — axele orizontale ale portalului sunt „axe de accelerare", nu de frecare.

**Tabelul 2.2.** Forțele pe fazele ciclului, axele Y (porțiuni de 0,433 s) și X (porțiuni de 0,733 s).

| Axa | Mișcarea | Porțiunea | F_f [N] | ±F_din [N] | F [N] |
|---|---|---|---|---|---|
| Y | deplasare cu piesă | accelerare | 36,2 | +152,2 | +188,4 |
| | | mers uniform | 36,2 | 0 | +36,2 |
| | | frânare | 36,2 | −152,2 | −115,9 |
| | întoarcere gol | accelerare | 35,2 | +128,2 | +163,5 |
| | | mers uniform | 35,2 | 0 | +35,2 |
| | | frânare | 35,2 | −128,2 | −93,0 |
| X | deplasare cu piesă | accelerare | 73,1 | +223,4 | +296,5 |
| | | mers uniform | 73,1 | 0 | +73,1 |
| | | frânare | 73,1 | −223,4 | −150,3 |
| | întoarcere gol | accelerare | 72,1 | +206,7 | +278,8 |
| | | mers uniform | 72,1 | 0 | +72,1 |
| | | frânare | 72,1 | −206,7 | −134,6 |

### 2.4. Alegerea și verificarea transmisiilor

#### 2.4.1. Axa Z — șurub cu bile

**Pasul.** Turația admisă a șurubului este limitată de turația nominală a familiei de servomotoare, cu rezerva de 5 % pentru regulatorul de poziție:

$$0{,}95\,n_N = 0{,}95\cdot 3000 = 2850\ rot/min$$

unde: n_N = 3000 rot/min — turația nominală a servomotoarelor seriei SM (tabelul A.1). Turația șurubului la viteza maximă, n_s = 60·v_max/P (Îndrumar, pasul 2.5), pentru primii doi pași din catalog:

$$n_s = \frac{60\,v_{max}}{P} = \frac{60\cdot 0{,}65625}{0{,}010} = 3937\ rot/min$$

$$n_s = \frac{60\,v_{max}}{P} = \frac{60\cdot 0{,}65625}{0{,}016} = 2461\ rot/min$$

unde: v_max = 0,65625 m/s — viteza maximă a axei Z (§1.4; valoarea nerotunjită, 3 · 0,35/1,6, pentru că turația se folosește mai departe cu patru cifre); P = 0,010 m, respectiv 0,016 m — pasul șurubului, în metri (tabelul A.5). Pasul de 10 mm cere 3937 rot/min, peste limita de 2850 ✗; pasul de 16 mm dă 2461 rot/min ✓. Alegem deci pasul de 16 mm, cel mai mic care ține motorul sub turația nominală (Îndrumar, pasul 2.5). Raza de raportare, cu (2.7):

$$r_{red} = \frac{P}{2\pi} = \frac{0{,}016}{2\pi} = 2{,}546\cdot 10^{-3}\ m$$

unde: P = 0,016 m — pasul șurubului ales (tabelul A.5). Lungimea șurubului și distanța dintre lagăre, cu regula din pasul 2.5 al Îndrumarului (cursa plus piulița, cursele de siguranță și lagărele):

$$L = S + 0{,}15 = 0{,}35 + 0{,}15 = 0{,}5\ m$$

$$L_c = S + 0{,}10 = 0{,}35 + 0{,}10 = 0{,}45\ m$$

unde: S = h_Z = 0,35 m — cursa axei Z (fișa individuală); 0,15 m și 0,10 m — adaosurile pentru piuliță, cursele de siguranță și lagăre (Îndrumar, pasul 2.5). Rezemarea: încastrat-rezemat (lagăr fix la motor, sus, lagăr liber la capătul de jos). Șurubul ȘB 16×16 (tabelul A.5): d₀ = 16 mm, d_r = 12,5 mm, C_a = 6400 N, C_0a = 10 800 N, J' = 0,5·10⁻⁴ kg·m²/m, η = 0,93.

**Verificările** (Îndrumar, pasul 2.5, cu (2.8)–(2.10)). Valoarea d₀n:

$$d_0 n_s = 16\cdot 2461 = 39\,376\ mm\cdot rot/min$$

unde: d₀ = 16 mm — diametrul nominal (tabelul A.5); n_s = 2461 rot/min — turația șurubului (calculată mai sus); limita este 70 000 ✓. Turația critică, cu (2.8):

$$n_{cr} = f_n\frac{d_r}{L_c^2}\cdot 10^7 = 18{,}9\cdot\frac{12{,}5}{450^2}\cdot 10^7 = 11\,667\ rot/min$$

unde: f_n = 18,9 — coeficientul de rezemare pentru încastrat-rezemat (tabelul A.5); d_r = 12,5 mm — diametrul la fundul filetului (tabelul A.5); L_c = 450 mm — distanța dintre lagăre, în milimetri (calculată mai sus). Turația admisă:

$$0{,}8\,n_{cr} = 0{,}8\cdot 11\,667 = 9334\ rot/min$$

unde: 0,8 — coeficientul de siguranță față de rezonanța de încovoiere (Îndrumar, pasul 2.5); n_cr = 11 667 rot/min (calculată mai sus); condiția n_s = 2461 ≤ 9334 rot/min ✓. Flambajul:

$$F_k = f_k\frac{d_r^4}{L_c^2}\cdot 10^4 = 20{,}4\cdot\frac{12{,}5^4}{450^2}\cdot 10^4 = 24\,595\ N$$

unde: f_k = 20,4 — coeficientul de flambaj pentru încastrat-rezemat (tabelul A.5); d_r = 12,5 mm și L_c = 450 mm — ca mai sus. Forța admisă la flambaj:

$$0{,}5\,F_k = 0{,}5\cdot 24\,595 = 12\,298\ N$$

unde: 0,5 — coeficientul de siguranță la flambaj (Îndrumar, pasul 2.5); F_k = 24 595 N (calculată mai sus); condiția F_max = 338,2 N (tabelul 2.1) ≤ 12 298 N ✓ (șurubul vertical cu motorul sus lucrează de fapt întins, dar verificarea se face oricum). Sarcina statică admisă:

$$\frac{C_{0a}}{2} = \frac{10\,800}{2} = 5400\ N$$

unde: C_0a = 10 800 N — capacitatea de încărcare statică (tabelul A.5); 2 — coeficientul de siguranță static (Îndrumar, pasul 2.5); condiția F_max = 338,2 N ≤ 5400 N ✓.

**Durabilitatea**, cu (2.10) și (2.9). Turația medie pe ciclu, cu cele 12 porțiuni ale celor patru mișcări și cu staționările incluse în T_c:

$$n_m = \frac{\sum n_i t_i}{T_c} = \frac{4\cdot(1230 + 2461 + 1230)\cdot 0{,}2667}{8{,}6} = 610{,}4\ rot/min$$

unde: n_i = 1230 rot/min pe porțiunile de accelerare și de frânare (jumătate din n_s = 2461 rot/min, viteza medie a rampei) și 2461 rot/min la mers uniform; t_i = 0,2667 s — durata fiecărei porțiuni, t_Z/3 (§1.4); factorul 4 — cele patru mișcări ale axei Z pe ciclu (§1.2); T_c = 8,6 s — timpul ciclului, cu cele 5,4 s de staționare (§1.2). Sarcina medie cubică, cu forțele din tabelul 2.1 (în ordinea rândurilor) și turațiile de mai sus:

$$F_m = \left(\frac{\sum|F_i|^3 n_i t_i}{\sum n_i t_i}\right)^{1/3} = 193{,}2\ N$$

unde: |F_i| — forța din fiecare porțiune, în valoare absolută (tabelul 2.1); n_i și t_i — turația medie și durata porțiunii (ca la n_m). Durabilitatea în rotații și în ore, cu (2.9):

$$L_{10} = \left(\frac{C_a}{F_m}\right)^3\cdot 10^6 = \left(\frac{6400}{193{,}2}\right)^3\cdot 10^6 = 3{,}64\cdot 10^{10}\ rotatii$$

$$L_{10h} = \frac{L_{10}}{60\,n_m} = \frac{3{,}64\cdot 10^{10}}{60\cdot 610{,}4} = 9{,}9\cdot 10^5\ h$$

unde: C_a = 6400 N — capacitatea de încărcare dinamică (tabelul A.5); F_m = 193,2 N — sarcina medie cubică (calculată mai sus); n_m = 610,4 rot/min — turația medie pe ciclu (calculată mai sus). Condiția: L_10h ≈ 10⁶ h ≥ L_h = 20 000 h (fișa individuală) ✓. Toate cele cinci verificări trec cu rezervă mare: la o axă scurtă și ușurată de contragreutate, șurubul de 16 mm este ales de pas (turație), nu de rezistență.

**Inerțiile** care se vor reduce la arborele motorului (§2.5). Șurubul, ca cilindru plin de oțel:

$$J_s = J' L = 0{,}5\cdot 10^{-4}\cdot 0{,}5 = 0{,}25\cdot 10^{-4}\ kg\cdot m^2$$

unde: J' = 0,5·10⁻⁴ kg·m²/m — momentul de inerție pe metru de lungime al șurubului de 16 mm (tabelul A.5); L = 0,5 m — lungimea șurubului (calculată mai sus). Cupla elastică cu burduf: J_c = 0,2·10⁻⁴ kg·m² (Îndrumar, §2.6.1, pentru capete de arbore până la 20 mm). Masa în translație redusă la arborele șurubului, cu piesă și în gol:

$$m_{\Sigma Z}\, r_{red}^2 = 41{,}5\cdot(2{,}546\cdot 10^{-3})^2 = 2{,}69\cdot 10^{-4}\ kg\cdot m^2$$

$$m_{\Sigma Z}\, r_{red}^2 = 31{,}5\cdot(2{,}546\cdot 10^{-3})^2 = 2{,}04\cdot 10^{-4}\ kg\cdot m^2$$

unde: m_ΣZ = 41,5 kg cu piesă, 31,5 kg în gol — masa în mișcare a axei Z, contragreutatea inclusă (§2.1); r_red = 2,546·10⁻³ m — raza de raportare a șurubului (calculată mai sus).

#### 2.4.2. Axa Y — șurub cu bile lung

**Pasul.** Axa Y este mai rapidă (1,038 m/s, §1.4), deci pasul de 16 mm nu mai ajunge. Turația șurubului pentru pașii de 16, 20 și 25 mm din catalog:

$$n_s = \frac{60\,v_{max}}{P} = \frac{60\cdot 1{,}0385}{0{,}016} = 3894\ rot/min$$

$$n_s = \frac{60\,v_{max}}{P} = \frac{60\cdot 1{,}0385}{0{,}020} = 3115\ rot/min$$

$$n_s = \frac{60\,v_{max}}{P} = \frac{60\cdot 1{,}0385}{0{,}025} = 2492\ rot/min$$

unde: v_max = 1,0385 m/s — viteza maximă a axei Y (§1.4; cu patru zecimale, ca la axa Z); P = 0,016; 0,020; 0,025 m — pașii disponibili (tabelul A.5). Pașii de 16 și 20 mm depășesc limita de 2850 rot/min (§2.4.1) ✗; pasul de 25 mm dă 2492 rot/min ✓. Se alege ȘB 25×25 (tabelul A.5): d₀ = 25 mm, d_r = 20,5 mm, C_a = 16 000 N, C_0a = 28 000 N, J' = 3,0·10⁻⁴ kg·m²/m, η = 0,93. Raza de raportare, cu (2.7):

$$r_{red} = \frac{P}{2\pi} = \frac{0{,}025}{2\pi} = 3{,}979\cdot 10^{-3}\ m$$

Lungimile, cu regula din pasul 2.5 al Îndrumarului:

$$L = S + 0{,}15 = 0{,}9 + 0{,}15 = 1{,}05\ m$$

$$L_c = S + 0{,}10 = 0{,}9 + 0{,}10 = 1{,}0\ m$$

unde: P = 0,025 m — pasul șurubului ales (tabelul A.5); S = S_Y = 0,9 m — cursa axei Y (fișa individuală). Rezemarea: încastrat-rezemat.

**Verificările**, cu aceleași relații ca la axa Z, dar cu L_c = 1000 mm și cu forțele din tabelul 2.2. Valoarea d₀n:

$$d_0 n_s = 25\cdot 2492 = 62\,300\ mm\cdot rot/min$$

unde: d₀ = 25 mm (tabelul A.5); n_s = 2492 rot/min (calculată mai sus); limita este 70 000 ✓ — dar la limită: semn că axa Y este la marginea domeniului șurubului cu bile (la 1,2 m/s ar trebui curea).

Turația critică, cu (2.8), pentru șurubul ales și, pentru comparație, pentru șurubul de 20 mm (d_r = 15,8 mm, tabelul A.5):

$$n_{cr} = f_n\frac{d_r}{L_c^2}\cdot 10^7 = 18{,}9\cdot\frac{20{,}5}{1000^2}\cdot 10^7 = 3875\ rot/min$$

$$n_{cr} = f_n\frac{d_r}{L_c^2}\cdot 10^7 = 18{,}9\cdot\frac{15{,}8}{1000^2}\cdot 10^7 = 2986\ rot/min$$

Turația admisă a șurubului ales:

$$0{,}8\,n_{cr} = 0{,}8\cdot 3875 = 3100\ rot/min$$

unde: f_n = 18,9 — coeficientul de rezemare pentru încastrat-rezemat (tabelul A.5); d_r = 20,5 mm (ȘB 25×25), respectiv 15,8 mm (ȘB 20×20) — diametrul la fundul filetului (tabelul A.5); L_c = 1000 mm — distanța dintre lagăre, în milimetri (calculată mai sus); 0,8 — coeficientul de siguranță față de rezonanța de încovoiere (Îndrumar, pasul 2.5). Condiția: n_s = 2492 ≤ 3100 rot/min ✓. Șurubul de 20 mm ar cădea la această verificare (0,8 · 2986 = 2389 < 3115 rot/min) — lungimea de 1 m este cea care impune diametrul de 25 mm, nu forța. Flambajul:

$$F_k = f_k\frac{d_r^4}{L_c^2}\cdot 10^4 = 20{,}4\cdot\frac{20{,}5^4}{1000^2}\cdot 10^4 = 36\,028\ N$$

$$0{,}5\,F_k = 0{,}5\cdot 36\,028 = 18\,014\ N$$

unde: f_k = 20,4 — coeficientul de flambaj pentru încastrat-rezemat (tabelul A.5); d_r = 20,5 mm și L_c = 1000 mm — ca mai sus; 0,5 — coeficientul de siguranță la flambaj (Îndrumar, pasul 2.5); condiția F_max = 188,4 N (tabelul 2.2) ≤ 18 014 N ✓. Sarcina statică admisă:

$$\frac{C_{0a}}{2} = \frac{28\,000}{2} = 14\,000\ N$$

unde: C_0a = 28 000 N — capacitatea de încărcare statică a ȘB 25×25 (tabelul A.5); 2 — coeficientul de siguranță static (Îndrumar, pasul 2.5); condiția F_max = 188,4 N ≤ 14 000 N ✓.

**Durabilitatea**, cu (2.10) și (2.9), pe cele două mișcări ale axei Y pe ciclu:

$$n_m = \frac{\sum n_i t_i}{T_c} = \frac{2\cdot(1246 + 2492 + 1246)\cdot 0{,}4333}{8{,}6} = 502{,}2\ rot/min$$

$$F_m = \left(\frac{\sum|F_i|^3 n_i t_i}{\sum n_i t_i}\right)^{1/3} = 119{,}4\ N$$

$$L_{10} = \left(\frac{C_a}{F_m}\right)^3\cdot 10^6 = \left(\frac{16\,000}{119{,}4}\right)^3\cdot 10^6 = 2{,}41\cdot 10^{12}\ rotatii$$

$$L_{10h} = \frac{L_{10}}{60\,n_m} = \frac{2{,}41\cdot 10^{12}}{60\cdot 502{,}2} = 8{,}0\cdot 10^7\ h$$

unde: n_i = 1246 rot/min pe rampe (jumătate din n_s = 2492 rot/min), 2492 rot/min la mers uniform; t_i = 0,4333 s — durata porțiunii, t_Y/3 (§1.4); factorul 2 — cele două mișcări ale axei Y pe ciclu (§1.2); T_c = 8,6 s (§1.2); |F_i| — forțele din tabelul 2.2, axa Y, în valoare absolută; C_a = 16 000 N — capacitatea de încărcare dinamică (tabelul A.5). Condiția: L_10h = 8·10⁷ h ≫ L_h = 20 000 h ✓. Șurubul axei Y este ales de turație (pasul) și de turația critică (diametrul), nu de sarcină.

**Inerțiile.** Șurubul:

$$J_s = J' L = 3{,}0\cdot 10^{-4}\cdot 1{,}05 = 3{,}15\cdot 10^{-4}\ kg\cdot m^2$$

unde: J' = 3,0·10⁻⁴ kg·m²/m — momentul de inerție pe metru al șurubului de 25 mm (tabelul A.5); L = 1,05 m — lungimea șurubului (calculată mai sus). Șurubul lung și gros are inerție cât rotorul unui motor de 1 kW (2,65·10⁻⁴ kg·m², tabelul A.1). Cupla elastică cu burduf: J_c = 0,6·10⁻⁴ kg·m² (Îndrumar, §2.6.1, cupla mai mare, pentru capătul de arbore de 25 mm). Masa în translație redusă, cu piesă și în gol:

$$m_{\Sigma Y}\, r_{red}^2 = 63{,}5\cdot(3{,}979\cdot 10^{-3})^2 = 10{,}05\cdot 10^{-4}\ kg\cdot m^2$$

$$m_{\Sigma Y}\, r_{red}^2 = 53{,}5\cdot(3{,}979\cdot 10^{-3})^2 = 8{,}47\cdot 10^{-4}\ kg\cdot m^2$$

unde: m_ΣY = 63,5 kg cu piesă, 53,5 kg în gol — masa în mișcare a axei Y (§2.1); r_red = 3,979·10⁻³ m — raza de raportare a șurubului de 25 mm (calculată mai sus). Pasul de 25 mm dă o rază de raportare de 1,56 ori mai mare decât cel de 16 mm, deci o inerție reflectată de 2,4 ori mai mare la aceeași masă — de aici motorul de 1 kW pe această axă (§3.2).

#### 2.4.3. Axa X — curea dințată cu reductor

La cursa de 1,8 m un șurub cu bile ar cădea la turația critică (cu L_c ≈ 1,9 m, chiar ȘB 25×25 ar avea n_cr ≈ 1070 rot/min), de aceea fișa prescrie curea dințată cu reductor (Îndrumar, §2.6.2). Pentru fiecare roată din catalog (z = 20, 25, 32, 40) se calculează turația roții n_r = 60v_max/(πd_p) și raportul i (cel mai mare din catalog cu n_r · i ≤ 2850); se reține perechea cu turația motorului cea mai apropiată de limită, pentru că atunci raza de raportare d_p/(2i) și inerția reflectată m(d_p/2i)² sunt minime. Lanțul complet pentru roata reținută, z = 32 — diametrul primitiv:

$$d_p = \frac{z\,p}{\pi} = \frac{32\cdot 10}{\pi} = 101{,}86\ mm$$

Turația roții la viteza maximă:

$$n_r = \frac{60\,v_{max}}{\pi\, d_p} = \frac{60\cdot 1{,}2273}{\pi\cdot 0{,}10186} = 230{,}1\ rot/min$$

Turația motorului cu raportul i = 12 și, pentru comparație, cu următorul raport din catalog, i = 16:

$$n_{mot} = n_r\, i = 230{,}1\cdot 12 = 2761\ rot/min$$

$$n_{mot} = n_r\, i = 230{,}1\cdot 16 = 3682\ rot/min$$

Raza de raportare, cu (2.11):

$$r_{red} = \frac{d_p}{2i} = \frac{0{,}10186}{2\cdot 12} = 4{,}244\cdot 10^{-3}\ m$$

unde: z = 32 — numărul de dinți al roții (tabelul A.6); p = 10 mm — pasul curelei AT10 (tabelul A.6); v_max = 1,2273 m/s — viteza maximă a axei X (§1.4; cu patru zecimale, ca la celelalte axe); d_p = 0,10186 m — diametrul primitiv, în metri (calculat mai sus); i = 12, respectiv 16 — rapoartele reductoarelor planetare cu două trepte (tabelul A.3). Raportul 16 ar depăși limita de 2850 rot/min ✗; raportul 12 dă 2761 rot/min ✓ și este cel mai mare care încape. Celelalte trei roți se calculează identic; rezultatele sunt în tabelul 2.3.

**Tabelul 2.3.** Alegerea roții și a raportului pentru axa X.

| z | d_p [mm] | n_r [rot/min] | i | n_mot [rot/min] | r_red [mm] |
|---|---|---|---|---|---|
| 20 | 63,7 | 368 | 7 | 2577 | 4,55 |
| 25 | 79,6 | 294 | 7 | 2062 | 5,68 |
| 32 | 101,9 | 230 | 12 | 2761 | 4,24 |
| 40 | 127,3 | 184 | 12 | 2209 | 5,31 |

Se adoptă z = 32 (d_p = 101,9 mm) și reductorul planetar RP-060 cu i = 12 (tabelul A.3): două trepte, η_red = 0,94, J_red = J₂ = 0,08·10⁻⁴ kg·m², M_N = 18 N·m, M_max = 30 N·m, n_in,max = 6000 rot/min. Mărimea reductorului se verifică la cuplul de vârf la ieșire (Îndrumar, §2.6.2) — forță de vârf a axei, transmisă prin raza roții, cu pierderile curelei:

$$M_{out} = \frac{F_{max}\, d_p}{2\,\eta_c} = \frac{296{,}5\cdot 0{,}10186}{2\cdot 0{,}96} = 15{,}73\ N\cdot m$$

Cu rezerva de 20 % cerută la transmisiile cu curea (pretensionarea, șocurile de angrenare):

$$1{,}2\,M_{out} = 1{,}2\cdot 15{,}73 = 18{,}9\ N\cdot m$$

unde: F_max = 296,5 N — forța de vârf a axei X (tabelul 2.2); d_p = 0,10186 m — diametrul primitiv al roții (calculat mai sus); η_c = 0,96 — randamentul curelei dințate (tabelul A.6); 1,2 — rezerva proprie transmisiilor cu curea (Îndrumar, §2.6.2). Condiția: 18,9 N·m ≤ M_max = 30 N·m ✓. Cuplul echivalent la ieșire se obține cu (2.17) din cuplurile la ieșire ale celor șase faze, calculate ca M_out de mai sus (cu (2.13): împărțire la η_c când motorul antrenează, F > 0; înmulțire cu η_c când sarcina antrenează, F < 0), adică 15,73; 3,88; −7,35; 14,79; 3,83; −6,58 N·m pentru forțele din tabelul 2.2, în ordinea rândurilor axei X:

$$M_{out,ech} = \sqrt{\frac{\sum_i M_{out,i}^2 t_i}{T_c}} = \sqrt{\frac{0{,}7333\cdot(15{,}73^2 + 3{,}88^2 + 7{,}35^2 + 14{,}79^2 + 3{,}83^2 + 6{,}58^2)}{8{,}6}} = 7{,}1\ N\cdot m$$

unde: M_out,i — cuplul la ieșirea reductorului în fiecare porțiune (calculat mai sus); t_i = 0,7333 s — durata porțiunii, t_X/3 (§1.4); T_c = 8,6 s (§1.2). Condiția: M_out,ech = 7,1 N·m ≤ M_N = 18 N·m ✓. Raza de raportare este r_red = 4,244·10⁻³ m (calculată mai sus, cu (2.11)).

*Jocul reductorului:* la o transmisie cu curea jocul unghiular al reductorului se vede la cărucior prin raza roții, deci (2.12) din Îndrumar se aplică cu d_p/2 în loc de R_max. Varianta standard, cu două trepte (10 arcmin, tabelul A.3):

$$\Delta s_{joc} = \frac{joc}{60}\cdot\frac{\pi}{180}\cdot\frac{d_p}{2} = \frac{10}{60}\cdot\frac{\pi}{180}\cdot 50{,}93 = 0{,}148\ mm$$

Varianta cu joc redus RP-060-R (5 arcmin, tabelul A.3):

$$\Delta s_{joc} = \frac{joc}{60}\cdot\frac{\pi}{180}\cdot\frac{d_p}{2} = \frac{5}{60}\cdot\frac{\pi}{180}\cdot 50{,}93 = 0{,}074\ mm$$

unde: joc = 10 arcmin, respectiv 5 arcmin — jocul unghiular al reductorului RP-060 cu două trepte, varianta standard și varianta -R (tabelul A.3); 60 și π/180 — conversia minutelor de arc în grade și a gradelor în radiani; d_p/2 = 50,93 mm — raza primitivă a roții de curea, în milimetri (calculată mai sus). Varianta standard dă 0,148 mm — practic egal cu Δs = 0,15 mm, fără nicio rezervă pentru elasticitatea curelei; varianta cu joc redus dă 0,074 mm, jumătate din Δs. Se adoptă RP-060-R, cu compensarea jocului în servoconvertor și apropierea unidirecțională a punctului B (paletizarea o permite: cutiile se așază mereu din același sens).

*Cureaua.* Din condiția de forță (Îndrumar, §2.6.2), forța admisă în ramura întinsă trebuie să fie cel puțin:

$$1{,}3\,F_{max} = 1{,}3\cdot 296{,}5 = 385\ N$$

unde: F_max = 296,5 N — forța de vârf a axei X (tabelul 2.2); 1,3 — coeficientul de siguranță al curelei (Îndrumar, §2.6.2). Ar ajunge deci AT10-25 (F_adm = 900 N, tabelul A.6). Decide însă rigiditatea. Cele două ramuri lucrează în paralel, c = c_sp/L₁ + c_sp/L₂, iar frecvența proprie a căruciorului este f_e = (1/2π)√(c/m) (Îndrumar, §2.6.2). Cu căruciorul la capătul cursei (L₁ = 0,15 m, L₂ = 1,95 m), cureaua de 25 mm:

$$c = c_{sp}\left(\frac{1}{L_1} + \frac{1}{L_2}\right) = 0{,}62\cdot 10^6\cdot\left(\frac{1}{0{,}15} + \frac{1}{1{,}95}\right) = 4{,}45\cdot 10^6\ N/m$$

$$f_e = \frac{1}{2\pi}\sqrt{\frac{c}{m}} = \frac{1}{2\pi}\sqrt{\frac{4{,}45\cdot 10^6}{133{,}5}} = 29{,}1\ Hz$$

și cureaua de 32 mm:

$$c = c_{sp}\left(\frac{1}{L_1} + \frac{1}{L_2}\right) = 0{,}80\cdot 10^6\cdot\left(\frac{1}{0{,}15} + \frac{1}{1{,}95}\right) = 5{,}74\cdot 10^6\ N/m$$

$$f_e = \frac{1}{2\pi}\sqrt{\frac{c}{m}} = \frac{1}{2\pi}\sqrt{\frac{5{,}74\cdot 10^6}{133{,}5}} = 33{,}0\ Hz$$

unde: c_sp = 0,62·10⁶ N (AT10-25), respectiv 0,80·10⁶ N (AT10-32) — rigiditatea specifică a unei ramuri (tabelul A.6); L₁ = 0,15 m și L₂ = 1,95 m — lungimile celor două ramuri cu căruciorul la capătul cursei: capătul liber al curelei plus cursa, S + 0,3 m = 2,1 m în total (Îndrumar, §2.6.2); m = m_ΣX = 133,5 kg — masa în mișcare cu piesă (§2.1). Cureaua de 25 mm rămâne sub limita recomandată de 30 Hz chiar la capăt; cea de 32 mm o depășește. Judecata se face însă, cum cere Îndrumarul (§2.6.2), la mijlocul cursei, poziția cea mai elastică:

$$L_1 = L_2 = \frac{S + 0{,}3}{2} = \frac{1{,}8 + 0{,}3}{2} = 1{,}05\ m$$

Cureaua de 25 mm dă acolo:

$$c = c_{sp}\left(\frac{1}{L_1} + \frac{1}{L_2}\right) = 0{,}62\cdot 10^6\cdot\left(\frac{1}{1{,}05} + \frac{1}{1{,}05}\right) = 1{,}18\cdot 10^6\ N/m$$

$$f_e = \frac{1}{2\pi}\sqrt{\frac{c}{m}} = \frac{1}{2\pi}\sqrt{\frac{1{,}18\cdot 10^6}{133{,}5}} = 15{,}0\ Hz$$

iar cureaua de 32 mm:

$$c = c_{sp}\left(\frac{1}{L_1} + \frac{1}{L_2}\right) = 0{,}80\cdot 10^6\cdot\left(\frac{1}{1{,}05} + \frac{1}{1{,}05}\right) = 1{,}52\cdot 10^6\ N/m$$

$$f_e = \frac{1}{2\pi}\sqrt{\frac{c}{m}} = \frac{1}{2\pi}\sqrt{\frac{1{,}52\cdot 10^6}{133{,}5}} = 17{,}0\ Hz$$

unde: S = 1,8 m — cursa axei X (fișa individuală); 0,3 m — adaosul capetelor curelei (Îndrumar, §2.6.2); c_sp, m — ca mai sus. Cureaua de 25 mm dă la mijloc exact pragul minim de 15 Hz; cureaua de 32 mm dă 17 Hz, în domeniul „acceptabil pentru o axă de transport, cu măsuri" (15–30 Hz) — pragul recomandat de 30 Hz nu îl atinge la mijloc nicio curea AT10 din catalog (nici AT10-75, cu c_sp = 1,9·10⁶ N: c = 3,62·10⁶ N/m, f_e = 26 Hz). Adoptăm AT10-32, cu cele trei măsuri cerute de Îndrumar: regulatoarele axei X se acordează pentru poziția cea mai elastică (§5.2), poziționarea finală la B se face după stabilizare și prevedem rigla liniară (§4.4). Alternativa constructivă ar fi principiul „omega" (motorul pe cărucior, cureaua fixă la capete, ramuri de lungime constantă) sau cremaliera cu pinion.

*Inerțiile la arborele roții* (Îndrumar, §2.6.2). Masa unei roți pline de oțel, cu lățimea curelei:

$$m_r = \rho\pi\left(\frac{d_p}{2}\right)^2 b = 7850\cdot\pi\cdot 0{,}05093^2\cdot 0{,}032 = 2{,}05\ kg$$

Cele două roți, ca cilindri plini:

$$J_{roti} = 2\cdot\frac{1}{2}m_r\left(\frac{d_p}{2}\right)^2 = 2\cdot\frac{1}{2}\cdot 2{,}05\cdot 0{,}05093^2 = 53{,}2\cdot 10^{-4}\ kg\cdot m^2$$

Masa curelei (două ramuri, fiecare de lungimea cursei plus capetele):

$$m_{curea} = 2\,(S + 0{,}3)\, m' = 2\cdot(1{,}8 + 0{,}3)\cdot 0{,}14 = 0{,}588\ kg$$

redusă la arborele roții ca masă în translație:

$$m_{curea}\left(\frac{d_p}{2}\right)^2 = 0{,}588\cdot 0{,}05093^2 = 15{,}3\cdot 10^{-4}\ kg\cdot m^2$$

Masa în translație a axei, cu piesă și în gol, redusă la arborele roții:

$$m_{\Sigma X}\left(\frac{d_p}{2}\right)^2 = 133{,}5\cdot 0{,}05093^2 = 0{,}3463\ kg\cdot m^2$$

$$m_{\Sigma X}\left(\frac{d_p}{2}\right)^2 = 123{,}5\cdot 0{,}05093^2 = 0{,}3203\ kg\cdot m^2$$

unde: ρ = 7850 kg/m³ — densitatea oțelului (valoare adoptată, proprietate de material); d_p/2 = 0,05093 m — raza primitivă a roții (calculată mai sus); b = 0,032 m — lățimea curelei AT10-32 (tabelul A.6); S = 1,8 m — cursa (fișa individuală); 0,3 m — capetele curelei (Îndrumar, §2.6.2); m' = 0,14 kg/m — masa pe metru a curelei AT10-32 (tabelul A.6); m_ΣX = 133,5 kg cu piesă, 123,5 kg în gol (§2.1). Toate se reduc la arborele motorului împărțind la i² — elementele rotative ale transmisiei împreună cu cupla dintre motor și reductor:

$$\frac{J_{tr} + J_c}{i^2} = \frac{(53{,}2 + 15{,}3 + 0{,}2)\cdot 10^{-4}}{12^2} = 0{,}48\cdot 10^{-4}\ kg\cdot m^2$$

și masa în translație cu piesă:

$$\frac{m\, r_{tr}^2}{i^2} = \frac{0{,}3463}{12^2} = 24{,}05\cdot 10^{-4}\ kg\cdot m^2$$

unde: J_tr = J_roți + m_curea(d_p/2)² = (53,2 + 15,3)·10⁻⁴ kg·m² — roțile și cureaua (calculate mai sus); J_c = 0,2·10⁻⁴ kg·m² — cupla motor-reductor, capăt de arbore sub 20 mm (Îndrumar, §2.6.1); m·r²_tr = 0,3463 kg·m² — masa cu piesă redusă la arborele roții (calculată mai sus); i = 12 — raportul reductorului (adoptat mai sus). În gol, masa redusă la motor este 0,3203/144 = 22,25·10⁻⁴ kg·m². Reductorul împarte inerția de 0,346 kg·m² de la roată cu 144: fără el, niciun motor din catalog nu ar putea accelera această axă cu un raport de inerții acceptabil.

### 2.5. Reducerea la arborele motorului

Cuplul corespunzător forțelor din tabelele 2.1–2.2 se obține cu (2.13) din Îndrumar: M_F = F·r_red/η când motorul antrenează și M_F = F·r_red·η când sarcina antrenează; la axa X randamentul este produsul pe lanț, η = η_c·η_red. Lanțurile pentru fazele de vârf sunt scrise în §2.6, înaintea fiecărei diagrame de sarcină. Inerțiile se reduc cu (2.14).

**Accelerațiile și vitezele unghiulare ale motoarelor.** La toate trei axele ε_mot = a/r_red (Îndrumar, pasul 2.6) — la axa X raza de raportare (2.11) conține deja raportul reductorului:

$$\varepsilon_{mot} = \frac{a}{r_{red}} = \frac{2{,}461}{2{,}5465\cdot 10^{-3}} = 966\ rad/s^2$$

$$\varepsilon_{mot} = \frac{a}{r_{red}} = \frac{2{,}396}{3{,}979\cdot 10^{-3}} = 602\ rad/s^2$$

$$\varepsilon_{mot} = \frac{a}{r_{red}} = \frac{1{,}674}{4{,}244\cdot 10^{-3}} = 394\ rad/s^2$$

unde: a = 2,461 m/s² pe axa Z, 2,396 m/s² pe axa Y, 1,674 m/s² pe axa X — accelerația profilului (§1.4); r_red = 2,5465·10⁻³ m (Z, §2.4.1; cu cinci cifre, 0,016/2π, pentru că împărțirea amplifică rotunjirea), 3,979·10⁻³ m (Y, §2.4.2), 4,244·10⁻³ m (X, §2.4.3) — razele de raportare. Vitezele unghiulare ale motoarelor la v_max:

$$\Omega_{mot} = \frac{2\pi\, n_{mot}}{60} = \frac{2\pi\cdot 2461}{60} = 257{,}7\ rad/s$$

$$\Omega_{mot} = \frac{2\pi\, n_{mot}}{60} = \frac{2\pi\cdot 2492}{60} = 261{,}0\ rad/s$$

$$\Omega_{mot} = \frac{2\pi\, n_{mot}}{60} = \frac{2\pi\cdot 2761}{60} = 289{,}1\ rad/s$$

unde: n_mot = 2461 rot/min (Z, egală cu turația șurubului, §2.4.1), 2492 rot/min (Y, §2.4.2), 2761 rot/min (X, turația roții înmulțită cu i, §2.4.3) — turațiile motoarelor la viteza maximă.

**Inerțiile reduse.** Am iterat calculul din §2.6 și cap. 3, cum cere Îndrumarul: prima trecere am făcut-o cu un motor presupus de 0,4 kW pe fiecare axă; motoarele finale (cap. 3) sunt SM-08-075 cu frână pe axa Z și SM-10-100 pe axele Y și X, iar cifrele de mai jos sunt cele ale iterației finale, cu inerțiile rotoarelor reale. Axa Z, cu piesă, cu (2.14) și i = 1 (șurub montat direct pe motor):

$$J_\Sigma = J_r + J_{fr} + J_{red} + \frac{J_{tr} + J_c}{i^2} + \frac{m\, r_{tr}^2}{i^2} = \left(1{,}13 + 0{,}09 + 0 + \frac{0{,}25 + 0{,}2}{1^2} + \frac{2{,}69}{1^2}\right)\cdot 10^{-4} = 4{,}36\cdot 10^{-4}\ kg\cdot m^2$$

Partea exterioară rotorului, cifra din verificarea raportului inerțiilor:

$$J_{ext} = J_\Sigma - J_r - J_{fr} = (4{,}36 - 1{,}13 - 0{,}09)\cdot 10^{-4} = 3{,}14\cdot 10^{-4}\ kg\cdot m^2$$

unde: J_r = 1,13·10⁻⁴ kg·m² — momentul de inerție al rotorului SM-08-075 (tabelul A.1); J_fr = 0,09·10⁻⁴ kg·m² — al discului de frână al aceluiași motor (tabelul A.1); J_red = 0 — axa nu are reductor; J_tr = J_s = 0,25·10⁻⁴ kg·m² — al șurubului (§2.4.1); J_c = 0,2·10⁻⁴ kg·m² — al cuplei (§2.4.1); m·r²_tr = m_ΣZ·r²_red = 2,69·10⁻⁴ kg·m² — masa în translație cu piesă, contragreutatea inclusă, redusă (§2.4.1); i = 1. În gol, cu masa redusă 2,04·10⁻⁴ kg·m² (§2.4.1), J_ext = (0,45 + 2,04)·10⁻⁴ = 2,49·10⁻⁴ kg·m².

Axa Y, cu piesă (fără frână, fără reductor):

$$J_\Sigma = J_r + J_{fr} + J_{red} + \frac{J_{tr} + J_c}{i^2} + \frac{m\, r_{tr}^2}{i^2} = \left(2{,}65 + 0 + 0 + \frac{3{,}15 + 0{,}6}{1^2} + \frac{10{,}05}{1^2}\right)\cdot 10^{-4} = 16{,}45\cdot 10^{-4}\ kg\cdot m^2$$

$$J_{ext} = J_\Sigma - J_r - J_{fr} = (16{,}45 - 2{,}65 - 0)\cdot 10^{-4} = 13{,}80\cdot 10^{-4}\ kg\cdot m^2$$

Axa X, cu piesă (reductorul are inerția dată la intrare, deci J_red nu se împarte la i²; termenii transmisiei sunt cei deja reduși în §2.4.3):

$$J_\Sigma = J_r + J_{fr} + J_{red} + \frac{J_{tr} + J_c}{i^2} + \frac{m\, r_{tr}^2}{i^2} = (2{,}65 + 0 + 0{,}08 + 0{,}48 + 24{,}05)\cdot 10^{-4} = 27{,}26\cdot 10^{-4}\ kg\cdot m^2$$

$$J_{ext} = J_\Sigma - J_r - J_{fr} = (27{,}26 - 2{,}65 - 0)\cdot 10^{-4} = 24{,}61\cdot 10^{-4}\ kg\cdot m^2$$

unde: J_r = 2,65·10⁻⁴ kg·m² — rotorul SM-10-100, pe ambele axe (tabelul A.1); J_fr = 0 — motoarele axelor orizontale nu au frână; J_tr = J_s = 3,15·10⁻⁴ și J_c = 0,6·10⁻⁴ kg·m² — șurubul și cupla axei Y (§2.4.2); m·r²_tr = 10,05·10⁻⁴ kg·m² — masa axei Y cu piesă, redusă (§2.4.2); J_red = 0,08·10⁻⁴ kg·m² — inerția reductorului RP-060-R la intrare (tabelul A.3); (J_tr + J_c)/i² = 0,48·10⁻⁴ și m·r²_tr/i² = 24,05·10⁻⁴ kg·m² — roțile, cureaua, cupla și masa axei X cu piesă, reduse prin i = 12 (§2.4.3). În gol, inerția exterioară a axei Y (cu 8,47·10⁻⁴ kg·m² din §2.4.2) și a axei X (cu 22,25·10⁻⁴ kg·m² din §2.4.3):

$$J_{ext} = \left(\frac{3{,}15 + 0{,}6}{1^2} + \frac{8{,}47}{1^2}\right)\cdot 10^{-4} = 12{,}22\cdot 10^{-4}\ kg\cdot m^2$$

$$J_{ext} = J_{red} + \frac{J_{tr} + J_c}{i^2} + \frac{m\, r_{tr}^2}{i^2} = (0{,}08 + 0{,}48 + 22{,}25)\cdot 10^{-4} = 22{,}81\cdot 10^{-4}\ kg\cdot m^2$$

Tabelul 2.4 adună aceste cifre.

**Tabelul 2.4.** Momentele de inerție reduse la arborele motorului, în 10⁻⁴ kg·m² (cu motoarele finale din cap. 3: SM-08-075 pe Z, SM-10-100 pe Y și X).

| Axa | r_red [mm] | J_r (+J_fr) | J_red | (J_tr+J_c)/i² | m·r²_tr/i² (cu piesă) | J_ext | J_Σ | ε_mot [rad/s²] | Ω_mot [rad/s] |
|---|---|---|---|---|---|---|---|---|---|
| Z | 2,546 | 1,13 + 0,09 = 1,22 | — | 0,45 | 2,69 | 3,14 | 4,36 | 966 | 258 (2461 rot/min) |
| Y | 3,979 | 2,65 | — | 3,75 | 10,05 | 13,80 | 16,45 | 602 | 261 (2492 rot/min) |
| X | 4,244 | 2,65 | 0,08 | 0,48 | 24,05 | 24,61 | 27,26 | 394 | 289 (2761 rot/min) |

Se vede de ce axa Y a primit un motor de 1 kW: pasul mare al șurubului (25 mm) și șurubul lung fac ca inerția exterioară să fie de 4,4 ori mai mare decât la axa Z (13,80 față de 3,14), deși masa este doar cu 50 % mai mare. La axa X, 98 % din inerția exterioară este masa în translație (24,05 din 24,61): roțile, cureaua și reductorul aproape nu contează, dar cei 133,5 kg, chiar împărțiți la 144, dau de 7,8 ori inerția axei Z.

### 2.6. Diagramele de sarcină, cuplul echivalent și cuplul de vârf

Cuplul pe fiecare fază se scrie cu (2.15) din Îndrumar: M_i = M_F,i + (J_r + J_fr + J_red + J_tr + J_c/i²)·ε_mot,i — primul termen este forța din tabelul fazelor redusă prin (2.13), al doilea, notat M_J, este dinamica maselor rotative (rotor, frână, reductor, șurub sau roți și curea, cuplă — nu și masa în translație, a cărei dinamică este deja în F). Valorile din tabelele 2.5 și 2.6 sunt calculate cu mărimile nerotunjite (turații, accelerații, forțe), de aceea ultima zecimală a unei sume sau a unui produs poate diferi cu 0,001 N·m față de calculul cu valorile rotunjite de mai jos.

Cuplul dinamic al maselor rotative, același pe toate porțiunile de accelerare (cu plus) și de frânare (cu minus) ale unei axe — axa Z, axa Y, axa X:

$$M_J = \left(J_r + J_{fr} + J_{red} + \frac{J_{tr} + J_c}{i^2}\right)\varepsilon_{mot} = (1{,}13 + 0{,}09 + 0 + 0{,}45)\cdot 10^{-4}\cdot 966 = 0{,}161\ N\cdot m$$

$$M_J = (2{,}65 + 0 + 0 + 3{,}75)\cdot 10^{-4}\cdot 602 = 0{,}386\ N\cdot m$$

$$M_J = (2{,}65 + 0 + 0{,}08 + 0{,}48)\cdot 10^{-4}\cdot 394 = 0{,}126\ N\cdot m$$

unde: J_r = 1,13·10⁻⁴ kg·m² (SM-08-075, axa Z) și 2,65·10⁻⁴ kg·m² (SM-10-100, axele Y și X) — inerțiile rotoarelor (tabelul A.1); J_fr = 0,09·10⁻⁴ kg·m² — discul frânei, numai pe Z (tabelul A.1); J_red = 0,08·10⁻⁴ kg·m² — reductorul RP-060-R, numai pe X (tabelul A.3); (J_tr + J_c)/i² = 0,45; 3,75; 0,48·10⁻⁴ kg·m² — șurubul și cupla (Z, Y), respectiv roțile, cureaua și cupla reduse prin i = 12 (X) (tabelul 2.4); ε_mot = 966; 602; 394 rad/s² — accelerațiile unghiulare ale motoarelor (§2.5).

**Axa Z.** Cuplul redus în faza de vârf — accelerarea la ridicarea cu piesă (F > 0, motorul antrenează):

$$M_F = \frac{F\, r_{red}}{\eta} = \frac{338{,}2\cdot 2{,}546\cdot 10^{-3}}{0{,}93} = 0{,}926\ N\cdot m$$

și în frânarea la coborârea cu piesă (F < 0, sarcina antrenează):

$$M_F = F\, r_{red}\,\eta = -268{,}2\cdot 2{,}546\cdot 10^{-3}\cdot 0{,}93 = -0{,}635\ N\cdot m$$

unde: F = +338,2 N, respectiv −268,2 N — forța la organul de lucru în faza respectivă (tabelul 2.1); r_red = 2,546·10⁻³ m — raza de raportare a șurubului (§2.4.1); η = 0,93 — randamentul șurubului cu bile (tabelul A.5); semnul lui F decide forma: împărțire la η când motorul dă energia, înmulțire când o dă sarcina. Cuplul total în faza de vârf, cu (2.15):

$$M = M_F + M_J = 0{,}926 + 0{,}161 = 1{,}088\ N\cdot m$$

și în frânarea la coborârea cu piesă:

$$M = M_F + M_J = -0{,}635 - 0{,}161 = -0{,}797\ N\cdot m$$

unde: M_F — cuplurile calculate mai sus, pentru fazele respective; M_J = 0,161 N·m — cuplul dinamic al maselor rotative ale axei Z (calculat mai sus), cu plus la accelerare și cu minus la frânare. Celelalte zece faze se calculează identic, cu forțele din tabelul 2.1; rezultatele sunt în tabelul 2.5.

**Tabelul 2.5.** Diagrama de sarcină a axei Z (SM-08-075).

| Mișcarea | Porțiunea | F [N] | M_F [N·m] | M_J [N·m] | M [N·m] |
|---|---|---|---|---|---|
| coborâre gol | accelerare | +9,5 | +0,026 | +0,161 | +0,187 |
| | mers uniform | −68,0 | −0,161 | 0 | −0,161 |
| | frânare | −145,5 | −0,345 | −0,161 | −0,506 |
| ridicare cu piesă | accelerare | +338,2 | +0,926 | +0,161 | **+1,088** |
| | mers uniform | +236,1 | +0,647 | 0 | +0,647 |
| | frânare | +134,0 | +0,367 | −0,161 | +0,206 |
| coborâre cu piesă | accelerare | −64,0 | −0,152 | +0,161 | +0,010 |
| | mers uniform | −166,1 | −0,393 | 0 | −0,393 |
| | frânare | −268,2 | −0,635 | −0,161 | −0,797 |
| ridicare gol | accelerare | +215,5 | +0,590 | +0,161 | +0,752 |
| | mers uniform | +138,0 | +0,378 | 0 | +0,378 |
| | frânare | +60,5 | +0,166 | −0,161 | +0,004 |
| menținere cu piesă (2,7 s) | — | +201,1 | +0,551 | 0 | +0,551 |
| menținere gol (2,7 s) | — | +103,0 | +0,282 | 0 | +0,282 |

Cuplul de menținere din fazele în care axa stă, cu (2.16) din Îndrumar, cu piesă (transportul și eliberarea, 2,7 s) și fără piesă (întoarcerea și prinderea, 2,7 s):

$$M_{hold,p} = \frac{F_G\, r_{red}}{\eta} = \frac{201{,}1\cdot 2{,}546\cdot 10^{-3}}{0{,}93} = 0{,}551\ N\cdot m$$

$$M_{hold,g} = \frac{F_G\, r_{red}}{\eta} = \frac{103{,}0\cdot 2{,}546\cdot 10^{-3}}{0{,}93} = 0{,}282\ N\cdot m$$

unde: F_G = 201,1 N cu piesă, 103,0 N în gol — greutatea neechilibrată, cu contragreutatea scăzută (§2.2); r_red = 2,546·10⁻³ m (§2.4.1); η = 0,93 — randamentul șurubului (tabelul A.5), la numitor, acoperitor (Îndrumar, pasul 2.7); duratele, t_hold,p = t_hold,g = 2,7 s, vin din ciclogramă (§1.2).

Cuplul echivalent, cu (2.17) din Îndrumar, pe toate cele 14 faze ale ciclului — cele 12 porțiuni de mișcare de câte 0,2667 s (cuplurile din tabelul 2.5, în ordinea rândurilor; pătratul rezolvă semnul) și cele două mențineri de câte 2,7 s:

$$M_{ech} = \sqrt{\frac{\sum M_i^2 t_i}{T_c}} = 0{,}48\ N\cdot m$$

unde: M_i — cuplul la arborele motorului în faza i (tabelul 2.5); t_i = 0,2667 s — durata unei porțiuni de mișcare, t_Z/3 (§1.4), respectiv 2,7 s — durata fiecărei mențineri (§1.2); T_c = 8,6 s — timpul ciclului, inclusiv pauzele (§1.2). Termenii de sub radical, separat: mișcările 0,92, menținerea cu piesă 0,82, menținerea în gol 0,21 N²·m²·s — menținerile dau 53 % din pătratul cuplului echivalent și aici, deși contragreutatea a înjumătățit greutatea moartă.

Cuplul de vârf M_max,Z = 1,09 N·m apare la accelerarea ridicării cu piesă. Fără contragreutate, același robot ar avea cuplul de menținere cu piesă (cu F_G = 304,1 N din §2.2):

$$M_{hold} = \frac{F_G\, r_{red}}{\eta} = \frac{304{,}1\cdot 2{,}546\cdot 10^{-3}}{0{,}93} = 0{,}83\ N\cdot m$$

unde: F_G = 304,1 N — greutatea neechilibrată cu piesă la m_cw = 0 (§2.2); r_red și η — ca mai sus; iar diagrama de sarcină recalculată cu m_ΣZ = 31 kg și F_G = 304,1 / 206,0 N ar da M_ech = 0,72 N·m. Contragreutatea de 50 % le-a redus pe amândouă cu o treime (0,83 → 0,55 N·m și 0,72 → 0,48 N·m), nu la jumătate, pentru că piesa de 10 kg și frecarea rămân neechilibrate.

**Axa Y.** Cuplul redus în faza de vârf — accelerarea deplasării cu piesă:

$$M_F = \frac{F\, r_{red}}{\eta} = \frac{188{,}4\cdot 3{,}979\cdot 10^{-3}}{0{,}93} = 0{,}806\ N\cdot m$$

Cuplul total în faza de vârf:

$$M = M_F + M_J = 0{,}806 + 0{,}386 = 1{,}192\ N\cdot m$$

unde: F = 188,4 N — forța de vârf (tabelul 2.2); r_red = 3,979·10⁻³ m — raza de raportare a șurubului de 25 mm (§2.4.2); η = 0,93 — randamentul șurubului (tabelul A.5); M_J = 0,386 N·m — cuplul dinamic al maselor rotative ale axei Y (calculat mai sus). Celelalte cinci faze se calculează identic; rezultatele sunt în tabelul 2.6.

**Axa X.** Cuplul redus în faza de vârf — accelerarea deplasării cu piesă, cu randamentul produs pe lanț (curea × reductor):

$$M_F = \frac{F\, r_{red}}{\eta_c\, \eta_{red}} = \frac{296{,}5\cdot 4{,}244\cdot 10^{-3}}{0{,}96\cdot 0{,}94} = 1{,}395\ N\cdot m$$

Cuplul total în faza de vârf:

$$M = M_F + M_J = 1{,}395 + 0{,}126 = 1{,}521\ N\cdot m$$

unde: F = 296,5 N — forță de vârf (tabelul 2.2); r_red = 4,244·10⁻³ m — raza de raportare curea + reductor (§2.4.3); η_c = 0,96 — randamentul curelei dințate (tabelul A.6); η_red = 0,94 — randamentul reductorului planetar cu două trepte (tabelul A.3); M_J = 0,126 N·m — cuplul dinamic al maselor rotative ale axei X (calculat mai sus). Celelalte cinci faze sunt în tabelul 2.6.

**Tabelul 2.6.** Diagramele de sarcină ale axelor Y (SM-10-100; porțiuni de 0,433 s) și X (SM-10-100, RP-060-R i = 12; porțiuni de 0,733 s).

| Axa | Mișcarea | Porțiunea | F [N] | M_F [N·m] | M_J [N·m] | M [N·m] |
|---|---|---|---|---|---|---|
| Y | deplasare cu piesă | accelerare | +188,4 | +0,806 | +0,386 | **+1,192** |
| | | mers uniform | +36,2 | +0,155 | 0 | +0,155 |
| | | frânare | −115,9 | −0,429 | −0,386 | −0,815 |
| | întoarcere gol | accelerare | +163,5 | +0,699 | +0,386 | +1,085 |
| | | mers uniform | +35,2 | +0,151 | 0 | +0,151 |
| | | frânare | −93,0 | −0,344 | −0,386 | −0,730 |
| X | deplasare cu piesă | accelerare | +296,5 | +1,395 | +0,126 | **+1,521** |
| | | mers uniform | +73,1 | +0,344 | 0 | +0,344 |
| | | frânare | −150,3 | −0,576 | −0,126 | −0,702 |
| | întoarcere gol | accelerare | +278,8 | +1,311 | +0,126 | +1,438 |
| | | mers uniform | +72,1 | +0,339 | 0 | +0,339 |
| | | frânare | −134,6 | −0,515 | −0,126 | −0,642 |

Cuplul echivalent al axei Y, cu (2.17), pe cele șase porțiuni de câte 0,4333 s (fără mențineri, axa este orizontală):

$$M_{ech} = \sqrt{\frac{\sum M_i^2 t_i}{T_c}} = \sqrt{\frac{0{,}4333\cdot(1{,}192^2 + 0{,}155^2 + 0{,}815^2 + 1{,}085^2 + 0{,}151^2 + 0{,}730^2)}{8{,}6}} = 0{,}44\ N\cdot m$$

Cuplul echivalent al axei X, pe cele șase porțiuni de câte 0,7333 s:

$$M_{ech} = \sqrt{\frac{\sum M_i^2 t_i}{T_c}} = \sqrt{\frac{0{,}7333\cdot(1{,}521^2 + 0{,}344^2 + 0{,}702^2 + 1{,}438^2 + 0{,}339^2 + 0{,}642^2)}{8{,}6}} = 0{,}69\ N\cdot m$$

unde: M_i — cuplurile din tabelul 2.6, axa Y, respectiv axa X; t_i = 0,4333 s — durata unei porțiuni a axei Y, t_Y/3, și 0,7333 s — a axei X, t_X/3 (§1.4); T_c = 8,6 s (§1.2). Cuplurile de vârf: M_max,Y = 1,19 N·m, M_max,X = 1,52 N·m. La axa Y termenul inerțiilor rotative (0,386 N·m) este mai mare decât cel al frecării (0,155 N·m) — șurubul lung se accelerează pe el însuși; la X, randamentul dublu (curea × reductor = 0,96 · 0,94 = 0,90) mărește cuplul motor cu 11 %.

**Figura 2.1.** Diagramele de sarcină ale celor trei axe pe un ciclu (VOP).

Puterile de vârf la organul de lucru, cu pierderile transmisiei incluse — axa Z, axa Y și axa X:

$$P = \frac{F_{max}\, v_{max}}{\eta} = \frac{338{,}2\cdot 0{,}656}{0{,}93} = 239\ W$$

$$P = \frac{F_{max}\, v_{max}}{\eta} = \frac{188{,}4\cdot 1{,}038}{0{,}93} = 210\ W$$

$$P = \frac{F_{max}\, v_{max}}{\eta_c\, \eta_{red}} = \frac{296{,}5\cdot 1{,}227}{0{,}96\cdot 0{,}94} = 403\ W$$

unde: F_max = 338,2 N (Z, tabelul 2.1), 188,4 N (Y) și 296,5 N (X, tabelul 2.2) — forțele de vârf; v_max = 0,656; 1,038; 1,227 m/s — vitezele maxime (§1.4); η = 0,93 — randamentul șuruburilor (tabelul A.5); η_c = 0,96 și η_red = 0,94 — randamentele curelei și reductorului axei X (tabelele A.6, A.3). Axa X cere cea mai mare putere de vârf, deși are cea mai mică accelerație: masa de 133,5 kg și viteza de 1,23 m/s fac diferența.

---

## 3. Dimensionarea motoarelor

### 3.1. Axa Z

Datele de dimensionare (§2.5–2.6): M_ech = 0,48 N·m, M_max = 1,09 N·m, n_mot = 2461 rot/min, J_ext = 3,14·10⁻⁴ kg·m² cu piesă, M_hold = 0,551 N·m cu piesă. Preselecția (Îndrumar, pasul 3.1) pune patru condiții candidaților din tabelele A.1–A.2; la axa verticală se adaugă frâna. Cuplul cerut frânei, cu coeficientul de 1,5 pentru uzura garniturii și șocul la închidere:

$$1{,}5\,M_{hold} = 1{,}5\cdot 0{,}551 = 0{,}83\ N\cdot m$$

unde: M_hold = 0,551 N·m — cuplul de menținere cu piesă (§2.6); 1,5 — coeficientul cerut de Îndrumar (pasul 3.2). Raportul inerțiilor, pentru cei doi candidați care trec la cuplu, turație și frână — SM-06-040 și SM-08-075:

$$\frac{J_{ext}}{J_r} = \frac{3{,}14}{0{,}28} = 11{,}2$$

$$\frac{J_{ext}}{J_r} = \frac{3{,}14}{1{,}13} = 2{,}8$$

unde: J_ext = 3,14·10⁻⁴ kg·m² — inerția exterioară rotorului, cu piesă, aceeași pentru toți candidații (§2.5, tabelul 2.4); J_r = 0,28·10⁻⁴ kg·m² (SM-06-040) și 1,13·10⁻⁴ kg·m² (SM-08-075) — inerțiile rotoarelor (tabelul A.1); limita recomandată este 10. Motorul de 0,4 kW trece la cuplu (M_N = 1,27 ≥ 0,48 N·m), turație și frână (M_fr = 1,3 ≥ 0,83 N·m), dar are raportul inerțiilor 11,2 — peste 10, sub 20; motorul de 0,75 kW are raportul 2,8. Adoptăm **SM-08-075 cu frână** (tabelele A.1–A.2): P_N = 0,75 kW, n_N = 3000 rot/min, M_N = 2,39 N·m, M_max,mot = 7,16 N·m, I_N = 5,1 A, k_M = 0,47 N·m/A, J_r = 1,13·10⁻⁴ kg·m², M_fr = 2,5 N·m; SM-06-040 rămâne o alternativă acceptabilă (raport 11,2, argumentabil cu transmisia rigidă și scurtă) dacă prețul contează.

Un lucru contraintuitiv merită spus aici. Fără contragreutate, masa în translație redusă ar fi cea a celor 31 kg (sanie, prehensor, piesă), iar inerția exterioară și raportul inerțiilor pentru SM-06-040:

$$J_{ext} = \frac{J_{tr} + J_c}{i^2} + m_{\Sigma Z}\, r_{red}^2 = 0{,}45\cdot 10^{-4} + 31\cdot(2{,}546\cdot 10^{-3})^2 = 2{,}46\cdot 10^{-4}\ kg\cdot m^2$$

$$\frac{J_{ext}}{J_r} = \frac{2{,}46}{0{,}28} = 8{,}8$$

iar cuplul cerut frânei, cu M_hold = 0,83 N·m (§2.6):

$$1{,}5\,M_{hold} = 1{,}5\cdot 0{,}83 = 1{,}25\ N\cdot m$$

unde: (J_tr + J_c)/i² = 0,45·10⁻⁴ kg·m² — șurubul și cupla (§2.4.1); m_ΣZ = 31 kg — masa în mișcare fără contragreutate (§2.1, cu m_cw = 0); r_red = 2,546·10⁻³ m (§2.4.1); J_r = 0,28·10⁻⁴ kg·m² — rotorul SM-06-040 (tabelul A.1); M_hold = 0,83 N·m — cuplul de menținere cu piesă fără contragreutate (§2.6). Același SM-06-040 ar fi avut deci raportul inerțiilor 8,8 și frâna la limită (1,3 ≥ 1,25 N·m), adică ar fi trecut toate verificările; contragreutatea a ușurat menținerea, dar a îngreunat accelerarea.

**Verificările finale** ale motorului adoptat (Îndrumar, pasul 3.2), cu diagrama de sarcină recalculată cu J_r și J_fr reale (tabelul 2.5):

**(1) Încălzirea**, cu cuplul echivalent pe întregul ciclu:

$$M_{ech} = 0{,}48\ N\cdot m \leq k_{amb}\, M_N = 1{,}0\cdot 2{,}39 = 2{,}39\ N\cdot m$$

unde: M_ech = 0,48 N·m (§2.6); k_amb = 1,0 — coeficientul de derating termic, pentru că T_amb = 25 °C din fișă este sub 40 °C (valoare adoptată, Îndrumar, pasul 3.2); M_N = 2,39 N·m — cuplul nominal SM-08-075 (tabelul A.1) ✓. Încărcarea:

$$\frac{M_{ech}}{M_N} = \frac{0{,}48}{2{,}39} = 0{,}20$$

adică 20 %;

**(2) Suprasarcina:**

$$1{,}2\, M_{max} = 1{,}2\cdot 1{,}09 = 1{,}31\ N\cdot m \leq M_{max,mot} = 7{,}16\ N\cdot m$$

unde: M_max = 1,09 N·m — cuplul de vârf cerut (tabelul 2.5); 1,2 — coeficientul de rezervă pentru frecările neevaluate și toleranțele de catalog (Îndrumar, pasul 3.2); M_max,mot = 7,16 N·m — cuplul maxim al SM-08-075 (tabelul A.1) ✓;

**(3) Turația:** n_mot = 2461 rot/min (§2.4.1) ≤ n_N = 3000 rot/min (tabelul A.1) ✓;

**(4) Raportul inerțiilor:** J_ext/J_r = 2,8 (calculat mai sus) ≤ 10 ✓; în gol:

$$\frac{J_{ext}}{J_r} = \frac{2{,}49}{1{,}13} = 2{,}2$$

unde: J_ext = 2,49·10⁻⁴ kg·m² — inerția exterioară în gol (§2.5); J_r = 1,13·10⁻⁴ kg·m² (tabelul A.1);

**(5) Frâna:** M_fr = 2,5 N·m (tabelul A.1) ≥ 1,5·M_hold = 0,83 N·m (calculat mai sus) ✓.

Puterea de vârf la motor:

$$P_{varf} = M_{max}\, \Omega_{mot} = 1{,}088\cdot 257{,}7 = 280\ W$$

unde: M_max = 1,088 N·m — cuplul de vârf cerut (tabelul 2.5); Ω_mot = 257,7 rad/s — viteza unghiulară a motorului la 2461 rot/min (§2.5). Încărcarea de 20 % nu este o rezervă „de siguranță", ci prețul raportului inerțiilor: motorul de 0,4 kW ar fi lucrat la 36 % (0,46/1,27), dar cu raportul 11,2.

### 3.2. Axa Y

Datele (§2.5–2.6): M_ech = 0,44 N·m, M_max = 1,19 N·m, n_mot = 2492 rot/min, J_ext = 13,80·10⁻⁴ kg·m² cu piesă, 12,22·10⁻⁴ kg·m² în gol. Aici cuplul nu decide nimic (și motorul de 0,4 kW l-ar da); decide raportul inerțiilor, calculat pentru cei trei candidați — SM-06-040, SM-08-075, SM-10-100:

$$\frac{J_{ext}}{J_r} = \frac{13{,}80}{0{,}28} = 49$$

$$\frac{J_{ext}}{J_r} = \frac{13{,}80}{1{,}13} = 12{,}2$$

$$\frac{J_{ext}}{J_r} = \frac{13{,}80}{2{,}65} = 5{,}2$$

unde: J_ext = 13,80·10⁻⁴ kg·m² — inerția exterioară rotorului, cu piesă: șurubul lung, cupla și masa reflectată prin pasul de 25 mm (§2.5, tabelul 2.4); J_r = 0,28; 1,13; 2,65·10⁻⁴ kg·m² — rotoarele SM-06-040, SM-08-075, SM-10-100 (tabelul A.1). Motorul de 0,4 kW este exclus (49 ✗); cel de 0,75 kW are 12,2 (peste 10, sub 20); cel de 1 kW are 5,2 ✓. Adoptăm **SM-10-100** (tabelele A.1–A.2): P_N = 1,0 kW, M_N = 3,18 N·m, M_max,mot = 9,55 N·m, n_N = 3000 rot/min, I_N = 7,3 A, k_M = 0,44 N·m/A, J_r = 2,65·10⁻⁴ kg·m². Raportul în gol:

$$\frac{J_{ext}}{J_r} = \frac{12{,}22}{2{,}65} = 4{,}6$$

unde: J_ext = 12,22·10⁻⁴ kg·m² — inerția exterioară în gol (§2.5); J_r = 2,65·10⁻⁴ kg·m² (tabelul A.1).

Verificările (pasul 3.2): (1) încălzirea, M_ech = 0,44 N·m (§2.6) ≤ k_amb·M_N = 1,0 · 3,18 = 3,18 N·m ✓, cu încărcarea

$$\frac{M_{ech}}{M_N} = \frac{0{,}44}{3{,}18} = 0{,}14$$

adică 14 %; (2) suprasarcina:

$$1{,}2\, M_{max} = 1{,}2\cdot 1{,}19 = 1{,}43\ N\cdot m \leq M_{max,mot} = 9{,}55\ N\cdot m$$

unde: M_max = 1,19 N·m — cuplul de vârf cerut (tabelul 2.6); M_max,mot = 9,55 N·m — cuplul maxim al SM-10-100 (tabelul A.1) ✓; (3) turația: n_mot = 2492 rot/min (§2.4.2) ≤ n_N = 3000 rot/min ✓; (4) raportul inerțiilor: 5,2 ≤ 10 ✓; (5) fără frână — axa este orizontală, iar la căderea de tensiune căruciorul rămâne pe loc datorită frecării șurubului. Puterea de vârf la motor:

$$P_{varf} = M_{max}\, \Omega_{mot} = 1{,}192\cdot 261{,}0 = 311\ W$$

unde: M_max = 1,192 N·m (tabelul 2.6); Ω_mot = 261,0 rad/s — viteza unghiulară a motorului la 2492 rot/min (§2.5). Alegem un motor de 1 kW pentru un cuplu echivalent de 0,44 N·m ca să avem un rotor destul de greu — situația descrisă în Îndrumar la pasul 3.1.

### 3.3. Axa X

Datele (§2.5–2.6): M_ech = 0,69 N·m, M_max = 1,52 N·m, n_mot = 2761 rot/min, J_ext = 24,61·10⁻⁴ kg·m² cu piesă, 22,81·10⁻⁴ kg·m² în gol. Raportul inerțiilor pentru cei trei candidați — SM-08-075, SM-10-100, SM-10-150:

$$\frac{J_{ext}}{J_r} = \frac{24{,}61}{1{,}13} = 21{,}8$$

$$\frac{J_{ext}}{J_r} = \frac{24{,}61}{2{,}65} = 9{,}3$$

$$\frac{J_{ext}}{J_r} = \frac{24{,}61}{3{,}6} = 6{,}8$$

unde: J_ext = 24,61·10⁻⁴ kg·m² — inerția exterioară rotorului, cu piesă: masa de 133,5 kg reflectată prin curea și reductor (§2.5, tabelul 2.4); J_r = 1,13; 2,65; 3,6·10⁻⁴ kg·m² — rotoarele SM-08-075, SM-10-100, SM-10-150 (tabelul A.1). Motorul de 0,75 kW este exclus (21,8 ✗ — peste 20, și încă cu o transmisie elastică, cureaua la 33 Hz); cel de 1 kW are 9,3 ✓; cel de 1,5 kW, 6,8. Adoptăm **SM-10-100** (datele de catalog ca la axa Y). Raportul în gol:

$$\frac{J_{ext}}{J_r} = \frac{22{,}81}{2{,}65} = 8{,}6$$

unde: J_ext = 22,81·10⁻⁴ kg·m² — inerția exterioară în gol (§2.5); J_r = 2,65·10⁻⁴ kg·m² (tabelul A.1).

Verificările (pasul 3.2): (1) încălzirea, M_ech = 0,69 N·m (§2.6) ≤ k_amb·M_N = 1,0 · 3,18 = 3,18 N·m ✓, cu încărcarea

$$\frac{M_{ech}}{M_N} = \frac{0{,}69}{3{,}18} = 0{,}22$$

adică 22 %; (2) suprasarcina:

$$1{,}2\, M_{max} = 1{,}2\cdot 1{,}52 = 1{,}83\ N\cdot m \leq M_{max,mot} = 9{,}55\ N\cdot m$$

unde: M_max = 1,52 N·m — cuplul de vârf cerut (tabelul 2.6); M_max,mot = 9,55 N·m (tabelul A.1) ✓; (3) turația: n_mot = 2761 rot/min (§2.4.3) ≤ n_N = 3000 rot/min ✓; (4) raportul inerțiilor: 9,3 ≤ 10 ✓ — aproape de limită; dacă acordarea se dovedește dificilă la mijlocul cursei, SM-10-150 (raport 6,8) este alternativa; (5) fără frână. Puterea de vârf la motor:

$$P_{varf} = M_{max}\, \Omega_{mot} = 1{,}521\cdot 289{,}1 = 440\ W$$

unde: M_max = 1,521 N·m (tabelul 2.6); Ω_mot = 289,1 rad/s — viteza unghiulară a motorului la 2761 rot/min (§2.5).

Reductorul RP-060-R, cu motorul adoptat și diagrama finală, se verifică la trei limite (Îndrumar, pasul 3.4): cuplul de vârf la ieșire cu rezerva de 20 %, 1,2·M_out = 18,9 N·m (§2.4.3) ≤ M_max = 30 N·m (tabelul A.3) ✓; cuplul echivalent la ieșire, M_out,ech = 7,1 N·m (§2.4.3) ≤ M_N = 18 N·m ✓; turația de intrare, n_mot = 2761 rot/min ≤ n_in,max = 6000 rot/min ✓. Încărcarea continuă și la vârf:

$$\frac{M_{out,ech}}{M_N} = \frac{7{,}1}{18} = 0{,}39$$

$$\frac{1{,}2\, M_{out}}{M_{max}} = \frac{18{,}9}{30} = 0{,}63$$

unde: M_N = 18 N·m și M_max = 30 N·m — cuplul nominal și cuplul de accelerare admis ale RP-060-R (tabelul A.3). Reductorul este încărcat la 39 % continuu și 63 % la vârf (cu rezerva inclusă) — mărimea imediat inferioară, RP-040 (M_max = 10 N·m), ar fi fost depășită de trei ori.

### 3.4. Bilanțul de putere

Pentru fiecare axă se compară puterea nominală a motorului ales cu puterea de vârf cerută, M_max·Ω_mot (calculată în §3.1–3.3), și cu puterea medie pe ciclu — energia motoare pe ciclu împărțită la T_c (Îndrumar, pasul 3.4). Energia motoare pe ciclu se adună pe fazele în care motorul dă putere (M > 0), cu viteza unghiulară medie Ω_mot/2 pe rampe și Ω_mot la mers uniform; fazele generatoare (M < 0) nu se adună — energia lor merge în rezistorul de frânare (§4.3). Axa Z, ridicarea cu piesă și ridicarea în gol (cuplurile din tabelul 2.5):

$$E = \sum M_i \Omega_i t_i = 1{,}088\cdot 128{,}9\cdot 0{,}2667 + 0{,}647\cdot 257{,}7\cdot 0{,}2667 + 0{,}206\cdot 128{,}9\cdot 0{,}2667 = 89\ J$$

$$E = \sum M_i \Omega_i t_i = 0{,}752\cdot 128{,}9\cdot 0{,}2667 + 0{,}378\cdot 257{,}7\cdot 0{,}2667 + 0{,}004\cdot 128{,}9\cdot 0{,}2667 = 52\ J$$

unde: M_i — cuplul motorului în porțiunile de accelerare, mers uniform și frânare ale ridicării (tabelul 2.5); Ω_i = 128,9 rad/s pe rampe (jumătate din Ω_mot = 257,7 rad/s, §2.5) și 257,7 rad/s la mers uniform; t_i = 0,2667 s — durata porțiunii (§1.4). La portal se adaugă cele două porțiuni de accelerare la coborâre în care motorul împinge sania (tabelul 2.5: +0,187 și +0,010 N·m), cu 6,4 J și 0,3 J; în total 89 + 52 + 6,4 + 0,3 ≈ 148 J pe ciclu, iar puterea medie:

$$P_{med} = \frac{\sum E}{T_c} = \frac{148}{8{,}6} = 17\ W$$

unde: ΣE = 148 J — energia motoare a axei Z pe ciclu (calculată mai sus); T_c = 8,6 s (§1.2). Axele Y și X se calculează identic, cu cuplurile din tabelul 2.6 și cu Ω_mot propriu (261,0 și 289,1 rad/s); rezultatele sunt în tabelul 3.1.

**Tabelul 3.1.** Bilanțul de putere.

| Axa | Motor | P_N [kW] | P_vârf la motor [W] | energia motoare pe ciclu [J] | P_med [W] | M_ech/M_N |
|---|---|---|---|---|---|---|
| Z | SM-08-075 + frână | 0,75 | 280 | 148 | 17 | 20 % |
| Y | SM-10-100 | 1,0 | 311 | 163 | 19 | 14 % |
| X | SM-10-100 | 1,0 | 440 | 459 | 53 | 22 % |
| **total** | | **2,75** | | **770** | **89** | |

Puterea instalată este suma puterilor nominale:

$$P_{inst} = \sum P_N = 0{,}75 + 1{,}0 + 1{,}0 = 2{,}75\ kW$$

unde: P_N = 0,75 kW (SM-08-075, axa Z) și 1,0 kW (SM-10-100, axele Y și X) — puterile nominale ale motoarelor adoptate (tabelul A.1). Puterea mecanică medie este de 89 W, plus pierderile din motoare la menținere — la axa Z curentul de menținere cu piesă:

$$I = \frac{M_{hold}}{k_M} = \frac{0{,}551}{0{,}47} = 1{,}2\ A$$

unde: M_hold = 0,551 N·m — cuplul de menținere cu piesă (§2.6); k_M = 0,47 N·m/A — constanta de cuplu a SM-08-075 (tabelul A.1); adică 23 % din I_N = 5,1 A, timp de 2,7 s pe ciclu. Raportul dintre puterea instalată și cea medie:

$$\frac{P_{inst}}{P_{med}} = \frac{2750}{89} = 31$$

unde: P_inst = 2750 W (calculată mai sus); P_med = 89 W — suma puterilor medii din tabelul 3.1. Raportul de 31 este tipic pentru roboți și justifică alegerea convertoarelor pe curent, nu pe puterea motoarelor. La portal, axa cea mai „muncită" este X (masa cea mai mare și cursa cea mai lungă: 459 J din 770 J pe ciclu), nu Z ca la robotul cilindric — contragreutatea a mutat centrul de greutate al problemei.

---

## 4. Selectarea sistemului de acționare

### 4.1. Argumentarea sistemului servo

Servo este prescris; argumentul cantitativ: axa X cere 1,52 N·m la 2761 rot/min cu o sarcină de 133,5 kg lansată la 1,23 m/s — un motor pas cu pas ar trebui să lucreze sub 600 rot/min (Îndrumar, pasul 3.3), deci raportul de transmisie ar trebui redus de:

$$\frac{n_{mot}}{600} = \frac{2761}{600} = 4{,}6\ ori$$

unde: n_mot = 2761 rot/min — turația cerută motorului axei X la v_max (§2.4.3); 600 rot/min — turația maximă utilă a motorului pas cu pas (Îndrumar, pasul 3.3). Cu o roată de 4,6 ori mai mare sau un reductor cu raportul de 4,6 ori mai mic, raza de raportare crește de 4,6 ori și inerția reflectată de 4,6² ≈ 21 de ori (24,61·10⁻⁴ → ≈ 520·10⁻⁴ kg·m², de o sută de ori rotorul celui mai mare motor pas cu pas din tabelul A.2, J_r = 4,8·10⁻⁴ kg·m²); motorul ar pierde pași la prima cutie mai grea, fără ca cineva să afle înainte de paleta stricată. Reacția de poziție este obligatorie și pentru compensarea elasticității curelei (§2.4.3).

### 4.2. Servoconvertoarele

Familia 3 × 400 V (bus 560 V c.c.), tabelul A.8. Convertorul se alege pe curentul cerut de sarcină (Îndrumar, pasul 4.2): curentul echivalent I_ech = M_ech/k_M și curentul de vârf cu rezerva de 20 %, 1,2·I_v = 1,2·M_max/k_M. Axa Z:

$$I_{ech} = \frac{M_{ech}}{k_M} = \frac{0{,}48}{0{,}47} = 1{,}0\ A$$

$$I_v = \frac{M_{max}}{k_M} = \frac{1{,}09}{0{,}47} = 2{,}3\ A$$

Axa Y:

$$I_{ech} = \frac{M_{ech}}{k_M} = \frac{0{,}44}{0{,}44} = 1{,}0\ A$$

$$I_v = \frac{M_{max}}{k_M} = \frac{1{,}19}{0{,}44} = 2{,}7\ A$$

Axa X:

$$I_{ech} = \frac{M_{ech}}{k_M} = \frac{0{,}69}{0{,}44} = 1{,}6\ A$$

$$I_v = \frac{M_{max}}{k_M} = \frac{1{,}52}{0{,}44} = 3{,}5\ A$$

$$1{,}2\, I_v = 1{,}2\cdot 3{,}5 = 4{,}2\ A$$

unde: M_ech = 0,48; 0,44; 0,69 N·m și M_max = 1,09; 1,19; 1,52 N·m — cuplul echivalent și cuplul de vârf ale axelor Z, Y, X (§2.6); k_M = 0,47 N·m/A (SM-08-075, axa Z) și 0,44 N·m/A (SM-10-100, axele Y și X) — constantele de cuplu (tabelul A.1); 1,2 — rezerva pentru vârf (Îndrumar, pasul 4.2). Pentru toate trei axele este suficient **SC-400-3** (I_N = 3 A, I_max = 9 A, motoare până la 1 kW, chopper intern 100 W, R_min = 100 Ω, EtherCAT, STO): la axa X, cea mai încărcată, I_ech = 1,6 A ≤ I_N = 3 A ✓ (53 %) și 1,2·I_v = 4,2 A ≤ I_max = 9 A ✓. Convertorul este mai mic decât motoarele de 1 kW (I_N = 7,3 A), deci cuplul de vârf disponibil pe Y și X devine cel permis de curentul maxim al convertorului:

$$k_M\, I_{max} = 0{,}44\cdot 9 = 3{,}96\ N\cdot m$$

unde: k_M = 0,44 N·m/A (tabelul A.1); I_max = 9 A — curentul de vârf al SC-400-3 (tabelul A.8); tot peste 1,2·M_max = 1,83 N·m pe X, deci verificarea (2) din §3.3 rămâne trecută și cu convertorul. Trei module de axă SC-400-3 pe magistrala de curent continuu comună, modul de rețea 3 kW cu filtru EMC și chopper de frânare.

### 4.3. Rezistorul de frânare

Energia recuperată de axa Z la fiecare coborâre — energia potențială a masei neechilibrate plus energia cinetică frânată la sfârșitul cursei — se calculează cu (4.1) din Îndrumar, pentru ambele coborâri din ciclu. Cu piesă:

$$E_{gen} = F_G\, h_Z + \frac{1}{2}m\, v_{max}^2 = 201{,}1\cdot 0{,}35 + \frac{1}{2}\cdot 41{,}5\cdot 0{,}656^2 = 79\ J$$

în gol:

$$E_{gen} = F_G\, h_Z + \frac{1}{2}m\, v_{max}^2 = 103{,}0\cdot 0{,}35 + \frac{1}{2}\cdot 31{,}5\cdot 0{,}656^2 = 43\ J$$

unde: F_G = 201,1 N cu piesă, 103,0 N în gol — greutatea neechilibrată, cu contragreutatea scăzută (§2.2); h_Z = 0,35 m — cursa axei Z (fișa individuală); m = m_ΣZ = 41,5 kg cu piesă, 31,5 kg în gol — masa în mișcare, contragreutatea inclusă (§2.1); v_max = 0,656 m/s — viteza maximă (§1.4). Termenii, separat: potențial 70 J și cinetic 9 J cu piesă, 36 J și 7 J în gol. Pe ciclu, în total:

$$\sum E_{gen} = 79 + 43 = 122\ J$$

Puterea de vârf a axei Z, la coborârea cu piesă în mers uniform, când toată puterea F_G·v_max este generată:

$$P_{gen,max} = F_G\, v_{max} = 201{,}1\cdot 0{,}656 = 132\ W$$

unde: F_G = 201,1 N (§2.2); v_max = 0,656 m/s (§1.4). Rezistorul trebuie să poată prelua acest vârf, deci:

$$R \leq \frac{U_{dc}^2}{P_{gen,max}} = \frac{560^2}{132} = 2376\ \Omega$$

unde: U_dc = 560 V — tensiunea nominală a circuitului intermediar al familiei 3 × 400 V (tabelul A.8); P_gen,max = 132 W (calculată mai sus). Spre deosebire de exemplul nr. 1, aici energia cinetică a axelor orizontale nu este neglijabilă. Axa X, la fiecare oprire din v_max, cu piesă:

$$E = \frac{1}{2}m_{\Sigma X}\, v_{max}^2 = \frac{1}{2}\cdot 133{,}5\cdot 1{,}227^2 = 100\ J$$

Axa Y:

$$E = \frac{1}{2}m_{\Sigma Y}\, v_{max}^2 = \frac{1}{2}\cdot 63{,}5\cdot 1{,}038^2 = 34\ J$$

unde: m_ΣX = 133,5 kg și m_ΣY = 63,5 kg — masele în mișcare cu piesă (§2.1; acoperitor și pentru întoarcerea în gol); v_max = 1,227 m/s (X) și 1,038 m/s (Y) — vitezele maxime (§1.4). Fiecare axă orizontală are două opriri pe ciclu, deci pe ciclu:

$$\sum E = 122 + 2\cdot 100 + 2\cdot 34 = 390\ J$$

calculat acoperitor (frecarea și randamentul transmisiilor rețin de fapt o parte). Puterea medie de frânare:

$$P_{br,med} = \frac{\sum E}{T_c} = \frac{390}{8{,}6} = 45\ W$$

unde: ΣE = 390 J — energia recuperată pe ciclu de toate axele (calculată mai sus); T_c = 8,6 s (§1.2); condiția P_br,med = 45 W ≤ P_br = 100 W ✓ (rezistorul intern al modulului de rețea, tabelul A.8). Puterea de vârf a frânării axei X, la începutul frânării cu piesă, când forța de frânare a motorului lucrează la v_max:

$$P = (F_{din} - F_f)\, v_{max} = (223{,}4 - 73{,}1)\cdot 1{,}227 = 184\ W$$

unde: F_din = 223,4 N — forță dinamică cu piesă (§2.3); F_f = 73,1 N — frecarea, care ajută la frânare (§2.2); v_max = 1,227 m/s (§1.4). Este peste vârful axei Z (132 W) — la portal rezistorul se dimensionează după axa lungă, nu după cea verticală; rezistorul poate avea orice valoare între R_min = 100 Ω și 560²/184 ≈ 1700 Ω. Se verifică și că frânarea axei X nu coincide cu ridicarea axei Z (ciclograma: nu coincid), deci energia recuperată nu poate fi consumată de altă axă în același moment — ea merge în rezistor.

### 4.4. Traductoarele de poziție

Adoptăm encodere absolute multitură **EA-20-12** (2²⁰ poziții/rot × 4096 ture) integrate în motoare, pe toate axele: robotul poate fi oprit oriunde (inclusiv cu cutia în prehensor) și repornit fără referențiere. Rezoluția cerută la organul de lucru este a cincea parte din repetabilitate:

$$\frac{\Delta s}{5} = \frac{0{,}15}{5} = 0{,}03\ mm$$

unde: Δs = 0,15 mm — repetabilitatea de poziționare cerută la prehensor (fișa individuală). Rezoluția obținută, cu (4.2) din Îndrumar — axele Z și Y (deplasarea la o rotație a motorului este pasul șurubului):

$$\Delta s_{rez} = \frac{P}{2^{20}} = \frac{16}{1\,048\,576} = 1{,}5\cdot 10^{-5}\ mm$$

$$\Delta s_{rez} = \frac{P}{2^{20}} = \frac{25}{1\,048\,576} = 2{,}4\cdot 10^{-5}\ mm$$

axa X (deplasarea căruciorului la o rotație a motorului este circumferința roții împărțită la raportul reductorului):

$$\Delta s_{rez} = \frac{\pi\, d_p/i}{2^{20}} = \frac{\pi\cdot 101{,}86/12}{1\,048\,576} = 2{,}5\cdot 10^{-5}\ mm$$

unde: P = 16 mm (Z, §2.4.1) și 25 mm (Y, §2.4.2) — pașii șuruburilor; 2²⁰ = 1 048 576 — numărul de poziții pe rotație al encoderului absolut de 20 de biți EA-20-12 (tabelul A.10); d_p = 101,86 mm — diametrul primitiv al roții (§2.4.3); i = 12 — raportul reductorului (§2.4.3); deplasarea pe rotația motorului axei X este πd_p/i = 26,7 mm. Toate ≪ 0,03 mm ✓.

Pe axa X, encoderul de pe motor nu vede alungirea curelei, F/c. La forța de accelerare, cu rigiditatea de la capătul cursei și de la mijlocul ei (§2.4.3):

$$\frac{F}{c} = \frac{296{,}5}{5{,}74\cdot 10^6} = 0{,}05\ mm$$

$$\frac{F}{c} = \frac{296{,}5}{1{,}52\cdot 10^6} = 0{,}19\ mm$$

unde: F = 296,5 N — forța de vârf la accelerare cu piesă (tabelul 2.2); c = 5,74·10⁶ N/m la capătul cursei, respectiv 1,52·10⁶ N/m la mijloc — rigiditatea curelei AT10-32 redusă la cărucior (§2.4.3); rezultatul iese în metri (5·10⁻⁵, respectiv 1,9·10⁻⁴ m) și se scrie în milimetri. Alungirea statică la mijlocul cursei, 0,19 mm, este peste ±0,15 mm! Concluzie de proiectare: poziționarea finală la B se face după ce accelerația a încetat (fereastra de „poziție atinsă" cu timp de stabilizare), iar pentru precizie garantată în tot spațiul de lucru se prevede o riglă liniară (encoder liniar magnetic, rezoluție 5 µm) pe axa X, cu buclă de poziție închisă pe riglă și buclă de viteză pe motor („buclă dublă"). O includem în lista de aparate ca opțiune recomandată.

### 4.5. Alimentarea și lista de aparate

Puterea instalată este P_inst = 2,75 kW (§3.4); puterea aparentă cerută rețelei se estimează cu randamentul global și factorul de putere al redresorului, redusă cu factorul de simultaneitate al ciclului intermitent (Îndrumar, pasul 4.5):

$$S = \frac{P_{inst}}{\eta\cos\varphi}\cdot 0{,}7 = \frac{2{,}75}{0{,}85\cdot 0{,}9}\cdot 0{,}7 = 2{,}5\ kVA$$

unde: P_inst = 2,75 kW — suma puterilor nominale ale motoarelor (§3.4); η = 0,85 — randamentul global motor + convertor (valoare adoptată, Îndrumar, pasul 4.5); cos φ = 0,9 — factorul de putere al redresorului cu bobină de rețea (valoare adoptată, Îndrumar, pasul 4.5); 0,7 — factorul de simultaneitate, pentru că axele nu accelerează toate în același timp (valoare adoptată din intervalul 0,6–0,7 al Îndrumarului; la portal X și Y accelerează simultan, de aceea am luat capătul de sus al intervalului). Curentul de linie corespunzător:

$$I = \frac{S}{\sqrt{3}\, U} = \frac{2500}{\sqrt{3}\cdot 400} = 3{,}6\ A$$

unde: S = 2500 VA (calculată mai sus); U = 400 V — tensiunea de linie a rețelei (fișa individuală).

Întreruptor 3P 16 A curba C (curba C pentru curentul de încărcare a condensatoarelor busului la pornire), diferențial tip B 30 mA, modul de rețea 3 kW cu filtru EMC, sursă 24 V / 5 A, cabluri ecranate flexibile în lanțuri portcablu pe X și Y.

**Tabelul 4.1.** Lista de aparate.

| Poz. | Denumire | Tip | Parametri | Buc. |
|---|---|---|---|---|
| 1 | servomotor axa Z, cu frână și encoder absolut | SM-08-075 + frână | 0,75 kW, 2,39 N·m, M_fr 2,5 N·m | 1 |
| 2 | servomotor axa Y, cu encoder absolut | SM-10-100 | 1,0 kW, 3,18 N·m | 1 |
| 3 | servomotor axa X, cu encoder absolut | SM-10-100 | 1,0 kW, 3,18 N·m | 1 |
| 4 | reductor planetar axa X, joc redus | RP-060-R, i = 12 | 18 / 30 N·m, 5 arcmin | 1 |
| 5 | roți dințate AT10 z = 32, b = 32 mm | — | d_p 101,9 mm | 2 |
| 6 | curea dințată AT10-32, L ≈ 4,5 m (2 · 2,1 m + πd_p) | AT10-32 | F_adm 1200 N | 1 |
| 7 | șurub cu bile axa Y, cu piuliță și lagăre | ȘB 25×25, L = 1050 mm | C_a 16 000 N | 1 |
| 8 | șurub cu bile axa Z, cu piuliță și lagăre | ȘB 16×16, L = 500 mm | C_a 6400 N | 1 |
| 9 | contragreutate 10,5 kg cu rolă și cablu | — | — | 1 |
| 10 | cuplă elastică cu burduf | — | — | 2 |
| 11 | modul de rețea cu filtru EMC și chopper de frânare | 3 × 400 V | 3 kW, rezistor intern 100 W | 1 |
| 12 | modul de axă (servoconvertor) | SC-400-3 | 3 / 9 A, EtherCAT, STO | 3 |
| 13 | riglă liniară magnetică axa X (opțiune recomandată) | 5 µm | 2 m | 1 |
| 14 | PLC cu funcții de mișcare, master EtherCAT | — | 3 axe, ciclu 1 ms | 1 |
| 15 | module I/O digitale | 24 V | 16 DI + 16 DO | 1 |
| 16 | panou operator HMI | 7" | — | 1 |
| 17 | releu de siguranță | PL d, cat. 3 | 2 canale | 1 |
| 18 | buton de oprire de urgență | 2 NC | — | 2 |
| 19 | scanner laser de siguranță (zona conveiorului) + gard cu ușă interblocată (restul) | 2 câmpuri | — | 1 + 1 |
| 20 | limitator de cursă de siguranță | NC | — | 6 |
| 21 | senzor inductiv de referință | PNP | — | 3 |
| 22 | prehensor cu vacuum, ejector, senzor de vacuum | — | 10 kg | 1 |
| 23 | senzor optic „cutie în A" | PNP | — | 1 |
| 24 | sursă 24 V c.c. | 5 A | — | 1 |
| 25 | întreruptor automat 3P + diferențial tip B | 16 A, 30 mA | — | 1 + 1 |
| 26 | coloană de semnalizare | 24 V | — | 1 |
| 27 | contactor principal (treapta a doua a opririi de urgență), cu contact auxiliar de diagnoză | 3P, AC-3 | 12 A, bobină 24 V c.c. | 1 |
| 28 | panou mobil de reglaj cu butoane cu acționare menținută (hold-to-run) și dispozitiv de validare (enabling switch); butoane START/STOP/RESET, comutator de mod cu cheie | — | 24 V c.c. | 1 |

---

## 5. Schema de comandă și automatizare

### 5.1. Arhitectura

PLC cu funcții de mișcare (poz. 14), master EtherCAT, către cele trei module de axă, modulele I/O, HMI și circuitul de siguranță; interfață cu conveiorul (senzor „cutie în A", comanda de oprire a conveiorului) și cu sistemul de paletizare (lista pozițiilor B pentru fiecare cutie din strat, primită de la calculatorul liniei). Referințele de poziție ale axelor X și Y se generează interpolat, astfel încât ambele să ajungă în B în același moment: axa Y, mai rapidă, primește un profil întins pe timpul axei X, 2,2 s — acesta este modul sincronizat. Cu (1.2) din Îndrumar, viteza și accelerația axei Y în acest mod:

$$v_{max} = \frac{3S}{2t} = \frac{3\cdot 0{,}9}{2\cdot 2{,}2} = 0{,}61\ m/s$$

$$a = \frac{9S}{2t^2} = \frac{9\cdot 0{,}9}{2\cdot 2{,}2^2} = 0{,}84\ m/s^2$$

unde: S = S_Y = 0,9 m — cursa axei Y (fișa individuală); t = t_X = 2,2 s — timpul axei X, care devine timpul comun al deplasării (fișa individuală). Față de 1,038 m/s și 2,40 m/s² (§1.4), forța dinamică a axei Y scade de 2,9 ori; în calculul de dimensionare am folosit, acoperitor, timpul de 1,3 s din fișă, pentru că axa Y trebuie să poată lucra și singură, la timpul ei (de exemplu la corecțiile de poziție pe paletă).

### 5.2. Structura de reglare a axelor

Cascada curent-viteză-poziție (fig. 5.1) cu feed-forward; benzi: curent 1,5 kHz; viteză 150–250 Hz pe Z și Y (șurub, rapoarte de inerție 2,8 și 5,2), dar numai 15–30 Hz pe X, unde cureaua (f_e = 33 Hz la capătul cursei, 17 Hz la mijloc) cere ca bucla de viteză să rămână sub frecvența proprie, iar cea de poziție sub o treime din ea, adică la ≈ 5 Hz în varianta cu encoder pe motor; de aici nevoia riglei liniare și a acordării „pe poziție" la portalurile lungi; poziție 20–40 Hz pe Z, Y și 5–10 Hz pe X. Acordare prin autotuning cu cutia în prehensor și căruciorul la mijlocul cursei X (cazul cel mai elastic), apoi verificare la capete.

**Figura 5.1.** Structura de reglare în cascadă a unei axe.

### 5.3. Secvența ciclului și lista de intrări/ieșiri

Diagrama stărilor (fig. 5.2) este cea din Îndrumar, cu X și Y în locul lui θ și R și cu două stări suplimentare: „așteptare cutie în A" (conveiorul aduce cutia) și „strat complet" (schimbarea paletei, cerută de sistemul de paletizare). Interblocări: coborârea la A numai cu cutie prezentă și X, Y în fereastră; coborârea la B numai dacă poziția B este validă (în interiorul paletei) și paleta este prezentă; eliberarea numai la viteză zero; ridicarea din B cu întârziere de 100 ms după eliberare (destinderea cutiei). Intrări: referință ×3, limitatoare (prin releul de siguranță), cutie în A, paletă prezentă, vacuum OK, START/STOP/RESET, AUTO/MANUAL, ușă/scanner (prin siguranță); ieșiri: vacuum ON/OFF, ejector, oprire conveior, lămpi, sirenă, „cutie depusă"; pe magistrală: referințe, poziții, cupluri, stări, STO-feedback.

**Figura 5.2.** Diagrama stărilor ciclului (cu X, Y în locul axelor θ, R): S0 repaus/inițializare → S1 coborâre Z la A → S2 prindere (t_p) → S3 ridicare Z → S4 X + Y spre B → S5 coborâre Z la B → S6 eliberare (t_p) → S7 ridicare Z → S8 X + Y spre A (gol) → S9 contor cicluri N = N + 1 → S0. Din orice stare: OPRIRE DE URGENȚĂ / STO / limitator de cursă → S0 (frâna Z închisă, ieșiri de mișcare = 0, alarmă).

### 5.4. Referențierea, limitele software, distanțele de frânare

Referențiere pe senzorii inductivi + impulsul de zero, o singură dată (encodere absolute). Marja dintre limita software și limitatorul hard este o distanță de frânare (Îndrumar, pasul 5.4). Cu decelerația profilului, s_fr = v²_max/(2a), pe axele Z, Y și X:

$$s_{fr} = \frac{v_{max}^2}{2a} = \frac{0{,}656^2}{2\cdot 2{,}46} = 0{,}09\ m$$

$$s_{fr} = \frac{v_{max}^2}{2a} = \frac{1{,}038^2}{2\cdot 2{,}40} = 0{,}22\ m$$

$$s_{fr} = \frac{v_{max}^2}{2a} = \frac{1{,}227^2}{2\cdot 1{,}67} = 0{,}45\ m$$

unde: v_max = 0,656; 1,038; 1,227 m/s — vitezele maxime ale axelor Z, Y, X (§1.4); a = 2,46; 2,40; 1,67 m/s² — accelerația profilului, folosită și la frânare (§1.4). Pe axa X 0,45 m este prea mult pentru a fi lăsat ca rezervă mecanică; de aceea oprirea la limita software se face cu decelerația maximă a acționării, limitată de curentul maxim al convertorului. Cuplul disponibil și decelerația corespunzătoare, acoperitor, fără ajutorul frecării:

$$k_M\, I_{max} = 0{,}44\cdot 9 = 3{,}96\ N\cdot m$$

$$a_{qs} = \frac{k_M\, I_{max}\, r_{red}}{J_\Sigma} = \frac{3{,}96\cdot 4{,}244\cdot 10^{-3}}{27{,}26\cdot 10^{-4}} = 6{,}2\ m/s^2$$

Distanța de frânare cu această decelerație:

$$s_{fr} = \frac{v_{max}^2}{2a_{qs}} = \frac{1{,}227^2}{2\cdot 6{,}2} = 0{,}12\ m$$

unde: k_M = 0,44 N·m/A — constanta de cuplu a SM-10-100 (tabelul A.1); I_max = 9 A — curentul de vârf al SC-400-3 (tabelul A.8); r_red = 4,244·10⁻³ m — raza de raportare a axei X (§2.4.3); J_Σ = 27,26·10⁻⁴ kg·m² — inerția totală redusă, cu piesă (§2.5); v_max = 1,227 m/s (§1.4). Decelerația de 6,2 m/s² este de 3,7 ori accelerația profilului — în intervalul 2–3 recomandat de Îndrumar (pasul 5.4) ar fi 3,3–5 m/s², deci convertorul permite chiar mai mult; o luăm ca limită superioară. Limitele software se fixează cu 0,15 m înaintea limitatoarelor hard:

$$s_{fr} + 0{,}03 = 0{,}12 + 0{,}03 = 0{,}15\ m$$

unde: s_fr = 0,12 m — distanța de frânare la decelerația maximă (calculată mai sus); 0,03 m — rezerva pentru timpul de reacție al controlerului și toleranța senzorilor (valoare adoptată — nu „50 mm din obișnuință"); limitatoarele hard declanșează STO, iar tampoanele mecanice se dimensionează pentru energia reziduală a căruciorului la viteza rămasă după 0,15 m de frânare (mult sub cei 100 J ai energiei cinetice totale de la 1,23 m/s, §4.3; tampoane de poliuretan de 50 mm). Pe axele Z și Y, cu șurub, aceeași regulă dă marje mai mici (0,09 și 0,22 m la decelerația profilului, de trei ori mai puțin la oprire rapidă), iar lungimile șuruburilor (L = S + 0,15 m, §2.4) le cuprind. Parametrii ciclului: pozițiile A și B (B din lista de paletizare), înălțimea de transport, timpii de vacuum.

---

## 6. Protecții și siguranță

### 6.1. Protecțiile echipamentului

Ca în exemplul nr. 1, cu valorile portalului. Pe alimentare: întreruptor automat 3P 16 A, protecție diferențială de tip B, filtru EMC în modulul de rețea. În modulele de axă: limitarea curentului la I_max al motorului (15,3 A pe Z, 21,9 A pe Y și X, tabelul A.1); convertorul SC-400-3 limitează însă la 9 A, ceea ce pe motoarele de 1 kW corespunde la cuplul (§4.2):

$$k_M\, I_{max} = 0{,}44\cdot 9 = 3{,}96\ N\cdot m$$

adică, față de cuplurile de vârf cerute pe X și pe Y:

$$\frac{k_M\, I_{max}}{M_{max}} = \frac{3{,}96}{1{,}52} = 2{,}6$$

$$\frac{k_M\, I_{max}}{M_{max}} = \frac{3{,}96}{1{,}19} = 3{,}3$$

unde: k_M = 0,44 N·m/A — constanta de cuplu a SM-10-100 (tabelul A.1); I_max = 9 A — curentul de vârf al SC-400-3 (tabelul A.8); M_max = 1,52 N·m (X) și 1,19 N·m (Y) — cuplurile de vârf cerute (tabelul 2.6): suficient. Mai departe: modelul termic I²t; PTC; eroarea de urmărire (prag 3 mm pe X, 2 mm pe Y și Z — detectează cutia blocată, coliziunea, cureaua slăbită); limitarea de cuplu la 1,5·M_max, care protejează cureaua și reductorul la coliziunea cu o cutie deplasată, pe cele trei axe:

$$1{,}5\,M_{max} = 1{,}5\cdot 1{,}09 = 1{,}6\ N\cdot m$$

$$1{,}5\,M_{max} = 1{,}5\cdot 1{,}19 = 1{,}8\ N\cdot m$$

$$1{,}5\,M_{max} = 1{,}5\cdot 1{,}52 = 2{,}3\ N\cdot m$$

unde: M_max = 1,09 N·m (Z), 1,19 N·m (Y), 1,52 N·m (X) — cuplurile de vârf cerute, din diagramele de sarcină (tabelele 2.5–2.6); 1,5 — coeficientul ales din intervalul 1,2–1,5 recomandat de Îndrumar (pasul 6.1; valoare adoptată, ca oprirea rapidă să nu declanșeze limita). Pe X limita de cuplu de la motor ține cuplul la ieșirea reductorului sub:

$$M_{out} = 1{,}5\,M_{max}\cdot i\,\eta_{red} = 2{,}3\cdot 12\cdot 0{,}94 = 26\ N\cdot m$$

unde: 1,5M_max = 2,3 N·m — limita de cuplu de pe axa X (calculată mai sus); i = 12 și η_red = 0,94 — reductorul RP-060-R (§2.4.3); adică sub cei 30 N·m admiși de RP-060-R ✓ și sub forța admisă a curelei (F_adm = 1200 N, adică 1200 · 0,05093 = 61 N·m la roată). Supravegherea tensiunii curelei (senzor de rupere/întindere pe rola de întindere — la portaluri obligatoriu, ruperea curelei lasă căruciorul liber); tampoane de capăt. Frâna Z, comandată de convertor, cu test la pornire — motorul aplică, cu frâna închisă, cuplul de test:

$$1{,}3\,M_{hold} = 1{,}3\cdot 0{,}551 = 0{,}72\ N\cdot m$$

unde: M_hold = 0,551 N·m — cuplul de menținere cu piesă (§2.6); 1,3 — coeficientul de test (valoare adoptată: peste cuplul de menținere, sub cuplul frânei), și verifică lipsa mișcării; închidere la cădere de rețea — contragreutatea de 50 % nu ține sania: la cădere de tensiune sania cu cutia (31 kg) cade cu 10,5 kg contragreutate, deci frâna preia, cu (2.16):

$$M_{hold} = \frac{F_G\, r_{red}}{\eta} = \frac{201{,}1\cdot 2{,}546\cdot 10^{-3}}{0{,}93} = 0{,}55\ N\cdot m$$

unde: F_G = 201,1 N — greutatea neechilibrată cu piesă (§2.2); r_red = 2,546·10⁻³ m (§2.4.1); η = 0,93 (tabelul A.5); față de M_fr = 2,5 N·m disponibili (tabelul A.1), rezervă de 4,5 ori.

### 6.2. Funcțiile de siguranță

Pericolele identificate (ISO 12100): lovirea de portalul în mișcare, prinderea între cărucior și stâlp, căderea axei Z, căderea cutiei. Energia cinetică a căruciorului X cu piesă, la viteza maximă:

$$E = \frac{1}{2}m_{\Sigma X}\, v_{max}^2 = \frac{1}{2}\cdot 133{,}5\cdot 1{,}227^2 = 100\ J$$

unde: m_ΣX = 133,5 kg — masa în mișcare a axei X cu piesă (§2.1); v_max = 1,227 m/s — viteza maximă (§1.4); la care se adaugă componenta axei Y (34 J, §4.3) — de aceea operatorul nu are ce căuta în zona portalului în funcționare automată. Funcțiile (fig. 6.1), proiectate la PL d, categoria 3 (ISO 13849-1), conform ISO 10218-1/-2: oprire de urgență de categoria 1 (SS1 → STO după 0,5 s, frâna Z, contactorul principal, poz. 27, după 1 s); STO pe două canale la fiecare modul de axă; protecția operatorului — scanner laser cu două câmpuri la zona conveiorului (unde operatorul intervine la blocaje: câmpul de avertizare trece robotul pe SLS ≤ 250 mm/s, câmpul de protecție îl oprește) și gard cu ușă interblocată cu blocare pe restul perimetrului (schimbarea paletei se face prin ușa cu interblocare, robotul oprit în STO); limite de cursă pe două trepte (software, apoi limitatoare hard → STO) plus tampoanele mecanice; mod manual cu SLS și acționare menținută (hold-to-run) de pe panoul mobil cu validare (poz. 28); resetare manuală de la panoul din afara zonei. Limita SLS se parametrizează la motor; pe axele Z și Y, cu pasul șurubului:

$$n = \frac{60\, v}{P} = \frac{60\cdot 0{,}25}{0{,}016} = 937{,}5\ rot/min$$

$$n = \frac{60\, v}{P} = \frac{60\cdot 0{,}25}{0{,}025} = 600\ rot/min$$

pe axa X, la roată și la motor:

$$n_r = \frac{60\, v}{\pi\, d_p} = \frac{60\cdot 0{,}25}{\pi\cdot 0{,}10186} = 46{,}9\ rot/min$$

$$n_{mot} = n_r\, i = 46{,}9\cdot 12 = 563\ rot/min$$

deci pragurile SLS: ≈ 940 rot/min la motorul Z, 600 rot/min la motorul Y și ≈ 560 rot/min la motorul X, unde: v = 0,25 m/s — viteza limitată sigur la organul de lucru (ISO 10218-1, viteza redusă de reglaj); P = 0,016 m (Z, §2.4.1) și 0,025 m (Y, §2.4.2) — pașii șuruburilor; d_p = 0,10186 m — diametrul primitiv al roții de curea (§2.4.3); i = 12 — raportul reductorului (§2.4.3). Standard: ISO 12100, ISO 10218-1/-2, ISO 13849-1 (PL d, cat. 3), EN 60204-1, IEC 61800-5-2, IEC 61496-3 (scanner).

**Figura 6.1.** Arhitectura funcțiilor de siguranță.

---

## Concluzii

Soluția: axa Z — SM-08-075 cu frână, ȘB 16×16, contragreutate 10,5 kg, M_ech = 0,48 N·m (20 %), raport 2,8; axa Y — SM-10-100, ȘB 25×25 de 1,05 m, M_ech = 0,44 N·m (14 %), raport 5,2; axa X — SM-10-100, reductor RP-060-R i = 12 (joc redus), roți z = 32, curea AT10-32, M_ech = 0,69 N·m (22 %), raport 9,3; trei SC-400-3, encodere absolute, riglă liniară recomandată pe X, PLC cu funcții de mișcare + EtherCAT, PL d cat. 3. Putere instalată 2,75 kW, medie 89 W, productivitate 419 cicluri/h.

Trei lucruri au decis proiectul, toate diferite de cele ale robotului cilindric. La axa Z, contragreutatea de 50 % a redus cu o treime cuplul de menținere și cuplul echivalent (0,83 → 0,55 N·m, 0,72 → 0,48 N·m), dar a mărit masa accelerată cu 10,5 kg: raportul inerțiilor motorului de 0,4 kW a urcat de la 8,8 la 11,2, iar la coborârea în gol motorul ajunge să împingă sania. Rezultatul este contraintuitiv: fără contragreutate motorul de 0,4 kW ar fi trecut toate verificările, cu ea am rămas la 0,75 kW. Echilibrarea completă (α = 1) nu ar ajuta, piesa de 10 kg rămânând neechilibrată; echilibrarea pneumatică ar aduce reducerea forței statice fără masă suplimentară. La axa Y, lungimea șurubului (1 m) a impus diametrul de 25 mm (turația critică) și, prin pasul de 25 mm, o inerție reflectată care a cerut motorul de 1 kW — la o cursă de 1,2 m șurubul ar trebui înlocuit cu curea. La axa X, cureaua de 2 m are frecvența proprie de 33 Hz la capăt și 17 Hz la mijloc (cu lățimea de 32 mm, aleasă tocmai pentru rigiditate); aceasta limitează banda regulatoarelor și face necesară rigla liniară pentru precizia de ±0,15 mm în tot spațiul de lucru — cheltuiala pe care o economisește cureaua față de o cremalieră se plătește parțial în traductor.

Dacă productivitatea ar trebui mărită cu 30 % (ciclu de 6,6 s în loc de 8,6 s), axa critică ar fi X, al cărei timp de 2,2 s domină ciclul: ar trebui coborât la 1,2 s, ceea ce înseamnă, cu (1.2), o accelerație de:

$$a = \frac{9S}{2t^2} = \frac{9\cdot 1{,}8}{2\cdot 1{,}2^2} = 5{,}6\ m/s^2$$

unde: S = 1,8 m — cursa axei X (fișa individuală); t = 1,2 s — timpul cerut de ciclul de 6,6 s; peste cei 4 m/s² pe care îi suportă cutia în ventuză (timpul minim este 1,42 s, §1.4) — cu acest prehensor mișcarea este pur și simplu imposibilă. Ce se poate obține cu prehensorul actual este mai puțin — la 1,7 s:

$$a = \frac{9S}{2t^2} = \frac{9\cdot 1{,}8}{2\cdot 1{,}7^2} = 2{,}8\ m/s^2$$

unde: S = 1,8 m (fișa individuală); t = 1,7 s — timpul ales peste t_min = 1,42 s, cu rezervă. Forța de accelerare devine 133,5 · 2,8 + 73,1 = 447 N, cuplul de vârf ≈ 2,3 N·m (încă sub M_max,mot = 9,55 N·m, dar peste limita de cuplu de 2,3 N·m din §6.1, care ar trebui ridicată), productivitatea crește cu 13 % (T_c = 7,6 s, 474 cicluri/h), iar frecvența proprie a curelei devine insuficientă pentru poziționarea în timp util; pentru un salt real ar trebui un prehensor cu forță de reținere mai mare și, pe axa X, cremaliera cu pinion, ca la variantele 12, 15 și 18. Pe standul de probe se verifică: răspunsul la treaptă al axei X la capătul și la mijlocul cursei, eroarea de poziționare la B cu și fără riglă, temperatura motorului X după o oră, secvența E-stop → SS1 → STO, testul frânei Z.

## Bibliografie

1. Turcanu A. *AETRI — Proiect de an. Îndrumar de proiectare.* UTM/FEIE, 2026.
2. Turcanu A. *AETRI — Proiect de an. Exemplul rezolvat nr. 1 (V0, robot cilindric).* UTM/FEIE, 2026.
3. Turcanu A. *AETRI — suport de curs, temele 1–7.* UTM/FEIE, 2026.
4. Todos P. *Acționarea electrică și automatizarea mecanismelor industriale tipice și a roboților.* Manuscris, UTM, 2022.
5. ISO 10218-1:2025; ISO 10218-2:2025; ISO 13849-1:2023; EN 60204-1:2018; IEC 61800-5-2:2016; IEC 61496-1:2020; IEC 61496-3:2018 (echipamente de protecție electrosensibile; partea 3: scannere laser).
6. Catalog didactic de componente, Îndrumar, anexa A.

## Anexa A. Extrase de catalog pentru componentele alese

| Componenta | Date de catalog |
|---|---|
| SM-08-075 | 0,75 kW; 3000 rot/min; M_N 2,39 N·m; M_max 7,16 N·m; I_N 5,1 A; k_M 0,47 N·m/A; J_r 1,13·10⁻⁴ kg·m²; frână 2,5 N·m (J_fr 0,09·10⁻⁴) |
| SM-10-100 | 1,0 kW; 3000 rot/min; n_max 4500; M_N 3,18 N·m; M_max 9,55 N·m; I_N 7,3 A; I_max 21,9 A; k_M 0,44 N·m/A; J_r 2,65·10⁻⁴ kg·m²; 4,3 kg; flanșă 100 mm |
| RP-060-R | i = 12 (2 trepte); M_N 18 N·m; M_max 30 N·m; J₂ 0,08·10⁻⁴ kg·m²; η 0,94; joc 5 arcmin (varianta cu joc redus); n_in,max 6000; 1,0 kg |
| ȘB 25×25 | d_r 20,5 mm; C_a 16 000 N; C_0a 28 000 N; J' 3,0·10⁻⁴ kg·m²/m; η 0,93 |
| ȘB 16×16 | d_r 12,5 mm; C_a 6400 N; C_0a 10 800 N; J' 0,5·10⁻⁴ kg·m²/m; η 0,93 |
| AT10-32 | b = 32 mm; F_adm 1200 N; c_sp 0,80·10⁶ N; 0,14 kg/m; roți z = 32, d_p = 101,9 mm (AT10-25: 900 N, 0,62·10⁶ N — respinsă la rigiditate) |
| SC-400-3 | 3 × 400 V; 3 / 9 A; ≤ 1 kW; chopper intern 100 W; R_min 100 Ω; U_dc 560 V; STO; EtherCAT |
