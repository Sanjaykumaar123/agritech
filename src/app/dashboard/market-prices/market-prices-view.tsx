'use client';

import { useState, useEffect } from 'react';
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
import { getMarketDataAction } from '@/lib/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { type MarketData } from '@/services/market-service';

export function MarketPricesView() {
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!loading) setLoading(true);
      const result = await getMarketDataAction();
      if ('error' in result) {
        setError(result.error);
      } else {
        setMarketData(result);
      }
      setLoading(false);
    };

    fetchData(); // Initial fetch

    const interval = setInterval(fetchData, 5000); // Fetch every 5 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount

  if (loading && !marketData) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Failed to load market data</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!marketData) {
    return null; // or some other placeholder
  }

  const defaultTab = Object.keys(marketData)[0] || '';

  return (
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
                <MarketChart data={value.prices} />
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
                      <TableHead className="text-right">
                        Price (per Quintal)
                      </TableHead>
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
  );
}
