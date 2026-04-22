const crypto = require('crypto');

const createUserObject = ({ name, email, role = 'user' }) => {
  if (!email || !email.includes('@')) throw new Error('Invalid email format');
  if (!name || name.trim() === '') throw new Error('Name is required');

  return {
    id: crypto.randomUUID(), 
    name,
    email,
    role,
    createdAt: new Date().toISOString(),

    getInfo() {
      return `${this.name} (${this.email}) - Role: ${this.role}`;
    },
    updateProfile(newData) {
      return { ...this, ...newData };
    },
    isAdmin() {
      return this.role === 'admin';
    }
  };
};

const createUserManager = () => {
  let users = []; // Приватное хранилище (замыкание)

  return {
    createUser(data) {
      const newUser = createUserObject(data);
      users = [...users, newUser]; // Immutable добавление
      return { ...newUser };
    },
    getUser(id) {
      const user = users.find(u => u.id === id);
      return user ? { ...user } : null;
    },
    updateUser(id, data) {
      const index = users.findIndex(u => u.id === id);
      if (index === -1) throw new Error('User not found');

      const updatedUser = users[index].updateProfile(data);
      users = [...users.slice(0, index), updatedUser, ...users.slice(index + 1)];
      return { ...updatedUser };
    },
    deleteUser(id) {
      const initialLength = users.length;
      users = users.filter(u => u.id !== id);
      return users.length < initialLength;
    },
    getAllUsers() {
      return users.map(user => ({ ...user }));
    },
    getUsersByRole(role) {
      return users.filter(user => user.role === role).map(user => ({ ...user }));
    }
  };
};

module.exports = { createUserManager, createUserObject };