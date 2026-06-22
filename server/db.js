import initialData from './mockData.js';

const DB_KEY = 'sharenet_db';

class Database {
  constructor() {
    this.data = this.load();
  }

  load() {
    const stored = localStorage.getItem(DB_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    this.save(initialData);
    return JSON.parse(JSON.stringify(initialData));
  }

  save(data) {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
  }

  get(collection) {
    return [...this.data[collection]];
  }

  getById(collection, id) {
    const item = this.data[collection].find((item) => item.id === Number(id));
    return item || null;
  }

  create(collection, item) {
    const maxId = this.data[collection].reduce(
      (max, curr) => (curr.id > max ? curr.id : max),
      0
    );
    const newItem = {
      ...item,
      id: maxId + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.data[collection].push(newItem);
    this.save(this.data);
    return newItem;
  }

  update(collection, id, data) {
    const index = this.data[collection].findIndex(
      (item) => item.id === Number(id)
    );
    if (index === -1) return null;
    const updatedItem = {
      ...this.data[collection][index],
      ...data,
      id: this.data[collection][index].id,
      createdAt: this.data[collection][index].createdAt,
      updatedAt: new Date().toISOString(),
    };
    this.data[collection][index] = updatedItem;
    this.save(this.data);
    return updatedItem;
  }

  delete(collection, id) {
    const index = this.data[collection].findIndex(
      (item) => item.id === Number(id)
    );
    if (index === -1) return false;
    this.data[collection].splice(index, 1);
    this.save(this.data);
    return true;
  }

  query(collection, filterFn) {
    return this.data[collection].filter(filterFn);
  }

  find(collection, filterFn) {
    return this.data[collection].find(filterFn) || null;
  }

  getCategories() {
    return [...this.data.categories];
  }

  getStats() {
    return {
      totalNotes: this.data.notes.length,
      totalAds: this.data.ads.length,
      totalUsers: this.data.users.length,
    };
  }

  getRandomItems(collection, count = 4) {
    const items = [...this.data[collection]];
    const shuffled = items.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, items.length));
  }
}

const db = new Database();
export default db;
