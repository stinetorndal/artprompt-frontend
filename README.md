#  ArtPrompt – frontend

> **Inspiration til kunstnere.** Tilfældige ord, billeder i én farve og malerier fra Rijksmuseum, når du mangler en idé til din næste tegning.

[![Live](https://img.shields.io/badge/live-artprompt.torndalchristensen.dk-829658?style=for-the-badge)](https://artprompt.torndalchristensen.dk)

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-Grid_%26_Flexbox-1572B6?logo=css&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088FF?logo=githubactions&logoColor=white)
![Caddy](https://img.shields.io/badge/Hosted_with-Caddy-1F88C0?logo=caddy&logoColor=white)

Frontenden er en **React Single Page Application**, der taler med ArtPrompts **Java/Javalin REST API**.

🔗 **Backend-repo:** https://github.com/stinetorndal/ArtPrompt

---

##  Funktioner

| Side | Hvad kan man |
|---|---|
|  **Ordprompter** | Vælg to kategorier og få to tilfældige ord |
|  **En farve** | Vælg en farve og se 10 fotos fra Unsplash |
|  **Kendte malere** | Se malerier fra Rijksmuseum, tilfældige eller af én kunstner |
|  **Min side** | Dashboard med noter, gemte billeder og gemte malerier |
|  **Tema** | Lyst og mørkt tema på Min side |
|  **Admin** | Admin kan tilføje nye ord til kategorierne |

Som logget ind bruger kan man **gemme** billeder og malerier og oprette, se, rette og slette **noter**.

---

##  Teknologier

- **React** med funktionskomponenter og hooks: `useState`, `useEffect`, `useRef` og egne custom hooks
- **React Router** med nested routes, beskyttede routes og query parameters
- **JWT** i localStorage og `Authorization: Bearer` på kald til backend
- **CSS** med Flexbox, Grid, media queries, CSS-variabler og CSS Modules
- **Vite** til udvikling og build
- **GitHub Actions** til automatisk deploy med `rsync` over SSH
- **Caddy** på en Hetzner-server med HTTPS

---

##  Arkitektur

```
Browser (React)  ──HTTPS──▶  Caddy  ──▶  Frontend-filer (/srv/artprompt)
                               │
                               └──/api/v1 + JWT──▶  Java/Javalin API  ──▶  PostgreSQL
                                                          │
                                                          ├──▶  Unsplash API
                                                          └──▶  Rijksmuseum API
```

Al kommunikation med backend går gennem `src/api/apiFacade.js`. Fejl håndteres i to lag i `httpHelpers.js`: netværksfejl og fejlsvar fra backend bliver begge til en dansk fejlbesked.

---

##  Projektstruktur

```
src/
├── api/            Kommunikation med backend og JWT
├── components/     Genbrugelige komponenter, sorteret efter emne
│   ├── admin/      Admin: tilføj ord
│   ├── colors/     En farve
│   ├── forms/      Formularfelter
│   ├── images/     Billedgitter og gem-knap
│   ├── notes/      Noter
│   ├── paintings/  Kendte malere
│   ├── profile/    Sektionerne på Min side
│   ├── prompts/    Ordprompter
│   ├── saved/      Gemte billeder og malerier
│   └── themes/     Lyst og mørkt tema
├── pages/          Én fil pr. side
└── styles/         Al CSS i styles.css
```

---

## Lokalt:

**Kræver:** Node.js

```bash
git clone [LINK TIL DETTE REPO]
cd artprompt-frontend
npm install
npm run dev
```

Åbn **http://localhost:5173**.

Adressen til backend står i `.env.development`:

```
VITE_API_URL=https://torndalchristensen.dk/api/v1
```

> ⚠️ `VITE_`-variabler bliver bagt ind i JavaScript og kan ses af alle. 

---

##  Deployment

Et push til `main` starter `.github/workflows/deploy.yml`:

1. GitHub Actions installerer pakker og bygger med `npm run build`
2. Mappen `dist` kopieres til serveren med `rsync` over SSH
3. Caddy viser filerne på **artprompt.torndalchristensen.dk**

`try_files {path} /index.html` i Caddy sørger for, at React Router virker, også når man genindlæser en side.

---

##  Udviklet af

** Stine Torndal Christensen **, Datamatiker, 3. semester, 2026
