const { createUserManager } = require('./index');

describe('User Management System', () => {
  let manager;

  beforeEach(() => {
    manager = createUserManager();
  });

  test('должен успешно создавать пользователя', () => {
    const user = manager.createUser({ name: 'Vadim', email: 'vadim@test.com' });
    expect(user.id).toBeDefined();
    expect(user.name).toBe('Vadim');
    expect(user.role).toBe('user');
  });

  test('должен выдавать ошибку при неверном email', () => {
    expect(() => {
      manager.createUser({ name: 'Vadim', email: 'invalid-email' });
    }).toThrow('Invalid email format');
  });

  test('должен находить пользователя по ID', () => {
    const createdUser = manager.createUser({ name: 'Alice', email: 'alice@test.com' });
    const fetchedUser = manager.getUser(createdUser.id);
    expect(fetchedUser.email).toBe('alice@test.com');
  });

  test('должен безопасно (immutable) обновлять пользователя', () => {
    const user = manager.createUser({ name: 'Bob', email: 'bob@test.com' });
    manager.updateUser(user.id, { role: 'admin' });
    
    const fetchedUser = manager.getUser(user.id);
    expect(fetchedUser.role).toBe('admin');
  });

  test('должен удалять пользователя', () => {
    const user = manager.createUser({ name: 'Charlie', email: 'charlie@test.com' });
    const isDeleted = manager.deleteUser(user.id);
    
    expect(isDeleted).toBe(true);
    expect(manager.getUser(user.id)).toBeNull();
  });
});