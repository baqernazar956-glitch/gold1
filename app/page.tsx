import { TrustBadge } from '@/components/TrustBadge';
import { QuickShareBulletin } from '@/components/QuickShareBulletin';
import { HeroCards } from '@/components/HeroCards';
import { MarketChart } from '@/components/MarketChart';
import { GoldKaratsSection } from '@/components/GoldKaratsSection';
import { ProvincesSection } from '@/components/ProvincesSection';
import { ForeignCurrenciesSection } from '@/components/ForeignCurrenciesSection';
import { MarketGuideSection } from '@/components/MarketGuideSection';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <div className="space-y-8 sm:space-y-10 animate-fadeIn">
      {/* 1. Trust & Source Badge */}
      <TrustBadge />

      {/* 2. Quick Share Bulletin for Telegram / WhatsApp */}
      <QuickShareBulletin />

      {/* 3. Primary Live Hero Cards (Dollar Buy/Sell + Mithqal 21k + CBI + Ounce) */}
      <HeroCards />

      {/* 4. Interactive Price History Chart */}
      <MarketChart />

      {/* 5. Gold Karats (24k, 22k, 21k, 18k) */}
      <GoldKaratsSection />

      {/* 6. Provinces Quick Overview */}
      <ProvincesSection isFullPage={false} />

      {/* 7. Foreign & Regional Currencies vs IQD */}
      <ForeignCurrenciesSection />

      {/* 8. Iraqi Citizen & Gold Buyer Guide */}
      <MarketGuideSection />
    </div>
  );
}
