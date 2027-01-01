# Runbook operatiu — `cristinencs.`

## 1. Regles de seguretat i dades (`TBD`)
- No pujar mai contrasenyes, claus d'API ni dades privades al repositori públic.
- Tots els camps legals o no confirmats (`ownerName`, `ownerTaxId`, `ownerAddress`, `contactEmail`, `customDomain`, `gaMeasurementId`) viuen a `src/config/site.ts`.
- Mentre `siteConfig.robots.noindex === true`, totes les pàgines inclouen `<meta name="robots" content="noindex, nofollow">`.

## 2. Actualització segura d'Agenda (`Europe/Madrid`)
1. Comprovar l'acte a la font oficial (`https://santacristina.cat/actualitat/agenda-mes/`).
2. Mantenir estable l'`eventId` i els `slugs` en els 4 idiomes.
3. Si s'ajorna o cancel·la un acte, canviar `status` a `'postponed'` o `'cancelled'`, actualitzar `sourceHash` i `lastVerifiedAt`: l'enllaç original es conserva amb l'avís i desapareix dels plans disponibles.
4. Executar sempre:
   ```bash
   npm run validate && npm test && npm run typecheck && npm run build && npm run check-links
   ```

## 3. Procediment de reversió en < 5 minuts
Si un canvi a `main` trenca el desplegament o introdueix una dada errònia:
1. Identificar el darrer commit bo: `git log -n 5 --oneline`
2. Revertir sense reescriure historial:
   ```bash
   git revert --no-edit <COMMIT_ERRONI>
   git push origin main
   ```
3. El workflow `deploy-pages.yml` tornarà a compilar i publicar automàticament la versió anterior en verd.
4. Si cal aturar la publicació temporalment, desactivar el workflow a **GitHub → Actions → Deploy to GitHub Pages → Disable workflow**.
