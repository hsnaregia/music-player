# MusiPly

MusiPly is a browser-based music player built with vanilla JavaScript, HTML, and Tailwind CSS. It provides a home screen with recommended tracks, artist pages, and a compact audio player with playback navigation and a seek bar.

## Features

- Browse recommended tracks
- Open artist pages and view their available songs
- Play, pause, skip, and return to the previous track
- Automatically move to the next track when playback ends
- Seek through a track and view elapsed and total time
- Use the compact player controls
- Browse a rotating home-page slider

## Tech Stack

- HTML
- CSS
- Tailwind CSS 3
- Vanilla JavaScript (ES modules)
- HTML Audio API

## Requirements

- Node.js and npm for the Tailwind CLI
- A local static web server
- Access to the music API used by this project

The music catalogue and audio files are provided by an external service at `http://gr.vaxgame.top:3000`. This repository does not contain that backend. The service must be online and permit requests from the origin serving the frontend. The endpoint currently uses HTTP, so browsers may block requests when the frontend is hosted over HTTPS.

## Setup

Install the dependencies:

```bash
npm install
```

Generate the Tailwind stylesheet from the repository root:

```bash
npx tailwindcss -i ./public/input.css -o ./dist/output.css
```

Serve the repository root with a local static server, then open:

```text
/public/index.html
```

For example, you can use the VS Code Live Server extension and open `public/index.html`.

## Project Structure

```text
music-player/
├── public/
│   ├── index.html
│   ├── main.js
│   ├── input.css
│   └── custome_stuff.css
├── src/
│   ├── assets/
│   ├── scripts/
│   │   ├── actions.js
│   │   ├── artistPage.js
│   │   ├── autoMediaPlayer.js
│   │   ├── play.js
│   │   └── recommended.js
│   └── services/
│       └── config.js
├── tailwind.config.js
└── package.json
```

## API Expectations

The frontend expects the external service to provide:

- `GET /api/enallsong` for the song catalogue
- `GET /api/enartists/:name` for an artist and their songs
- `GET /stream/:src` for audio streaming
- Image paths for song covers and artist artwork

The response data is expected to include song fields such as `name`, `artist`, `cover`, and `src`. Exact response schemas and backend implementation are outside this repository.

## Notes

The frontend is intentionally kept framework-free. Playback state and event handlers are managed in JavaScript modules, while the browser's native Audio API handles media playback.
