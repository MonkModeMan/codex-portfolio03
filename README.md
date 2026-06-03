# Bass Creator Studio

Bass Creator Studio is a local portfolio web app for managing bass practice logs, YouTube video ideas, production status, publishing checklists, and post-publish reviews.

## Run Locally

```powershell
cd C:\dev\codex\portfolio03
node server.mjs
```

Open:

```text
http://127.0.0.1:4182/
```

## Screenshots

### Dashboard

![Dashboard](screenshot/dashboard.png)

### Practice Logs

![Practice Logs](screenshot/practice%20logs.png)

### Ideas

![Ideas](screenshot/ideas.png)

### Production Board

![Production Board](screenshot/prodction%20board.png)

## Local Auto Start

To start the app automatically when Windows logs in, use:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File C:\dev\codex\portfolio03\scripts\start-portfolio03.ps1
```

The startup command launches `server.mjs` on:

```text
http://127.0.0.1:4182/
```

Startup logs are written to:

```text
logs/portfolio03-node.out.log
logs/portfolio03-node.err.log
```

## Files

- `index.html`: app shell and modals
- `styles.css`: responsive admin UI styling
- `app.js`: local data store, CRUD, board, checklist, and modal tabs
- `server.mjs`: static local web server
- `scripts/start-portfolio03.ps1`: Windows auto-start helper
