import { sanitizeText } from './text';

export const YONALISHLAR = [
  'Kiberxavfsizlik',
  'Dasturiy injiniring',
  'Telekommunikatsiya',
  'Sun’iy intellekt',
  'Boshqa yo‘nalish',
] as const;
export const KURSLAR = ['1', '2', '3', '4'] as const;

export interface RegisterInput {
  fio: string;
  yonalish: string;
  kurs: string;
  login: string;
  password: string;
}
export interface LoginInput {
  login: string;
  password: string;
}
export type FieldErrors<T> = Partial<Record<keyof T, string>>;

const NAME_RE = /^[\p{L}\p{M}'’‘ʻʼ. -]+$/u;
const LOGIN_RE = /^[a-z0-9_.-]+$/;

export function normalizeLogin(login: string): string {
  return sanitizeText(login, 40).toLowerCase();
}

export function validateRegister(input: RegisterInput): FieldErrors<RegisterInput> {
  const errors: FieldErrors<RegisterInput> = {};
  const fio = sanitizeText(input.fio, 80);
  if (fio.length < 3) errors.fio = 'F.I.O kamida 3 belgidan iborat bo‘lishi kerak.';
  else if (!NAME_RE.test(fio)) errors.fio = 'F.I.O faqat harflardan iborat bo‘lishi kerak.';

  const login = normalizeLogin(input.login);
  if (login.length < 3 || login.length > 24) errors.login = 'Login 3–24 belgi bo‘lishi kerak.';
  else if (!LOGIN_RE.test(login)) errors.login = 'Login faqat lotin harflari, raqam, nuqta, chiziq va pastki chiziqdan iborat bo‘lsin.';

  if (input.password.length < 8) errors.password = 'Parol kamida 8 belgidan iborat bo‘lishi kerak.';
  else if (!/[A-Za-z]/.test(input.password) || !/\d/.test(input.password)) {
    errors.password = 'Parolda kamida bitta harf va bitta raqam bo‘lishi kerak.';
  }

  if (!(YONALISHLAR as readonly string[]).includes(input.yonalish)) errors.yonalish = 'Yo‘nalishni tanlang.';
  if (!(KURSLAR as readonly string[]).includes(input.kurs)) errors.kurs = 'Kursni tanlang.';
  return errors;
}

export function validateLogin(input: LoginInput): FieldErrors<LoginInput> {
  const errors: FieldErrors<LoginInput> = {};
  if (!normalizeLogin(input.login)) errors.login = 'Loginni kiriting.';
  if (!input.password) errors.password = 'Parolni kiriting.';
  return errors;
}

export function firstError<T>(errors: FieldErrors<T>): { field: keyof T; message: string } | null {
  for (const key of Object.keys(errors) as (keyof T)[]) {
    const message = errors[key];
    if (message) return { field: key, message };
  }
  return null;
}
