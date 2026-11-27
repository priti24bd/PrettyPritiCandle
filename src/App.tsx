import { useCallback, useEffect, useMemo, useState } from 'react';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { BRAND_CONTACT, CandleProduct } from './data/candles';
import { ProductModal } from './components/ProductModal';
import { InquiryDrawer, InquiryItem } from './components/InquiryDrawer';
import { HomePage, PageId } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { CraftPage } from './pages/CraftPage';
import { CarePage } from './pages/CarePage';
import { ContactPage } from './pages/ContactPage';

const NAV_ITEMS: Array<{ id: PageId; label: string; title: string }> = [
  { id: 'home', label: 'Home', title: 'Pretty Priti Candles — Handmade Candles from Bangladesh' },
  { id: 'collection', label: 'Collection', title: 'Collection — Pretty Priti Candles' },
  { id: 'craft', label: 'Our Craft', title: 'Our Craft — Pretty Priti Candles' },
  { id: 'care', label: 'Candle Care', title: 'Candle Care — Pretty Priti Candles' },
  { id: 'contact', label: 'Contact', title: 'Contact — Pretty Priti Candles' },
];

const VALID_PAGES = new Set<PageId>(['home', 'collection', 'craft', 'care', 'contact']);

function readPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#/, '') as PageId;
  return VALID_PAGES.has(raw) ? raw : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(readPageFromHash);
  const [selectedCandle, setSelectedCandle] = useState<CandleProduct | null>(null);
  const [inquiryItems, setInquiryItems] = useState<InquiryItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = readPageFromHash();
      setActivePage(next);
      setIsMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const meta = NAV_ITEMS.find((item) => item.id === activePage);
    if (meta) {
      document.title = meta.title;
    }
  }, [activePage]);

  const navigateTo = useCallback((page: PageId) => {
    setActivePage(page);
    setIsMobileMenuOpen(false);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const totalInquiryCount = useMemo(
    () => inquiryItems.reduce((sum, item) => sum + item.quantity, 0),
    [inquiryItems]
  );

  const handleAddToInquiry = (candle: CandleProduct, quantity = 1) => {
    setInquiryItems((prev) => {
      const existing = prev.find((i) => i.candle.id === candle.id);
      if (existing) {
        return prev.map((i) =>
          i.candle.id === candle.id ? { ...i, quantity: Math.min(99, i.quantity + quantity) } : i
        );
      }
      return [...prev, { candle, quantity }];
    });
    setIsDrawerOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setInquiryItems((prev) =>
      prev
        .map((item) =>
          item.candle.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setInquiryItems((prev) => prev.filter((item) => item.candle.id !== id));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF8F6] text-[#321328] dark:bg-[#190D16] dark:text-[#F9EAF2]">
      {/* Top Navigation Bar: Strict 3-Zone Contract */}
      <header className="border-b border-[#321328]/10 bg-[#FBF8F6]/95 backdrop-blur-sm dark:border-[#F9EAF2]/10 dark:bg-[#190D16]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Company Logo & Single-line Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            className="inline-flex items-center gap-3 whitespace-nowrap shrink-0"
          >
            <img
              src="/assets/aistudio/Primary_logo_2x_f72323db.png"
              alt="Pretty Priti Candles logo"
              referrerPolicy="no-referrer"
              className="h-10 w-10 rounded-lg object-cover ring-1 ring-[#321328]/10 dark:ring-[#F9EAF2]/15"
            />
            <span className="font-display text-2xl font-bold tracking-tight text-[#9A2E66] dark:text-[#EE8BC0]">
              {BRAND_CONTACT.brandName}
            </span>
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#5E3A51] md:flex dark:text-[#DFC5D4]"
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  className={`whitespace-nowrap shrink-0 pb-0.5 transition ${
                    isCurrent
                      ? 'border-b-2 border-[#9A2E66] font-semibold text-[#9A2E66] dark:border-[#EE8BC0] dark:text-[#EE8BC0]'
                      : 'underline-offset-4 hover:text-[#321328] hover:underline dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#9A2E66] px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 text-white transition hover:bg-[#812354] dark:bg-[#EE8BC0] dark:text-[#190D16] dark:hover:bg-[#F5A6D0]"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">
                Inquiry List{totalInquiryCount > 0 ? ` (${totalInquiryCount})` : ''}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#321328]/15 text-[#321328] md:hidden dark:border-[#F9EAF2]/15 dark:text-[#F9EAF2]"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {isMobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1 border-t border-[#321328]/10 px-6 py-3 text-sm font-medium md:hidden dark:border-[#F9EAF2]/10"
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  className={`rounded-md py-2.5 ${
                    isCurrent
                      ? 'font-semibold text-[#9A2E66] dark:text-[#EE8BC0]'
                      : 'text-[#5E3A51] hover:text-[#9A2E66] dark:text-[#DFC5D4] dark:hover:text-[#EE8BC0]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>

      {/* Active Page Content */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onSelectCandle={setSelectedCandle}
            onAddToInquiry={handleAddToInquiry}
          />
        )}
        {activePage === 'collection' && (
          <CollectionPage
            onSelectCandle={setSelectedCandle}
            onAddToInquiry={handleAddToInquiry}
          />
        )}
        {activePage === 'craft' && <CraftPage onNavigate={navigateTo} />}
        {activePage === 'care' && <CarePage onNavigate={navigateTo} />}
        {activePage === 'contact' && <ContactPage inquiryItems={inquiryItems} />}
      </main>

      {/* Quiet Editorial Footer with Theme Switch */}
      <footer className="border-t border-[#321328]/10 bg-[#FBF8F6] py-10 dark:border-[#F9EAF2]/10 dark:bg-[#190D16]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <img
              src="/assets/aistudio/Primary_logo_2x_f72323db.png"
              alt="Pretty Priti Candles logo"
              referrerPolicy="no-referrer"
              className="h-14 w-14 rounded-xl object-cover ring-1 ring-[#321328]/10 dark:ring-[#F9EAF2]/15"
            />
            <div>
              <p className="font-display text-xl font-semibold text-[#9A2E66] dark:text-[#EE8BC0]">
                {BRAND_CONTACT.fullName}
              </p>
              <p className="mt-1 text-xs text-[#7A536C] dark:text-[#CFA8BF]">
                Handmade in {BRAND_CONTACT.origin} <span aria-hidden="true">·</span>{' '}
                {BRAND_CONTACT.email} <span aria-hidden="true">·</span>{' '}
                {BRAND_CONTACT.whatsappIntl}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#5E3A51] dark:text-[#DFC5D4]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.id);
                }}
                className={
                  activePage === item.id
                    ? 'font-semibold text-[#9A2E66] underline underline-offset-4 dark:text-[#EE8BC0]'
                    : 'hover:underline'
                }
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#321328]/15 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#321328] transition hover:bg-[#F0E6EB] dark:border-[#F9EAF2]/15 dark:text-[#F9EAF2] dark:hover:bg-[#2A1525]"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductModal
        candle={selectedCandle}
        onClose={() => setSelectedCandle(null)}
        onAddToInquiry={handleAddToInquiry}
      />

      <InquiryDrawer
        isOpen={isDrawerOpen}
        items={inquiryItems}
        onClose={() => setIsDrawerOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearAll={() => setInquiryItems([])}
      />
    </div>
  );
}
