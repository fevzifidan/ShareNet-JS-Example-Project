import db from '../db.js';

export function getAllNotes(search) {
  let notes = db.get('notes');
  if (search) {
    const lowerSearch = search.toLowerCase();
    notes = notes.filter(
      (note) =>
        note.title.toLowerCase().includes(lowerSearch) ||
        note.description.toLowerCase().includes(lowerSearch)
    );
  }
  const categories = db.getCategories();
  const users = db.get('users');
  return {
    data: notes.map((note) => ({
      ...note,
      category: categories.find((c) => c.id === note.categoryId) || null,
      user: users.find((u) => u.id === note.userId)
        ? { id: users.find((u) => u.id === note.userId).id, firstName: users.find((u) => u.id === note.userId).firstName, lastName: users.find((u) => u.id === note.userId).lastName }
        : null,
    })),
  };
}

export function getNoteById(id) {
  const note = db.getById('notes', id);
  if (!note) {
    throw new Error('Not bulunamadı.');
  }
  const categories = db.getCategories();
  const users = db.get('users');
  return {
    data: {
      ...note,
      category: categories.find((c) => c.id === note.categoryId) || null,
      user: users.find((u) => u.id === note.userId)
        ? { id: users.find((u) => u.id === note.userId).id, firstName: users.find((u) => u.id === note.userId).firstName, lastName: users.find((u) => u.id === note.userId).lastName }
        : null,
    },
  };
}

export function getMyNotes(userId) {
  let notes = db.query('notes', (note) => note.userId === Number(userId));
  const categories = db.getCategories();
  const users = db.get('users');
  return {
    data: notes.map((note) => ({
      ...note,
      category: categories.find((c) => c.id === note.categoryId) || null,
      user: users.find((u) => u.id === note.userId)
        ? { id: users.find((u) => u.id === note.userId).id, firstName: users.find((u) => u.id === note.userId).firstName, lastName: users.find((u) => u.id === note.userId).lastName }
        : null,
    })),
  };
}

export function createNote(noteData) {
  if (!noteData.title || !noteData.driveLink) {
    throw new Error('Başlık ve Drive linki zorunludur.');
  }
  const newNote = db.create('notes', {
    title: noteData.title,
    description: noteData.description || '',
    driveLink: noteData.driveLink,
    categoryId: Number(noteData.categoryId),
    userId: Number(noteData.userId),
  });
  const categories = db.getCategories();
  const users = db.get('users');
  return {
    data: {
      ...newNote,
      category: categories.find((c) => c.id === newNote.categoryId) || null,
      user: users.find((u) => u.id === newNote.userId)
        ? { id: users.find((u) => u.id === newNote.userId).id, firstName: users.find((u) => u.id === newNote.userId).firstName, lastName: users.find((u) => u.id === newNote.userId).lastName }
        : null,
    },
  };
}

export function updateNote(id, noteData) {
  const existing = db.getById('notes', id);
  if (!existing) {
    throw new Error('Not bulunamadı.');
  }
  const updated = db.update('notes', id, {
    title: noteData.title !== undefined ? noteData.title : existing.title,
    description: noteData.description !== undefined ? noteData.description : existing.description,
    driveLink: noteData.driveLink !== undefined ? noteData.driveLink : existing.driveLink,
    categoryId: noteData.categoryId !== undefined ? Number(noteData.categoryId) : existing.categoryId,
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

export function deleteNote(id) {
  const deleted = db.delete('notes', id);
  if (!deleted) {
    throw new Error('Not bulunamadı.');
  }
  return { data: { message: 'Not başarıyla silindi.' } };
}

export function getRandomNotes(count = 4) {
  const randomNotes = db.getRandomItems('notes', count);
  const categories = db.getCategories();
  const users = db.get('users');
  return {
    data: randomNotes.map((note) => ({
      ...note,
      category: categories.find((c) => c.id === note.categoryId) || null,
      user: users.find((u) => u.id === note.userId)
        ? { id: users.find((u) => u.id === note.userId).id, firstName: users.find((u) => u.id === note.userId).firstName, lastName: users.find((u) => u.id === note.userId).lastName }
        : null,
    })),
  };
}
