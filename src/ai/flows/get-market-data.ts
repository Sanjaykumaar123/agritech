'use server';
/**
 * @fileOverview Flow for fetching market data.
 *
 * - getMarketData - Fetches current market data for various crops.
 * - MarketDataOutput - The return type for the getMarketData function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { MarketService, type MarketData } from '@/services/market-service';

const MarketPriceSchema = z.object({
  date: z.string(),
  price: z.number(),
});

const MarketInfoSchema = z.object({
  name: z.string(),
  price: z.number(),
});

const CropDataSchema = z.object({
  label: z.string(),
  prices: z.array(MarketPriceSchema),
  markets: z.array(MarketInfoSchema),
});

const MarketDataOutputSchema = z.record(CropDataSchema);

export type MarketDataOutput = z.infer<typeof MarketDataOutputSchema>;

export async function getMarketData(): Promise<MarketDataOutput> {
  return getMarketDataFlow();
}

const getMarketDataFlow = ai.defineFlow(
  {
    name: 'getMarketDataFlow',
    inputSchema: z.void(),
    outputSchema: MarketDataOutputSchema,
  },
  async () => {
    return await MarketService.getMarketData();
  }
);
