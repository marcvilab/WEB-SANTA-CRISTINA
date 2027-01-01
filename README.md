# `cristinencs.` — Guia local de Santa Cristina d'Aro

Guia digital independent de **Santa Cristina d'Aro** (Baix Empordà — Vall d'Aro, Les Gavarres, Massís de l'Ardenya i litoral de Canyet/Vallpresona), construïda amb **Astro estàtic** i validació estricta de dades i idiomes.

## Idiomes
- `ca` (Català, idioma per defecte)
- `es` (Español)
- `en` (English)
- `fr` (Français)

## Comandes principals
```bash
npm install
npm run validate      # Valida esquemes Zod, paritat 100% i18n, absència de TBD i imatges
npm test              # Executa tests unitaris (Vitest)
npm run typecheck     # astro check + tsc --noEmit
npm run build         # Compila web estàtica a dist/
npm run check-links   # Verifica enllaços interns i absència de TBD a dist/
npm run build:pages   # Compila amb base=/WEB-SANTA-CRISTINA per a GitHub Pages
```

## Estructura clau
- `src/config/site.ts`: Configuració central i camps oficials `TBD` (ocults fins confirmació).
- `src/data/`: Dades verificades amb fonts oficials (`events.json`, `routes.json`, `places.json`).
- `src/messages/`: Diccionaris `ca/es/en/fr` amb paritat del 100 %.
- `docs/runbook.md`: Procediment operatiu i de reversió ràpida.
