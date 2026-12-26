import { play } from './play.js';

export function recommended(data, url) {
  const songs = Array.isArray(data?.songs) ? [...data.songs] : [];
  const count = Math.min(11, songs.length);

  for (let index = songs.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [songs[index], songs[randomIndex]] = [songs[randomIndex], songs[index]];
  }

  for (let index = 0; index < 11; index += 1) {
    const image = document.querySelector(`.box${index + 1} img`);
    const title = document.querySelector(`.box${index + 1} p`);
    const song = songs[index];

    if (!image || !title) continue;
    image.removeAttribute('src');
    title.textContent = '';

    if (!song) continue;
    image.src = `${url}/${song.cover}`;
    image.alt = song.name || 'Recommended song cover';
    title.textContent = song.name || 'Unknown track';
    title.onclick = () => play(songs, index);
  }
}
