import { Bookmark, Menu, Moon, Search, ShieldCheck, Sun } from 'lucide-react';
import { Suspense, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Footer } from './Footer';
import { BottomNav } from './BottomNav';
import { MenuDrawer } from './MenuDrawer';
import { CommandPalette } from '@/components/common/CommandPalette';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { LevelUpDialog } from '@/components/common/LevelUpDialog';
import { PageSkeleton } from '@/components/ui/Skeleton';
import { Toaster } from '@/components/ui/Toaster';
import { useMenuStore } from '@/store/menu';
import { usePaletteStore } from '@/store/palette';
import { useThemeStore } from '@/store/theme';

export function AppShell() {
  const { pathname, hash } = useLocation();

  // Yangi sahifa har doim tepadan boshlansin (#havola bo‘lsa, sahifaning o‘zi o‘sha joyga o‘tadi)
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);
  const openMenu = useMenuStore((s) => s.setOpen);
  const openPalette = usePaletteStore((s) => s.setOpen);

  return (
    <div className="min-h-dvh pb-20 md:pb-0 print:pb-0">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[70] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
      >
        Asosiy mazmunga o‘tish
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur print:hidden">
        <div className="container flex h-16 items-center gap-2">
          <button
            type="button"
            onClick={() => openMenu(true)}
            aria-label="Menyuni ochish"
            aria-haspopup="dialog"
            className="flex h-11 w-11 items-center justify-center rounded-md text-fg hover:bg-surface-2"
          >
            <Menu aria-hidden="true" className="h-6 w-6" />
          </button>
          <Link to="/" className="flex min-h-11 items-center gap-2 rounded-md pr-2 font-semibold">
            <ShieldCheck aria-hidden="true" className="h-6 w-6 text-accent" />
            <span className="hidden sm:inline">Kiberxavfsizlik ensiklopediyasi</span>
            <span className="sm:hidden">Kiber ensiklopediya</span>
          </Link>
          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={() => openPalette(true)}
              aria-label="Qidiruv (Ctrl+K)"
              aria-haspopup="dialog"
              className="flex h-11 w-11 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-fg"
            >
              <Search aria-hidden="true" className="h-5 w-5" />
            </button>
            <Link
              to="/saqlangan"
              aria-label="Saqlangan mavzular"
              className="flex h-11 w-11 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-fg"
            >
              <Bookmark aria-hidden="true" className="h-5 w-5" />
            </Link>
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === 'dark' ? 'Yorug‘ rejimga o‘tish' : 'Qorong‘i rejimga o‘tish'}
              className="flex h-11 w-11 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-fg"
            >
              {theme === 'dark' ? <Sun aria-hidden="true" className="h-5 w-5" /> : <Moon aria-hidden="true" className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="container py-6 outline-none">
        <ErrorBoundary resetKey={pathname}>
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
      <div className="print:hidden">
        <BottomNav />
        <Toaster />
      </div>
      <MenuDrawer />
      <CommandPalette />
      <LevelUpDialog />
    </div>
  );
}
