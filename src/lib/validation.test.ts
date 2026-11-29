import { describe, expect, it } from 'vitest';
import { firstError, normalizeLogin, validateLogin, validateRegister } from './validation';

const valid = { fio: 'Aliyev Vali', yonalish: 'Kiberxavfsizlik', kurs: '2', login: 'vali_01', password: 'Secret123' };

describe('validateRegister', () => {
  it('to‘g‘ri ma’lumotda xato yo‘q', () => expect(validateRegister(valid)).toEqual({}));
  it('qisqa F.I.O', () => expect(validateRegister({ ...valid, fio: 'Al' }).fio).toBeDefined());
  it('F.I.O da raqam bo‘lmasligi kerak', () => expect(validateRegister({ ...valid, fio: 'Ali 123' }).fio).toBeDefined());
  it('o‘zbekcha apostrofli ism qabul qilinadi', () => expect(validateRegister({ ...valid, fio: 'Oxunov G‘ulom' }).fio).toBeUndefined());
  it('login belgilari', () => {
    expect(validateRegister({ ...valid, login: 'a b' }).login).toBeDefined();
    expect(validateRegister({ ...valid, login: 'ab' }).login).toBeDefined();
    expect(validateRegister({ ...valid, login: '<script>' }).login).toBeDefined();
  });
  it('parol talablari', () => {
    expect(validateRegister({ ...valid, password: 'short1' }).password).toBeDefined();
    expect(validateRegister({ ...valid, password: 'onlyletters' }).password).toBeDefined();
    expect(validateRegister({ ...valid, password: '12345678' }).password).toBeDefined();
  });
  it('yo‘nalish va kurs majburiy', () => {
    const e = validateRegister({ ...valid, yonalish: '', kurs: '9' });
    expect(e.yonalish).toBeDefined();
    expect(e.kurs).toBeDefined();
  });
});

describe('boshqa', () => {
  it('validateLogin', () => {
    expect(Object.keys(validateLogin({ login: '', password: '' }))).toEqual(['login', 'password']);
    expect(validateLogin({ login: 'a', password: 'b' })).toEqual({});
  });
  it('normalizeLogin kichik harfga o‘tkazadi', () => expect(normalizeLogin('  VaLi ')).toBe('vali'));
  it('firstError', () => {
    expect(firstError({})).toBeNull();
    expect(firstError({ login: 'x' })).toEqual({ field: 'login', message: 'x' });
  });
});
