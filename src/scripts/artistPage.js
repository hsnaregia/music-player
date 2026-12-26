import { play } from './play.js';

const artistBackground = document.getElementById('artist_page_pic');
const artistInfo = document.getElementById('artist_info');
const musicContainer = document.getElementById('music_container');
const musicTemplate = document.getElementById('music_box');

const artistDescriptions = {
  ramstin: 'Rammstein is a German industrial metal band known for its powerful sound and theatrical performances.',
  coldplay: 'Coldplay is a British rock band known for melodic, atmospheric songs and large-scale live performances.',
  mohsenlorestani: 'Mohsen Lorestani is a Kurdish-Iranian singer known for emotional songs in Kurdish and Persian.',
};

function playCardWithKeyboard(event, onPlay) {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  onPlay();
}

export function page(data, url) {
  if (!artistInfo || !artistBackground || !musicContainer || !musicTemplate) return;

  if (!data || !Array.isArray(data.songs)) {
    artistInfo.textContent = 'Artist information is currently unavailable.';
    musicContainer.replaceChildren();
    return;
  }

  artistBackground.style.backgroundImage = data.image
    ? `url("${url}/${data.image}")`
    : '';
  artistBackground.style.backgroundSize = 'cover';
  artistBackground.style.backgroundPosition = 'center';
  artistBackground.style.backgroundRepeat = 'no-repeat';
  artistInfo.textContent = artistDescriptions[data.name] || data.name || '';

  musicContainer.replaceChildren();

  data.songs.forEach((song, index) => {
    const card = musicTemplate.cloneNode(true);
    card.removeAttribute('id');

    // The hidden template uses IDs for its original elements. Remove them
    // from every clone so an artist with many tracks never creates duplicate IDs.
    card.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));

    const cover = card.querySelector('img');
    const title = card.querySelector('h2');
    const artist = card.querySelector('h3');

    if (cover) {
      cover.alt = song.name ? `Cover for ${song.name}` : 'Song cover';
      if (song.cover) cover.src = `${url}/${song.cover}`;
      else cover.removeAttribute('src');
    }

    if (title) title.textContent = song.name || 'Unknown track';
    if (artist) artist.textContent = song.artist || data.name || 'Unknown artist';

    const playTrack = () => play(data.songs, index);
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Play ${song.name || 'track'}`);
    card.addEventListener('click', playTrack);
    card.addEventListener('keydown', (event) => playCardWithKeyboard(event, playTrack));

    musicContainer.appendChild(card);
  });
}
