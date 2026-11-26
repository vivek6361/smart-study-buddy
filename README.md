# Smart Study Buddy

A personal study workspace for planning, revising, and seeing your progress. It runs in the browser with no backend or account required, and supports offline use and installation as a Progressive Web App.

## Try it

Open [Smart Study Buddy on GitHub Pages](https://vivek6361.github.io/smart-study-buddy/) in a modern browser. Use **Install app** in the browser menu to add it to your device. After the first successful load, the app shell is cached for offline use.

## Features

- **Study planner:** create, edit, search, filter, prioritize, and complete study tasks.
- **Subject notes:** organize notes by subject and search their titles and contents.
- **Practice quizzes:** use built-in questions or make custom multiple-choice quizzes with explanations.
- **Revision reminders:** schedule topics to revisit and mark revisions complete.
- **Focus room:** choose a 15, 25, or 45 minute session and record completed focus time.
- **Progress view:** review task completion, quiz scores, revision activity, and a seven-day focus chart.
- **Private local data:** workspace data is stored in this browser. Export a JSON backup or restore one from Settings.
- **Installable and offline-ready:** a web app manifest and service worker cache the app shell after the first visit.

## Run locally

No build step or package installation is required.

1. Clone the repository.
2. Open index.html in a browser, or serve the folder locally:
    
        python -m http.server 8000

3. Visit http://localhost:8000.

Service workers require a secure context. They work on GitHub Pages and localhost. When you open the file directly, the main app still works, but install/offline caching is unavailable.

## Data and privacy

Study data is kept in the browser's localStorage; it is not sent to a server. Clearing browser storage removes that device's data, so use **Settings → Export your data** to keep a backup. Backups are JSON files that can be restored in the app.

The app does not include user accounts or cloud synchronization. Use the same browser profile to continue where you left off.

## Built with

HTML, CSS, and vanilla JavaScript. No runtime framework or server dependency.
