import { describe, expect, it } from 'vitest';
import { getLevel, getNextLevel, levelProgress } from './xp';

describe('xp', () => {
  it('chegaralarda to‘g‘ri daraja', () => {
    expect(getLevel(0).lvl).toBe(1);
    expect(getLevel(49).lvl).toBe(1);
    expect(getLevel(50).lvl).toBe(2);
    expect(getLevel(500).lvl).toBe(5);
    expect(getLevel(9999).lvl).toBe(5);
  });
  it('keyingi daraja', () => {
    expect(getNextLevel(0)?.lvl).toBe(2);
    expect(getNextLevel(500)).toBeNull();
  });
  it('progress foizi', () => {
    expect(levelProgress(0)).toBe(0);
    expect(levelProgress(25)).toBe(50);
    expect(levelProgress(500)).toBe(100);
  });
});
