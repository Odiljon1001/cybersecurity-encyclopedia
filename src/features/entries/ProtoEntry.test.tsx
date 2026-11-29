import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderAt } from '@/test/renderApp';

describe('Protokol mavzusi', () => {
  it('«Oddiy tilda» bloki ko‘rsatiladi va bo‘lim ro‘yxatida 22 ta protokol bor', async () => {
    renderAt('/mavzu/proto-tcp');
    expect(
      await screen.findByRole('heading', { level: 2, name: 'Oddiy tilda' }),
    ).toBeInTheDocument();
  });
  it('bo‘lim sahifasi ochiladi', async () => {
    renderAt('/bolim/protokollar');
    expect(await screen.findByText('22 ta protokol')).toBeInTheDocument();
  });
});
