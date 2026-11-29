import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderAt } from '@/test/renderApp';

describe('Bosh sahifa', () => {
  it('kuchli tomonlar bloki va 7 ta bo‘lim ko‘rinadi', async () => {
    renderAt('/');
    expect(await screen.findByRole('heading', { level: 2, name: 'Nima uchun shu platforma' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Simulyatorni ochish/ })).toHaveAttribute('href', '/osi?tab=inkapsulyatsiya');
    expect(within(screen.getByRole('main')).getAllByRole('link', { name: /Protokollar/ }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('heading', { level: 3 }).length).toBeGreaterThanOrEqual(7);
  });
});
