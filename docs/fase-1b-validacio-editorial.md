# Fase 1B — Validació editorial, benchmark i mostra d'agenda

> **Projecte**: `cristinencs.` · Guia independent de Santa Cristina d'Aro  
> **Data de verificació**: 31 de desembre de 2026  
> **Branca**: `feat/mostra-completa`

---

## 1. Benchmark real de 3 tasques d'usuari

Comparativa feta sobre les webs en directe (`santacristina.cat`, `visitsantacristina.cat`, `ganxons.com/ca/`):

| Tasca d'usuari | `santacristina.cat` | `visitsantacristina.cat` | `ganxons.com/ca/` (Referent) | Solució a `cristinencs.` |
| :--- | :--- | :--- | :--- | :--- |
| **1. "Tinc 2 hores amb nens, què faig?"** | Llistat mensual cronològic en text pla i PDFs sense filtres per durada o edat. | Llistats d'equipaments/rutes sense durada ni connexió amb l'agenda del dia. | Acordió *"Un dia a..."* + *"48 hores"* + plans familiars. | Targetes a portada per **durada i companyia** + fitxes amb distància/desnivell/aptitud real verificada. |
| **2. "Com arribo a Cala Canyet / Vallpresona des del nucli?"** | No és el seu focus turístic. | Explica la carretera GI-682 entre Sant Feliu i Tossa, però té *Lorem ipsum* a `/platges/`. | Secció específica de cales amb accés i serveis. | Fitxa dedicada a les cales de l'Ardenya diferenciant **Cala Canyet** de **Platja/Cala de Canyerets** i **Vallpresona**, accés per carretera des de Sant Cristina via Sant Feliu (GI-682) i avís estacional d'aparcament. |
| **3. "S'ha canviat l'hora o cancel·lat un acte avui?"** | Fitxes puntuals + pàgina mensual + PDFs; detectades inconsistències d'origen (p. ex. *"Divendres 3 de gener"* el 2027, que és diumenge). | No té agenda diària municipal. | Destacat d'avui + llistat propers dies amb font oficial. | `eventId` + `sessionId`, hora `Europe/Madrid`, estat explícit (`scheduled` / `postponed` / `cancelled`), `lastVerifiedAt` visible i degradació segura sense etiqueta "Avui" si les dades caduquen. |

---

## 2. Mostra real d'actes verificats (`santacristina.cat/actualitat/agenda-mes/`)

Mostra extreta de la programació oficial consultada el 31/12/2026:

1. **Revetlla de Cap d'Any** (`revetlla-cap-dany-2027`) — 1 de gener de 2027, obertura 23:30 h, campanades 00:00 h, DJ a partir de les 00:30 h · Espai Ridaura · Preu: `unknown` (no especificat a la fitxa mensual, no assumir gratuït).
2. **Concert de Cap d'Any — Orquestra Simfònica del Vallès** (`concert-cap-dany-osv-2027`) — **Diumenge** 3 de gener de 2027 (corregit el dia de la setmana respecte a l'errada *"Divendres 3 de gener"* de la font), 18:00 h · Espai Ridaura · Preu: `paid` (`20 €`).
3. **Arribada dels 3 Reis d'Orient** (`reis-orient-2027`) — **Dimarts** 5 de gener de 2027 (nota: la font diu *"Dilluns 5 de gener"*, cal verificar calendari 2027: el 5 de gener de 2027 és dimarts; s'indica la data absoluta `2027-01-05` en `Europe/Madrid`), 18:30 h sortida de la Plaça del Pedró fins a la Plaça del Mercat · Preu: `free`.
4. **Actuació del Mag Lari — Strafalari** (`mag-lari-strafalari-2027`) — Diumenge 31 de gener de 2027, 18:00 h · Espai Ridaura · Preu: `paid` (`15 €`).

---

## 3. Inventari fotogràfic verificat (`CC BY-SA` · Wikimedia Commons)

| Fitxer local (`public/media/`) | Lloc representat | Autor | Llicència |
| :--- | :--- | :--- | :--- |
| `santa-cristina-esglesia.webp` | Església parroquial de Santa Cristina d'Aro | Josep Maria Viñolas Esteva | CC BY-SA 4.0 |
| `romanya-cova-daina.webp` | Dolmen de la Cova d'en Daina (Romanyà de la Selva) | Josep Maria Viñolas Esteva | CC BY-SA 4.0 |
| `cala-canyet-punta.webp` | Punta i entorn de Canyet (Litoral de Santa Cristina) | Enric | CC BY-SA 3.0 |
| `solius-santa-agnes.webp` | Santa Agnès / entorn de Solius | Josep Maria Viñolas Esteva | CC BY-SA 4.0 |
| `bell-lloc-esglesia.webp` | Església de Santa Maria de Bell-lloc d'Aro | Josep Maria Viñolas Esteva | CC BY-SA 4.0 |

---

## 4. Camps `TBD` centralitzats (no visibles a la UI fins confirmació)

- `ownerName`, `ownerTaxId`, `ownerAddress`: Titularitat legal per a Avís Legal i Privacitat.
- `contactEmail`: Correu oficial del projecte (provisionalment ocult fins confirmació).
- `customDomain`: Domini propi (Fase 6; fins aleshores GitHub Pages o local).
- `gaMeasurementId`: `null` (analítica desactivada fins confirmació legal).
- `restaurantsDirectory` / `staysDirectory`: Ajornats post-mostra fins selecció verificada.
