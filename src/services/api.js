import { login, register, getMe, refreshToken } from '../../server/routes/auth.js';
import { getAllNotes, getNoteById, getMyNotes, createNote, updateNote, deleteNote, getRandomNotes } from '../../server/routes/notes.js';
import { getAllAds, getAdById, getMyAds, createAd, updateAd, deleteAd, getRandomAds } from '../../server/routes/ads.js';
import db from '../../server/db.js';

let navigateFn = null;

function delay() {
  const ms = Math.floor(Math.random() * 2000) + 2000;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeResponse(result) {
  if (result && result.error) {
    throw new Error(result.message || 'Bir hata oluştu.');
  }
  if (result && result.data) {
    return result.data;
  }
  return result;
}

export const apiService = {
  setNavigate: (fn) => {
    navigateFn = fn;
  },

  get: async (url, config = {}) => {
    await delay();
    try {
      if (url === '/auth/me' || url === '/auth/me/') {
        const token = localStorage.getItem('access_token');
        const result = getMe(token);
        return normalizeResponse(result);
      }

      if (url.startsWith('/notes/random')) {
        const count = url.includes('?count=') ? parseInt(url.split('?count=')[1], 10) : 4;
        const result = getRandomNotes(count);
        return normalizeResponse(result);
      }

      if (url.startsWith('/notes/my/')) {
        const userId = url.split('/notes/my/')[1].split('?')[0];
        const result = getMyNotes(userId);
        return normalizeResponse(result);
      }

      if (url.startsWith('/notes/')) {
        const id = url.split('/notes/')[1].split('?')[0];
        if (id && id !== '') {
          const result = getNoteById(id);
          return normalizeResponse(result);
        }
      }

      if (url === '/notes' || url === '/notes/') {
        const search = config.params?.search || '';
        const result = getAllNotes(search);
        return normalizeResponse(result);
      }

      if (url.startsWith('/ads/random')) {
        const count = url.includes('?count=') ? parseInt(url.split('?count=')[1], 10) : 4;
        const result = getRandomAds(count);
        return normalizeResponse(result);
      }

      if (url.startsWith('/ads/my/')) {
        const userId = url.split('/ads/my/')[1].split('?')[0];
        const result = getMyAds(userId);
        return normalizeResponse(result);
      }

      if (url.startsWith('/ads/')) {
        const id = url.split('/ads/')[1].split('?')[0];
        if (id && id !== '') {
          const result = getAdById(id);
          return normalizeResponse(result);
        }
      }

      if (url === '/ads' || url === '/ads/') {
        const search = config.params?.search || '';
        const result = getAllAds(search);
        return normalizeResponse(result);
      }

      if (url === '/categories' || url === '/categories/') {
        return normalizeResponse({ data: db.getCategories() });
      }

      if (url === '/stats' || url === '/stats/') {
        const token = localStorage.getItem('access_token');
        let userNotesCount = 0;
        let userAdsCount = 0;
        if (token) {
          const userId = parseInt(token.split('_')[2], 10);
          userNotesCount = db.query('notes', (n) => n.userId === userId).length;
          userAdsCount = db.query('ads', (a) => a.userId === userId).length;
        }
        const stats = db.getStats();
        return normalizeResponse({
          data: {
            ...stats,
            userNotesCount,
            userAdsCount,
            userTotalShares: userNotesCount + userAdsCount,
          },
        });
      }

      throw new Error(`Bilinmeyen GET rotası: ${url}`);
    } catch (err) {
      throw err;
    }
  },

  post: async (url, data = {}, config = {}) => {
    await delay();
    try {
      if (url === '/auth/login' || url === '/auth/login/') {
        const result = login(data.email, data.password);
        return normalizeResponse(result);
      }

      if (url === '/auth/register' || url === '/auth/register/') {
        const result = register(data);
        return normalizeResponse(result);
      }

      if (url === '/auth/refresh' || url === '/auth/refresh/') {
        const result = refreshToken(data.refresh_token);
        return normalizeResponse(result);
      }

      if (url === '/notes' || url === '/notes/') {
        const result = createNote(data);
        return normalizeResponse(result);
      }

      if (url === '/ads' || url === '/ads/') {
        const result = createAd(data);
        return normalizeResponse(result);
      }

      throw new Error(`Bilinmeyen POST rotası: ${url}`);
    } catch (err) {
      throw err;
    }
  },

  put: async (url, data = {}, config = {}) => {
    await delay();
    try {
      if (url.startsWith('/notes/')) {
        const id = url.split('/notes/')[1].split('?')[0];
        const result = updateNote(id, data);
        return normalizeResponse(result);
      }

      if (url.startsWith('/ads/')) {
        const id = url.split('/ads/')[1].split('?')[0];
        const result = updateAd(id, data);
        return normalizeResponse(result);
      }

      throw new Error(`Bilinmeyen PUT rotası: ${url}`);
    } catch (err) {
      throw err;
    }
  },

  patch: async (url, data = {}, config = {}) => {
    return await apiService.put(url, data, config);
  },

  delete: async (url, config = {}) => {
    await delay();
    try {
      if (url.startsWith('/notes/')) {
        const id = url.split('/notes/')[1].split('?')[0];
        const result = deleteNote(id);
        return normalizeResponse(result);
      }

      if (url.startsWith('/ads/')) {
        const id = url.split('/ads/')[1].split('?')[0];
        const result = deleteAd(id);
        return normalizeResponse(result);
      }

      throw new Error(`Bilinmeyen DELETE rotası: ${url}`);
    } catch (err) {
      throw err;
    }
  },
};

export default apiService;
