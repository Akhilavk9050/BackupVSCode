# mr — Minimal OpenUI5 app

This folder contains a minimal OpenUI5 app scaffolded for offline development using `@openui5` npm packages and `@ui5/cli`.

Quick start (PowerShell):

```powershell
cd C:\Users\jkulk\projects\mr
npm install
npx ui5 --version   # optional check
npm run start
```

What this does

- `npm install` installs `@openui5` packages which allow `ui5 serve` to serve UI5 resources locally (offline).
- `npm run start` runs `ui5 serve --open index.html` and opens the app in your browser.

If you need to use the official SAPUI5 runtime (SAP distribution) instead of OpenUI5, download the runtime from the SAP site, extract the `resources` folder into `webapp/resources` and update `index.html` bootstrap src to `resources/sap-ui-core.js` (this scaffold already references `resources/sap-ui-core.js`).
