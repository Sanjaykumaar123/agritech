import type { Metadata } from 'next';
import { MarketPricesView } from './market-prices-view';

export const metadata: Metadata = {
  title: 'KisanMitra | Market Prices',
  description: 'Track real-time market prices for your crops.',
};

export default function MarketPricesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">
          Real-Time Market Prices
        </h1>
        <p className="text-muted-foreground">
          Track live prices, view trends, and decide the best time to sell your
          produce.
        </p>
      </div>
      <MarketPricesView />
    </div>
  );
}
