# StudyOS — Your semester, in focus.

![Desktop preview](screenshots/desktop.png)

[View mobile preview](screenshots/mobile.png)

A responsive student productivity dashboard built with **HTML, CSS and vanilla JavaScript**. StudyOS brings semester planning, subject progress, focus sessions and quick notes into one calm workspace.

> A portfolio project exploring practical front-end development, state management, accessible interactions and responsive UI design.

## Live demo

[Open StudyOS](https://dolekarrashi-tech.github.io/studyos/)

## Run locally

Open `index.html` in a browser. No build step, package manager or API key is required.

## Features

- **Overview dashboard** — study-time totals, task completion, subjects and daily priorities.
- **Planner** — create, complete, filter and delete tasks with due dates and priority levels.
- **Subject tracker** — add subjects, choose accent colours and update progress.
- **Focus room** — 25, 45 or 60-minute focus timer with session history.
- **Quick notes** — save and remove notes in a lightweight notes wall.
- **Local persistence** — tasks, subjects, notes, streak and focus sessions are saved with `localStorage`.
- **Responsive layout** — desktop sidebar becomes a mobile navigation drawer.
- **Accessible basics** — semantic landmarks, labelled controls, visible status feedback, dialog forms and reduced-motion support.

## Run locally

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a modern browser.

For a local development server, use the VS Code Live Server extension or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
studyos/
├── index.html
├── styles.css
├── app.js
├── README.md
├── TESTING.md
├── .gitignore
└── LICENSE
```

## Tech stack

- HTML5
- CSS3 (Grid, Flexbox, custom properties, media queries)
- Vanilla JavaScript (ES6+, DOM events, `localStorage`, `setInterval`)
- Google Fonts (DM Sans, DM Mono, Manrope)

## Data and privacy

StudyOS stores its demo workspace in the current browser using `localStorage`. Data does not sync across devices and is not sent to a server. Clearing browser storage or using the reset control removes saved demo data. Do not enter sensitive or confidential information.

## Current limitations

- This is a front-end portfolio demo, not a multi-user service.
- Data is stored only in the current browser.
- Focus time is recorded when a complete timer session finishes.
- There is no account system, cloud sync, notifications or backend API.

## Roadmap

- [ ] Edit existing tasks and notes
- [ ] Weekly calendar view
- [ ] Export and import workspace data
- [ ] Subject-wise study session tagging
- [ ] Optional backend and authentication
- [ ] Automated browser tests and CI

## Testing

See [TESTING.md](TESTING.md) for the manual test checklist.

## License

MIT — see [LICENSE](LICENSE).
