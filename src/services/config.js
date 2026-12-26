import { page } from '../scripts/artistPage.js';
import { recommended } from '../scripts/recommended.js';
import { API_URL } from './api.js';

async function request(path) {
  const response = await fetch(`${API_URL}${path}`, { headers: { Accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(`Music service returned ${response.status}`);
  }
  return response.json();
}

export async function fetch_data() {
  try {
    const data = await request('/api/enallsong');
    recommended(data, API_URL);
    if (!Array.isArray(data?.songs) || data.songs.length === 0) {
      throw new Error('The music service returned an empty catalogue.');
    }
  } catch (error) {
    console.error('Could not load recommended music:', error);
  }
}

export async function artist_fetch(name) {
  try {
    const data = await request(`/api/enartists/${encodeURIComponent(name)}`);
    page(data, API_URL);
  } catch (error) {
    console.error('Could not load artist:', error);
    const info = document.getElementById('artist_info');
    if (info) info.textContent = 'Unable to load this artist right now.';
  }
}
