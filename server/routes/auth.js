import db from '../db.js';

export function login(email, password) {
  const user = db.find('users', (u) => u.email === email);
  if (!user) {
    throw new Error('E-posta veya şifre hatalı.');
  }
  if (user.password !== password) {
    throw new Error('E-posta veya şifre hatalı.');
  }
  const token = 'mock_token_' + user.id + '_' + Date.now();
  const refreshToken = 'mock_refresh_' + user.id + '_' + Date.now();
  const { password: _, ...userWithoutPassword } = user;
  return {
    data: {
      access: token,
      refresh: refreshToken,
      user: userWithoutPassword,
    },
  };
}

export function register(userData) {
  const existingUser = db.find('users', (u) => u.email === userData.email);
  if (existingUser) {
    throw new Error('Bu e-posta adresi zaten kayıtlı.');
  }
  if (userData.password !== userData.passwordConfirm) {
    throw new Error('Şifreler eşleşmiyor.');
  }
  if (userData.password.length < 6) {
    throw new Error('Şifre en az 6 karakter olmalıdır.');
  }
  const newUser = db.create('users', {
    firstName: userData.firstName,
    lastName: userData.lastName,
    email: userData.email,
    password: userData.password,
  });
  const token = 'mock_token_' + newUser.id + '_' + Date.now();
  const refreshToken = 'mock_refresh_' + newUser.id + '_' + Date.now();
  const { password: _, ...userWithoutPassword } = newUser;
  return {
    data: {
      access: token,
      refresh: refreshToken,
      user: userWithoutPassword,
    },
  };
}

export function getMe(token) {
  if (!token || !token.startsWith('mock_token_')) {
    throw new Error('Geçersiz token.');
  }
  const userId = parseInt(token.split('_')[2], 10);
  const user = db.getById('users', userId);
  if (!user) {
    throw new Error('Kullanıcı bulunamadı.');
  }
  const { password: _, ...userWithoutPassword } = user;
  return { data: userWithoutPassword };
}

export function refreshToken(refreshToken) {
  if (!refreshToken || !refreshToken.startsWith('mock_refresh_')) {
    throw new Error('Geçersiz refresh token.');
  }
  const userId = parseInt(refreshToken.split('_')[2], 10);
  const user = db.getById('users', userId);
  if (!user) {
    throw new Error('Kullanıcı bulunamadı.');
  }
  const newToken = 'mock_token_' + userId + '_' + Date.now();
  return { data: { access: newToken } };
}
