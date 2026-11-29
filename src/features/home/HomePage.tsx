import { Shuffle, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '@/components/common/icons';
import { LevelBadge } from '@/components/common/LevelBadge';
import { Button } from '@/components/ui/Button';
import { entries, entriesOf, glossary, labs } from '@/data/content';
import { CRYPTO_LABS } from '@/data/cryptoLabs';
import { TOTAL_PRACTICE } from '@/data/practice';
import { SECTIONS } from '@/data/sections';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { browserKV } from '@/lib/storage';
import { Highlights } from './Highlights';
import { useAuthStore } from '@/store/auth';

const ONBOARD_KEY = 'enc.onboarded.v1';

function Onboarding() {
  const [visible, setVisible] = useState(() => browserKV.get(ONBOARD_KEY) !== '1');
  if (!visible) return null;
  const close = () => {
    browserKV.set(ONBOARD_KEY, '1');
    setVisible(false);
  };
  return (
    <section aria-label="Qisqa yo‘riqnoma" className="card relative mb-6 border-accent/30 bg-accent-soft p-4 pr-14">
      <h2 className="font-semibold">Qanday foydalaniladi</h2>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
        <li>Bo‘limni tanlang va mavzuni o‘qing.</li>
        <li>Profil yarating: o‘qiganlaringiz va XP saqlanadi.</li>
        <li>«Amaliyot»da vaziyatli mashqlarni yechib, daraja oshiring.</li>
      </ol>
      <button
        type="button"
        onClick={close}
        aria-label="Yo‘riqnomani yopish"
        className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-md hover:bg-black/5"
      >
        <X aria-hidden="true" className="h-4 w-4" />
      </button>
    </section>
  );
}

export default function HomePage() {
  useDocumentTitle();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const goRandom = () => {
    const pool = user ? entries.filter((e) => !user.read.includes(e.id)) : entries;
    const list = pool.length > 0 ? pool : entries;
    const pick = list[Math.floor(Math.random() * list.length)];
    if (pick) navigate(`/mavzu/${pick.id}`);
  };

  return (
    <div>
      <Onboarding />
      <section className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Kiberxavfsizlik ensiklopediyasi</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Talabalar uchun o‘zbek tilidagi o‘quv qo‘llanma: {entries.length} ta mavzu, {glossary.length} ta atama va {TOTAL_PRACTICE} ta amaliy mashq.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/bolim/asoslar" className="inline-flex min-h-11 items-center rounded-md bg-accent px-5 text-sm font-medium text-accent-fg hover:opacity-90">
            Asoslardan boshlash
          </Link>
          <Button variant="secondary" onClick={goRandom}>
            <Shuffle aria-hidden="true" className="h-4 w-4" />
            Tasodifiy mavzu
          </Button>
        </div>
      </section>

      {user ? (
        <section aria-label="Sizning progressingiz" className="card mb-8 grid gap-4 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="mb-3 text-sm text-muted">Salom, {user.fio.split(' ')[0]}!</p>
            <LevelBadge xp={user.xp} />
          </div>
          <dl className="grid grid-cols-2 gap-4 text-center">
            <div>
              <dt className="text-xs text-muted">O‘qilgan</dt>
              <dd className="text-xl font-bold">{user.read.length}/{entries.length}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Mashqlar</dt>
              <dd className="text-xl font-bold">{user.labs.length}/{TOTAL_PRACTICE}</dd>
            </div>
          </dl>
        </section>
      ) : null}

      <Highlights />

      <h2 className="mb-3 text-lg font-semibold">Bo‘limlar</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SECTIONS.map((s) => {
          const list = entriesOf(s.id);
          const done = user ? list.filter((e) => user.read.includes(e.id)).length : 0;
          return (
            <li key={s.id} data-section={s.tone}>
              <Link to={`/bolim/${s.slug}`} className="card group flex h-full flex-col gap-2 p-4 transition-shadow hover:shadow-pop">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent-soft text-accent">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-semibold group-hover:text-accent">{s.title}</h3>
                <p className="text-sm text-muted">{s.blurb}</p>
                <p className="mt-auto pt-1 text-xs text-muted">
                  {list.length} ta {s.noun}
                  {user ? ` · ${done} ta o‘qilgan` : ''}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { to: '/osi', t: 'OSI va TCP/IP', d: 'Inkapsulyatsiya, sarlavhalar, NAT va ARP: bosqichma-bosqich simulyator.', i: 'chain' },
          { to: '/amaliyot', t: 'Amaliyot', d: `${labs.length} ta vaziyatli mashq va animatsion sahnalar.`, i: 'firewall' },
          { to: '/kripto', t: 'Kripto laboratoriyalar', d: `${CRYPTO_LABS.length} ta kalkulyator: Sezar, RSA, SHA-256, elliptik egri chiziqlar.`, i: 'key' },
          { to: '/lugat', t: 'Lug‘at', d: `${glossary.length} ta atama: qidirish va harf bo‘yicha.`, i: 'book' },
        ].map((x) => (
          <li key={x.to}>
            <Link to={x.to} className="card flex h-full items-start gap-3 p-4 hover:shadow-pop">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent">
                <Icon name={x.i} className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold">{x.t}</span>
                <span className="block text-sm text-muted">{x.d}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
