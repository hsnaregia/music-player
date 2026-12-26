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

export function page(data, url) {
  if (!data || !Array.isArray(data.songs)) {
    artistInfo.textContent = 'Artist information is currently unavailable.';
    return;
  }

  artistBackground.style.backgroundImage = `url("${url}/${data.image}")`;
  artistBackground.style.backgroundSize = 'cover';
  artistBackground.style.backgroundPosition = 'center';
  artistBackground.style.backgroundRepeat = 'no-repeat';
  artistInfo.textContent = artistDescriptions[data.name] || data.name || '';

  musicContainer.replaceChildren();

  data.songs.forEach((song, index) => {
    const card = musicTemplate.cloneNode(true);
    card.removeAttribute('id');
    card.querySelector('#artist_img_mini').src = `${url}/${song.cover}`;
    card.querySelector('#artist_music_mini').textContent = song.name || 'Unknown track';
    card.querySelector('#artist_name_mini').textContent = song.artist || data.name || '';
    card.addEventListener('click', () => play(data.songs, index));
    musicContainer.appendChild(card);
  });
}
