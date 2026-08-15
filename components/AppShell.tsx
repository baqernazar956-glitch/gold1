'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  TrendingUp,
  MapPin,
  Calculator,
  ShieldCheck,
  RefreshCw,
  Clock,
  Menu,
  X,
  Radio,
  ExternalLink,
  ChevronLeft
} from 'lucide-react';
import { useMarket } from '@/context/MarketContext';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { summary, provinces, isRefreshing, refreshData, timeAgoText } = useMarket();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [baghdadTime, setBaghdadTime] = useState<string>('');

  // Update Baghdad live clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Baghdad',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setBaghdadTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { href: '/', label: 'الرئيسية', sublabel: 'LIVE OVERVIEW', icon: TrendingUp },
    { href: '/provinces', label: 'المحافظات', sublabel: '14 EXCHANGES', icon: MapPin },
    { href: '/calculator', label: 'حاسبة الذهب', sublabel: 'CONVERTER', icon: Calculator },
  ];

  // Marquee string with live dynamic prices
  const baghdadPrice = provinces.find(p => p.id === 'baghdad_kifah') || provinces[0];
  const erbilPrice = provinces.find(p => p.id === 'erbil') || provinces[2];
  const basraPrice = provinces.find(p => p.id === 'basra') || provinces[4];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f7f4] text-[#1a1a1a]">
      {/* 1. Top Amber Marquee Strip */}
      <div className="bg-[#b45309] text-white py-1.5 px-4 overflow-hidden select-none border-b border-[#92400e] text-xs font-bold font-mono-data tracking-wide z-30">
        <div className="animate-ticker-marquee flex items-center gap-12 whitespace-nowrap">
          <div className="flex items-center gap-8">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping"></span>
              <span>بغداد (الكفاح): {baghdadPrice?.sell_price?.toLocaleString('en-US') || '150,500'} / {baghdadPrice?.buy_price?.toLocaleString('en-US') || '150,250'} د.ع</span>
            </span>
            <span>—</span>
            <span>مثقال الذهب عيار 21: {summary?.mithqal_21k_iqd?.toLocaleString('en-US') || '515,000'} د.ع</span>
            <span>—</span>
            <span>أربيل: {erbilPrice?.sell_price?.toLocaleString('en-US') || '150,750'} د.ع</span>
            <span>—</span>
            <span>أونصة الذهب عالمياً: ${(summary?.gold_ounce_usd ?? 2920.50).toFixed(2)}</span>
            <span>—</span>
            <span>البصرة (العشار): {basraPrice?.sell_price?.toLocaleString('en-US') || '150,700'} د.ع</span>
            <span>—</span>
            <span>سعر البنك المركزي الرسمي: {summary?.cbi_official_rate || 1320} د.ع</span>
            <span>—</span>
            <span>أونصة الفضة: ${(summary?.silver_ounce_usd ?? 32.40).toFixed(2)}</span>
          </div>
          {/* Duplicate loop */}
          <div className="flex items-center gap-8">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping"></span>
              <span>بغداد (الكفاح): {baghdadPrice?.sell_price?.toLocaleString('en-US') || '150,500'} / {baghdadPrice?.buy_price?.toLocaleString('en-US') || '150,250'} د.ع</span>
            </span>
            <span>—</span>
            <span>مثقال الذهب عيار 21: {summary?.mithqal_21k_iqd?.toLocaleString('en-US') || '515,000'} د.ع</span>
            <span>—</span>
            <span>أربيل: {erbilPrice?.sell_price?.toLocaleString('en-US') || '150,750'} د.ع</span>
            <span>—</span>
            <span>أونصة الذهب عالمياً: ${(summary?.gold_ounce_usd ?? 2920.50).toFixed(2)}</span>
            <span>—</span>
            <span>البصرة (العشار): {basraPrice?.sell_price?.toLocaleString('en-US') || '150,700'} د.ع</span>
            <span>—</span>
            <span>سعر البنك المركزي الرسمي: {summary?.cbi_official_rate || 1320} د.ع</span>
            <span>—</span>
            <span>أونصة الفضة: ${(summary?.silver_ounce_usd ?? 32.40).toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* 2. Responsive App Shell Layout */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-[calc(100vh-32px-48px)]">
        {/* Mobile Header Bar (Visible on < lg screens) */}
        <header className="lg:hidden bg-white border-b border-[#1a1a1a]/10 p-4 flex items-center justify-between sticky top-0 z-20">
          <Link href="/" className="flex items-center gap-2">
            <div>
              <h1 className="font-display text-xl text-[#1a1a1a]">
                بورصة <span className="text-[#b45309]">العراق</span>
              </h1>
              <span className="terminal-label block text-[9px] -mt-1">IQD MARKET TERMINAL v2.0</span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={() => refreshData()}
              disabled={isRefreshing}
              className="p-2 border border-[#1a1a1a]/10 rounded bg-[#f8f7f4] text-[#1a1a1a] text-xs"
              title="تحديث فوري"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#b45309]' : ''}`} />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-[#1a1a1a]/10 rounded bg-[#f8f7f4] text-[#1a1a1a]"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <nav className="lg:hidden bg-white border-b-2 border-[#1a1a1a] p-4 flex flex-col gap-1 z-20">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between p-3 rounded text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#1a1a1a] text-white'
                      : 'text-[#1a1a1a] hover:bg-[#1a1a1a]/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{link.label}</span>
                  </div>
                  <span className={`terminal-label ${isActive ? 'text-amber-400' : 'text-slate-500'}`}>
                    {link.sublabel}
                  </span>
                </Link>
              );
            })}
          </nav>
        )}

        {/* Desktop Sidebar (Fixed 280px, border-left in RTL) */}
        <aside className="hidden lg:flex w-[280px] bg-white border-l border-[#1a1a1a]/10 p-6 flex-col justify-between shrink-0 sticky top-0 h-[calc(100vh-32px-48px)]">
          <div className="flex flex-col">
            {/* Brand */}
            <div className="mb-8 pb-6 border-b border-[#1a1a1a]/10">
              <Link href="/" className="group block">
                <h1 className="font-display text-2xl tracking-tight text-[#1a1a1a] group-hover:text-[#b45309] transition-colors">
                  بورصة <span className="text-[#b45309]">العراق</span>
                </h1>
                <span className="terminal-label block text-[10px] tracking-wider mt-1 text-[#1a1a1a]/60">
                  IQD MARKET TERMINAL v2.0
                </span>
              </Link>
            </div>

            {/* Navigation links */}
            <nav>
              <ul className="space-y-1.5">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-bold transition-all ${
                          isActive
                            ? 'bg-[#1a1a1a] text-white shadow-sm'
                            : 'text-[#1a1a1a] hover:bg-[#1a1a1a]/5'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-[#b45309]' : 'text-[#1a1a1a]/60'}`} />
                          <span>{link.label}</span>
                        </div>
                        <span className={`terminal-label text-[9px] ${isActive ? 'text-amber-400' : 'text-[#1a1a1a]/40'}`}>
                          {link.sublabel}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Sidebar Bottom: Status & Refresh */}
          <div className="pt-6 border-t border-[#1a1a1a]/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="terminal-label">LAST UPDATED</span>
                <span className="font-mono-data text-xs text-[#1a1a1a] font-bold mt-0.5">
                  {timeAgoText || 'Live Synced'}
                </span>
              </div>
              <button
                onClick={() => refreshData()}
                disabled={isRefreshing}
                className="p-2 rounded bg-[#f8f7f4] border border-[#1a1a1a]/10 hover:border-[#1a1a1a]/30 text-[#1a1a1a] transition-all disabled:opacity-50"
                title="تحديث البيانات"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#b45309]' : ''}`} />
              </button>
            </div>

            <div className="p-3 bg-[#f8f7f4] border border-[#1a1a1a]/5 rounded-lg text-[11px] leading-relaxed text-[#1a1a1a]/70">
              <div className="flex items-center gap-1.5 font-bold text-[#1a1a1a] mb-1">
                <Radio className="w-3 h-3 text-[#065f46]" />
                <span>اتصال حي بالبورصة</span>
              </div>
              <span>مزامنة مباشرة مع بورصتي الكفاح والحارثية وأسواق الصاغة.</span>
            </div>
          </div>
        </aside>

        {/* Main Content Pane with Dot Pattern */}
        <main className="flex-1 terminal-grid-bg p-4 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* 3. Footer Bar */}
      <footer className="bg-[#1a1a1a] text-[#f8f7f4] py-4 px-6 border-t border-[#1a1a1a] text-xs z-30 space-y-2">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-data">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <span className="font-bold tracking-wider">© 2026 IRAQ MARKET TERMINAL</span>
            <span className="hidden md:inline opacity-30">|</span>
            <Link href="/privacy" className="text-slate-300 hover:text-amber-400 underline transition-colors">
              سياسة الخصوصية
            </Link>
            <span className="opacity-30">•</span>
            <Link href="/terms" className="text-slate-300 hover:text-amber-400 underline transition-colors">
              شروط الاستخدام
            </Link>
            <span className="opacity-30">•</span>
            <Link href="/contact" className="text-slate-300 hover:text-amber-400 underline transition-colors">
              اتصل بنا
            </Link>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
              STATUS: LIVE
            </span>
            <span className="opacity-80">BAGHDAD, IQ</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
