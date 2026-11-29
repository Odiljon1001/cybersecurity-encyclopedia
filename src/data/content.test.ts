import { describe, expect, it } from 'vitest';
import { assertContent, content, entries, glossary, labs, osiLayers } from './content';
import { SIMS } from './labSim';
import { SECTIONS, sectionBySlug } from './sections';

describe('kontent yaxlitligi', () => {
  it('ID lar yagona va bo‘limlar mavjud', () => {
    expect(new Set(entries.map((e) => e.id)).size).toBe(entries.length);
    for (const e of entries) expect(SECTIONS.some((s) => s.id === e.section), e.id).toBe(true);
  });
  it('hajm', () => {
    expect(entries.length).toBeGreaterThan(150);
    expect(glossary.length).toBeGreaterThan(100);
    expect(labs).toHaveLength(12);
    expect(osiLayers).toHaveLength(7);
  });
  it('har mashqning javobi variantlar ichida va izohi bor', () => {
    for (const l of labs) {
      expect(l.ans).toBeLessThan(l.opts.length);
      expect(l.why).toHaveLength(l.opts.length);
      expect(SIMS[l.sim], l.id).toBeDefined();
    }
  });
  it('slug orqali bo‘lim topiladi', () => {
    expect(sectionBySlug('hujumlar')?.id).toBe('atk');
    expect(sectionBySlug('yoq')).toBeUndefined();
  });
  it('buzilgan ma’lumotni aniq xato bilan rad etadi', () => {
    const dup = { ...content, entries: [...content.entries.slice(0, 1), ...content.entries.slice(0, 1)] };
    expect(() => assertContent(dup)).toThrow(/Dublikat/);
  });
});

describe('Protokollar bo‘limi', () => {
  it('22 ta protokol, hammasida «oddiy tilda» izohi va mashhur nomlar bor', async () => {
    const { entriesOf, entryById } = await import('./content');
    const list = entriesOf('proto');
    expect(list).toHaveLength(22);
    for (const e of list) expect(e.odd && e.odd.length > 40, e.id).toBe(true);
    expect(entryById.get('proto-tcp')?.n).toMatch(/TCP/);
  });
  it('yangi kripto mavzular qo‘shilgan', async () => {
    const { entryById } = await import('./content');
    for (const id of ['crypt-prng', 'crypt-factor', 'crypt-eds']) expect(entryById.has(id), id).toBe(true);
  });
  it('har bir bo‘lim slugi va nomi mavjud', () => {
    expect(sectionBySlug('protokollar')?.id).toBe('proto');
  });
});
