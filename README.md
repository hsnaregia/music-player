# Music Player

A JavaScript-based music player interface that works with audio playback in the browser and retrieves music and artist-related data from an external service.

## Features

- Browser audio playback using the Audio API.
- Playback controls and track navigation.
- Playback progress/timer interface.
- Artist and recommendation views backed by remote data.

## Built With

- HTML5
- CSS3
- JavaScript ES Modules
- Browser Audio API

## Data Service

The application currently depends on an external service hosted at `gr.vaxgame.top:3000`. The service must be reachable for remote music and artist data to load. Its availability and API contract are outside this repository.

## Getting Started

```bash
git clone https://github.com/hsnaregia/music-player.git
cd music-player
```

Open the project's entry HTML file in a modern browser, or use the development setup included in the repository if one is provided. Remote service access is required for data-backed features.

## Project Status

A frontend music-player project. The current implementation should be reviewed for repeated event-listener registration, timer cleanup, audio metadata lifecycle, circular module dependencies, and secure HTTPS-compatible API configuration. This README does not imply that the external service is maintained by this repository.
