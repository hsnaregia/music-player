import { MP } from './autoMediaPlayer.js';
import { apiUrl } from '../services/api.js';
import { clampTrackIndex, formatTime, moveTrackIndex } from './player-utils.mjs';
const audio = document.getElementById('audio');
const audioSource = document.getElementById('audioSource');
const cover = document.getElementById('cover');
const songName = document.getElementById('music_name');
const artistName = document.getElementById('artist_name');
const miniCover = document.getElementById('song_img');
const miniName = document.getElementById('song_name');
const currentTimeLabel = document.getElementById('current-Time');
const totalTimeLabel = document.getElementById('total-Time');
const progress = document.getElementById('progress');

const previousButtons = document.querySelectorAll('.backward_btn');
const nextButtons = document.querySelectorAll('.forward_btn');
const playButtons = document.querySelectorAll('.play_btn');
const pauseIconButtons = document.querySelectorAll('#play_media_btn, #play_media_btn3');
const playIconButtons = document.querySelectorAll('#play_media_btn2, #play_media_btn4');

let songs = [];
let currentIndex = 0;
let isPlaying = false;

function updatePlayButtons() {
  pauseIconButtons.forEach((button) => {
    button.classList.toggle('show', isPlaying);
    button.classList.toggle('hide', !isPlaying);
  });
  playIconButtons.forEach((button) => {
    button.classList.toggle('show', !isPlaying);
    button.classList.toggle('hide', isPlaying);
  });
}

function updateMiniPlayer() {
  const miniPlayer = document.getElementById('small_player');
  miniPlayer?.classList.toggle('show', isPlaying);
  miniPlayer?.classList.toggle('hide', !isPlaying);
}

function renderSong() {
  const song = songs[currentIndex];
  if (!song || !audio || !audioSource) return;

  if (song.cover) {
    cover.src = apiUrl(song.cover);
    miniCover.src = apiUrl(song.cover);
  } else {
    cover.removeAttribute('src');
    miniCover.removeAttribute('src');
  }
  songName.textContent = song.name || 'Unknown track';
  miniName.textContent = song.name || 'Unknown track';
  artistName.textContent = song.artist || 'Unknown artist';

  audio.pause();
  if (!song.src) {
    isPlaying = false;
    songName.textContent = 'Track unavailable';
    miniName.textContent = 'Track unavailable';
    updatePlayButtons();
    updateMiniPlayer();
    return;
  }
  audioSource.src = apiUrl(`stream/${song.src}`);
  audio.load();
  currentTimeLabel.textContent = '0:00';
  totalTimeLabel.textContent = '0:00';
  progress.value = '0';
  progress.max = '0';
  isPlaying = true;
  updatePlayButtons();
  updateMiniPlayer();

  audio.play().catch((error) => {
    isPlaying = false;
    updatePlayButtons();
    updateMiniPlayer();
    console.error('Unable to play this track:', error);
  });
}

function playNext() {
  if (!songs.length) return;
  currentIndex = moveTrackIndex(currentIndex, songs.length, 1);
  renderSong();
}

function playPrevious() {
  if (!songs.length) return;
  currentIndex = moveTrackIndex(currentIndex, songs.length, -1);
  renderSong();
}

export function play(songList, index = 0) {
  if (!Array.isArray(songList) || songList.length === 0) return;

  songs = songList;
  currentIndex = clampTrackIndex(index, songs.length);
  MP();
  renderSong();
}

function togglePlayback() {
  if (!audio || !songs.length) return;

  if (audio.paused) {
    audio.play().then(() => {
      isPlaying = true;
      updatePlayButtons();
      updateMiniPlayer();
    }).catch((error) => console.error('Unable to resume playback:', error));
  } else {
    audio.pause();
    isPlaying = false;
    updatePlayButtons();
    updateMiniPlayer();
  }
}

previousButtons.forEach((button) => button.addEventListener('click', playPrevious));
nextButtons.forEach((button) => button.addEventListener('click', playNext));
playButtons.forEach((button) => button.addEventListener('click', togglePlayback));

audio?.addEventListener('ended', playNext);
audio?.addEventListener('play', () => {
  isPlaying = true;
  updatePlayButtons();
  updateMiniPlayer();
});
audio?.addEventListener('pause', () => {
  isPlaying = false;
  updatePlayButtons();
  updateMiniPlayer();
});
audio?.addEventListener('loadedmetadata', () => {
  totalTimeLabel.textContent = formatTime(audio.duration);
  if (progress) {
    progress.max = String(Math.floor(audio.duration || 0));
    progress.value = String(Math.floor(audio.currentTime || 0));
  }
});
audio?.addEventListener('timeupdate', () => {
  currentTimeLabel.textContent = formatTime(audio.currentTime);
  if (progress && !progress.matches(':active')) {
    progress.value = String(Math.floor(audio.currentTime));
  }
});
progress?.addEventListener('input', () => {
  const nextTime = Number(progress.value);
  if (audio && Number.isFinite(audio.duration) && Number.isFinite(nextTime)) {
    audio.currentTime = Math.min(Math.max(nextTime, 0), audio.duration);
  }
});

audio?.addEventListener('error', () => {
  isPlaying = false;
  updatePlayButtons();
  updateMiniPlayer();
  console.error('The selected audio track could not be loaded.');
});
