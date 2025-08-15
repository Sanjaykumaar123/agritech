import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MarketChart } from './market-chart';
import type { Metadata } from 'next';
import { getMarketDataAction } from '@/lib/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';
import { type MarketData } from '@/services/market-service';

export const metadata: Metadata = {
  title: 'KisanMitra | Market Prices',
  description: 'Track real-time market prices for your crops.',
};

export default async function MarketPricesPage() {
  const marketDataResult = await getMarketDataAction();

  if ('error' in marketDataResult) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Failed to load market data</AlertTitle>
        <AlertDescription>{marketDataResult.error}</AlertDescription>
      </Alert>
    );
  }
  
  const marketData = marketDataResult as MarketData;
  const defaultTab = Object.keys(marketData)[0] || '';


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

      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList>
          {Object.entries(marketData).map(([key, value]) => (
            <TabsTrigger key={key} value={key}>
              {value.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {Object.entries(marketData).map(([key, value]) => (
          <TabsContent value={key} key={key}>
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">
                    {value.label} Price Trend
                  </CardTitle>
                  <CardDescription>
                    Price fluctuations over the last 7 days.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <MarketChart
                    data={value.prices}
                  />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">
                    Current Mandi Prices
                  </CardTitle>
                  <CardDescription>
                    Live rates from major markets across the country.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Market (Mandi)</TableHead>
                        <TableHead className="text-right">Price (per Quintal)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {value.markets.map((market) => (
                        <TableRow key={market.name}>
                          <TableCell className="font-medium">
                            {market.name}
                          </TableCell>
                          <TableCell className="text-right">
                            ₹{market.price.toLocaleString('en-IN')}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
