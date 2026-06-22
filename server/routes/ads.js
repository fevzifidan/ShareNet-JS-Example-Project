import db from '../db.js';

export function getAllAds(search) {
  let ads = db.get('ads');
  if (search) {
    const lowerSearch = search.toLowerCase();
    ads = ads.filter(
      (ad) =>
        ad.title.toLowerCase().includes(lowerSearch) ||
        ad.description.toLowerCase().includes(lowerSearch)
    );
  }
  const categories = db.getCategories();
  const users = db.get('users');
  return {
    data: ads.map((ad) => ({
      ...ad,
      category: categories.find((c) => c.id === ad.categoryId) || null,
      user: users.find((u) => u.id === ad.userId)
        ? { id: users.find((u) => u.id === ad.userId).id, firstName: users.find((u) => u.id === ad.userId).firstName, lastName: users.find((u) => u.id === ad.userId).lastName }
        : null,
    })),
  };
}

export function getAdById(id) {
  const ad = db.getById('ads', id);
  if (!ad) {
    throw new Error('İlan bulunamadı.');
  }
  const categories = db.getCategories();
  const users = db.get('users');
  return {
    data: {
      ...ad,
      category: categories.find((c) => c.id === ad.categoryId) || null,
      user: users.find((u) => u.id === ad.userId)
        ? { id: users.find((u) => u.id === ad.userId).id, firstName: users.find((u) => u.id === ad.userId).firstName, lastName: users.find((u) => u.id === ad.userId).lastName }
        : null,
    },
  };
}

export function getMyAds(userId) {
  let ads = db.query('ads', (ad) => ad.userId === Number(userId));
  const categories = db.getCategories();
  const users = db.get('users');
  return {
    data: ads.map((ad) => ({
      ...ad,
      category: categories.find((c) => c.id === ad.categoryId) || null,
      user: users.find((u) => u.id === ad.userId)
        ? { id: users.find((u) => u.id === ad.userId).id, firstName: users.find((u) => u.id === ad.userId).firstName, lastName: users.find((u) => u.id === ad.userId).lastName }
        : null,
    })),
  };
}

export function createAd(adData) {
  if (!adData.title || !adData.contactInfo) {
    throw new Error('Başlık ve iletişim bilgisi zorunludur.');
  }
  const newAd = db.create('ads', {
    title: adData.title,
    description: adData.description || '',
    contactInfo: adData.contactInfo,
    categoryId: Number(adData.categoryId),
    userId: Number(adData.userId),
  });
  const categories = db.getCategories();
  const users = db.get('users');
  return {
    data: {
      ...newAd,
      category: categories.find((c) => c.id === newAd.categoryId) || null,
      user: users.find((u) => u.id === newAd.userId)
        ? { id: users.find((u) => u.id === newAd.userId).id, firstName: users.find((u) => u.id === newAd.userId).firstName, lastName: users.find((u) => u.id === newAd.userId).lastName }
        : null,
    },
  };
}

export function updateAd(id, adData) {
  const existing = db.getById('ads', id);
  if (!existing) {
    throw new Error('İlan bulunamadı.');
  }
  const updated = db.update('ads', id, {
    title: adData.title !== undefined ? adData.title : existing.title,
    description: adData.description !== undefined ? adData.description : existing.description,
    contactInfo: adData.contactInfo !== undefined ? adData.contactInfo : existing.contactInfo,
    categoryId: adData.categoryId !== undefined ? Number(adData.categoryId) : existing.categoryId,
  });
  const categories = db.getCategories();
  const users = db.get('users');
  return {
    data: {
      ...updated,
      category: categories.find((c) => c.id === updated.categoryId) || null,
      user: users.find((u) => u.id === updated.userId)
        ? { id: users.find((u) => u.id === updated.userId).id, firstName: users.find((u) => u.id === updated.userId).firstName, lastName: users.find((u) => u.id === updated.userId).lastName }
        : null,
    },
  };
}

export function deleteAd(id) {
  const deleted = db.delete('ads', id);
  if (!deleted) {
    throw new Error('İlan bulunamadı.');
  }
  return { data: { message: 'İlan başarıyla silindi.' } };
}

export function getRandomAds(count = 4) {
  const randomAds = db.getRandomItems('ads', count);
  const categories = db.getCategories();
  const users = db.get('users');
  return {
    data: randomAds.map((ad) => ({
      ...ad,
      category: categories.find((c) => c.id === ad.categoryId) || null,
      user: users.find((u) => u.id === ad.userId)
        ? { id: users.find((u) => u.id === ad.userId).id, firstName: users.find((u) => u.id === ad.userId).firstName, lastName: users.find((u) => u.id === ad.userId).lastName }
        : null,
    })),
  };
}
