import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PracticeNav } from '@/components/common/PracticeNav';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { codeLibrary } from '@/data/codeLibrary';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { copyText } from '@/lib/clipboard';
import { toast } from '@/store/toast';

export default function CodeLibraryPage() {
  useDocumentTitle('Kod namunalari');
  const { hash } = useLocation();
  const [copied, setCopied] = useState<string | null>(null);

  // Qidiruvdan kelgan #CODE-xx havolasiga o‘tkazamiz
  useEffect(() => {
    const id = hash.replace('#', '');
    if (id) document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }, [hash]);

  const copy = async (id: string, code: string) => {
    const ok = await copyText(code);
    if (ok) {
      setCopied(id);
      toast.success('Kod nusxalandi.');
      window.setTimeout(() => setCopied((c) => (c === id ? null : c)), 2000);
    } else toast.error('Nusxalab bo‘lmadi. Kodni qo‘lda belgilab nusxalang.');
  };

  return (
    <div data-section="crypt">
      <Breadcrumbs items={[{ label: 'Bosh sahifa', to: '/' }, { label: 'Kod namunalari' }]} />
      <PracticeNav />
      <h1 className="text-2xl font-bold">Kod namunalari</h1>
      <p className="mt-1 max-w-2xl text-muted">Kriptografiya va himoya mavzulari bo‘yicha qisqa, ishga tushiriladigan misollar.</p>
      <p className="mt-2 max-w-2xl rounded-md bg-warn-soft p-3 text-sm text-warn">
        O‘quv namunalari. Ishlab chiqarishga qo‘yishdan oldin o‘z muhitingizda sinab ko‘ring: ayniqsa firewall va server sozlamalari ulanishni uzib qo‘yishi mumkin.
      </p>
      <ul className="mt-5 space-y-4">
        {codeLibrary.map((c) => (
          <li key={c.id} id={c.id} className="card scroll-mt-20 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="font-semibold">{c.title}</h2>
                <p className="mt-1 text-sm text-muted">{c.desc}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge>{c.lang}</Badge>
                <Button variant="secondary" onClick={() => void copy(c.id, c.code)} aria-label={`${c.title} kodini nusxalash`}>
                  {copied === c.id ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
                  {copied === c.id ? 'Nusxalandi' : 'Nusxalash'}
                </Button>
              </div>
            </div>
            <pre className="mt-3 max-h-96 overflow-auto rounded-md bg-surface-2 p-3 text-xs leading-relaxed" tabIndex={0} aria-label={`${c.title} kodi`}>
              <code>{c.code}</code>
            </pre>
          </li>
        ))}
      </ul>
    </div>
  );
}
