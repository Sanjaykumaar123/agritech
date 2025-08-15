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
import { marketData } from '@/lib/mocks';
import { MarketChart } from './market-chart';
import type { Metadata } from 'next';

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

      <Tabs defaultValue="wheat" className="w-full">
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
                  <MarketChart crop={key as keyof typeof marketData} />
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
