import { UsersRepository } from '../repositories/users.repository.js';
import { UsersService } from './users.service.js';

const registerDto = {
  name: 'Ada',
  lastName: 'Lovelace',
  identificationNumber: '123',
  email: 'ada@test.com',
  password: 'password123',
};

describe('UsersService', () => {
  let repository: UsersRepository;
  let service: UsersService;

  beforeEach(() => {
    repository = new UsersRepository();
    service = new UsersService(repository);
    service.register(registerDto);
  });

  it('never returns the password', () => {
    const results = [
      service.login(registerDto),
      service.getUserByEmail(registerDto.email),
      ...service.getAllUsers(),
    ];

    for (const user of results) {
      expect(user).toMatchObject({ email: registerDto.email });
      expect(user).not.toHaveProperty('password');
    }
  });

  it('replaces the password on reset', () => {
    service.resetPassword(registerDto.email);

    expect(() => service.login(registerDto)).toThrow();
  });
});
