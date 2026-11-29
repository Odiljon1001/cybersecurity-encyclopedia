import { ArrowLeft, ArrowRight, Bookmark, Check, CheckCircle2 } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Icon } from '@/components/common/icons';
import { SafeSvg } from '@/components/common/SafeSvg';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { entriesOf, entryById, groupOf, metaOf } from '@/data/content';
import { FIELDS } from '@/data/fields';
import type { FieldDef } from '@/data/fields';
import { sectionById } from '@/data/sections';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useBookmarks } from '@/store/bookmarks';
import { toast } from '@/store/toast';
import { useAuthStore } from '@/store/auth';
import { XP_READ } from '@/data/levels';
import type { Entry } from '@/types';

function FieldView({ entry, field }: { entry: Entry; field: FieldDef }) {
  const value = entry[field.key];
  if (typeof value !== 'string' || value === '') return null;
  if (field.kind === 'callout') {
    return (
      <section className="rounded-lg border border-accent/30 bg-accent-soft p-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">{field.label}</h2>
        <p className="mt-1.5 leading-relaxed">{value}</p>
      </section>
    );
  }
  return (
    <section className="space-y-1.5">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">{field.label}</h2>
      {field.kind === 'list' ? (
        <ul className="flex flex-wrap gap-2">
          {value
            .split(';')
            .map((s) => s.trim().replace(/\.$/, ''))
            .filter(Boolean)
            .map((s) => (
              <li key={s} className="rounded-md bg-surface-2 px-3 py-1.5 text-sm">
                {s}
              </li>
            ))}
        </ul>
      ) : (
        <p className="leading-relaxed">{value}</p>
      )}
    </section>
  );
}

export default function EntryPage() {
  const { id } = useParams();
  const entry = id ? entryById.get(id) : undefined;
  const user = useAuthStore((s) => s.user);
  const toggleRead = useAuthStore((s) => s.toggleRead);
  const saved = useBookmarks((s) => (entry ? s.ids.includes(entry.id) : false));
  const toggleSaved = useBookmarks((s) => s.toggle);
  useDocumentTitle(entry?.n);

  if (!entry) return <Navigate to="/404" replace />;

  const section = sectionById(entry.section);
  const siblings = entriesOf(entry.section);
  const idx = siblings.findIndex((e) => e.id === entry.id);
  const prev = idx > 0 ? siblings[idx - 1] : undefined;
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : undefined;
  const isRead = user?.read.includes(entry.id) ?? false;
  const meta = metaOf(entry);

  const onToggle = () => {
    const res = toggleRead(entry.id);
    if (!res) return;
    if (res.read) toast.success(res.gained > 0 ? `O‘qilgan deb belgilandi: +${res.gained} XP` : 'O‘qilgan deb belgilandi');
    else toast.info(res.gained < 0 ? `Belgi olib tashlandi: ${res.gained} XP` : 'Belgi olib tashlandi');
  };

  return (
    <article data-section={section.tone} className="mx-auto max-w-3xl">
      <Breadcrumbs
        items={[
          { label: 'Bosh sahifa', to: '/' },
          { label: section.title, to: `/bolim/${section.slug}` },
          { label: entry.n },
        ]}
      />
      <header className="mb-6 flex items-start gap-4">
        {entry.logo ? (
          <SafeSvg markup={entry.logo} className="h-14 w-14" />
        ) : (
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
            <Icon name={meta.i} className="h-7 w-7" />
          </span>
        )}
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{entry.n}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge>{groupOf(entry)}</Badge>
            <Badge tone="neutral">{entry.yr}</Badge>
            {isRead ? (
              <Badge tone="good">
                <Check aria-hidden="true" className="h-3 w-3" /> O‘qilgan
              </Badge>
            ) : null}
          </div>
        </div>
      </header>

      <div className="mb-4">
        <Button
          variant="secondary"
          aria-pressed={saved}
          onClick={() => toast.info(toggleSaved(entry.id) ? 'Saqlandi.' : 'Saqlanganlardan olib tashlandi.')}
        >
          <Bookmark aria-hidden="true" className={saved ? 'h-4 w-4 fill-current' : 'h-4 w-4'} />
          {saved ? 'Saqlangan' : 'Saqlash'}
        </Button>
      </div>
      <p className="mb-6 rounded-lg bg-accent-soft p-4 text-base leading-relaxed">{entry.ta}</p>

      <div className="space-y-5">
        {FIELDS[entry.section].map((f) => (
          <FieldView key={f.key} entry={entry} field={f} />
        ))}

        {entry.sv ? (
          <section className="space-y-1.5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">Mustahkamlash</h2>
            <details className="rounded-md bg-accent-soft p-3">
              <summary className="cursor-pointer font-medium">{entry.sv[0]}</summary>
              <p className="mt-2">{entry.sv[1]}</p>
            </details>
          </section>
        ) : null}

        {entry.ma && entry.ma.length > 0 ? (
          <section className="space-y-1.5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">Manbalar</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
              {entry.ma.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      <div className="card mt-8 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        {user ? (
          <>
            <p className="text-sm text-muted">
              {isRead ? 'Bu mavzu o‘qilgan.' : `Mavzuni o‘qib bo‘lgach belgilang: +${XP_READ} XP.`}
            </p>
            <Button variant={isRead ? 'secondary' : 'primary'} onClick={onToggle} aria-pressed={isRead}>
              <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
              {isRead ? 'Belgini olib tashlash' : 'O‘qildi deb belgilash'}
            </Button>
          </>
        ) : (
          <>
            <p className="text-sm text-muted">Progress va XP saqlash uchun profil yarating.</p>
            <Link to="/profil" className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-accent-fg">
              Kirish yoki ro‘yxatdan o‘tish
            </Link>
          </>
        )}
      </div>

      <nav aria-label="Mavzular orasida" className="mt-6 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link to={`/mavzu/${prev.id}`} className="card flex min-h-14 items-center gap-2 p-3 hover:shadow-pop">
            <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0 text-muted" />
            <span className="min-w-0">
              <span className="block text-xs text-muted">Oldingi</span>
              <span className="block truncate font-medium">{prev.n}</span>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/mavzu/${next.id}`} className="card flex min-h-14 items-center justify-end gap-2 p-3 text-right hover:shadow-pop">
            <span className="min-w-0">
              <span className="block text-xs text-muted">Keyingi</span>
              <span className="block truncate font-medium">{next.n}</span>
            </span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted" />
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
