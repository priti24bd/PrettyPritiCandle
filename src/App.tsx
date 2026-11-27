import { useCallback, useEffect, useMemo, useState } from 'react';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { BRAND_CONTACT, CandleProduct, CurrencyDisplay } from './data/candles';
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
  const [currencyMode, setCurrencyMode] = useState<CurrencyDisplay>('both');
  const [selectedCandle, setSelectedCandle] = useState<CandleProduct | null>(null);
  const [inquiryItems, setInquiryItems] = useState<InquiryItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(false);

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
    <div className="flex min-h-screen flex-col bg-white text-zinc-900 dark:bg-[#121214] dark:text-zinc-100">
      {/* Top Navigation Bar: Clean 3-Zone Contract */}
      <header className="border-b border-zinc-200 bg-white/95 backdrop-blur-sm dark:border-zinc-800 dark:bg-[#121214]/95">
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
              className="h-10 w-10 rounded-lg object-cover ring-1 ring-zinc-200 dark:ring-zinc-800"
            />
            <span className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {BRAND_CONTACT.brandName}
            </span>
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-zinc-600 md:flex dark:text-zinc-400"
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
                      ? 'border-b-2 border-zinc-900 font-semibold text-zinc-900 dark:border-zinc-100 dark:text-zinc-100'
                      : 'underline-offset-4 hover:text-zinc-900 hover:underline dark:hover:text-white'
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
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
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
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-900 md:hidden dark:border-zinc-700 dark:text-zinc-100"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {isMobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1 border-t border-zinc-200 px-6 py-3 text-sm font-medium md:hidden dark:border-zinc-800"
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
                      ? 'font-semibold text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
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
            currencyMode={currencyMode}
            onCurrencyChange={setCurrencyMode}
            onNavigate={navigateTo}
            onSelectCandle={setSelectedCandle}
            onAddToInquiry={handleAddToInquiry}
          />
        )}
        {activePage === 'collection' && (
          <CollectionPage
            currencyMode={currencyMode}
            onCurrencyChange={setCurrencyMode}
            onSelectCandle={setSelectedCandle}
            onAddToInquiry={handleAddToInquiry}
          />
        )}
        {activePage === 'craft' && <CraftPage onNavigate={navigateTo} />}
        {activePage === 'care' && <CarePage onNavigate={navigateTo} />}
        {activePage === 'contact' && <ContactPage inquiryItems={inquiryItems} />}
      </main>

      {/* Clean White Minimalist Footer */}
      <footer className="border-t border-zinc-200 bg-white py-10 dark:border-zinc-800 dark:bg-[#121214]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <img
              src="/assets/aistudio/Primary_logo_2x_f72323db.png"
              alt="Pretty Priti Candles logo"
              referrerPolicy="no-referrer"
              className="h-14 w-14 rounded-xl object-cover ring-1 ring-zinc-200 dark:ring-zinc-800"
            />
            <div>
              <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {BRAND_CONTACT.fullName}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Handmade in {BRAND_CONTACT.origin} <span aria-hidden="true">·</span>{' '}
                {BRAND_CONTACT.email} <span aria-hidden="true">·</span>{' '}
                {BRAND_CONTACT.whatsappIntl}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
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
                    ? 'font-semibold text-zinc-900 underline underline-offset-4 dark:text-zinc-100'
                    : 'hover:text-zinc-900 hover:underline dark:hover:text-zinc-100'
                }
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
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
        currencyMode={currencyMode}
        onClose={() => setSelectedCandle(null)}
        onAddToInquiry={handleAddToInquiry}
      />

      <InquiryDrawer
        isOpen={isDrawerOpen}
        items={inquiryItems}
        currencyMode={currencyMode}
        onClose={() => setIsDrawerOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearAll={() => setInquiryItems([])}
      />
    </div>
  );
}
