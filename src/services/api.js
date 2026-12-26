const defaultApiUrl = "http://gr.vaxgame.top:3000";

/**
 * Set window.MUSIPLY_API_URL before loading main.js to use another API origin.
 * The default is kept for compatibility with the existing music service.
 */
export const API_URL = String(
  window.MUSIPLY_API_URL || defaultApiUrl
).replace(/\/+$/, "");

export function apiUrl(path) {
  return `${API_URL}/${String(path).replace(/^\/+/, "")}`;
}
