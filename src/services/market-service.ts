/**
 * @fileoverview Service for fetching market data.
 */

export type MarketPrice = {
  date: string;
  price: number;
};

export type MarketInfo = {
  name: string;
  price: number;
};

export type CropData = {
  label: string;
  prices: MarketPrice[];
  markets: MarketInfo[];
};

export type MarketData = {
  [crop: string]: CropData;
};

// In a real application, this would fetch data from an external API.
// For now, we're using mock data and randomizing it to simulate real-time changes.
const MOCK_MARKET_DATA: MarketData = {
  wheat: {
    label: 'Wheat',
    prices: [
      { date: '2023-11-01', price: 2200 },
      { date: '2023-11-02', price: 2210 },
      { date: '2023-11-03', price: 2205 },
      { date: '2023-11-04', price: 2230 },
      { date: '2023-11-05', price: 2250 },
      { date: '2023-11-06', price: 2245 },
      { date: '2023-11-07', price: 2260 },
    ],
    markets: [
      { name: 'Delhi Mandi (Delhi)', price: 2260 },
      { name: 'Mumbai Mandi (Maharashtra)', price: 2300 },
      { name: 'Jaipur Mandi (Rajasthan)', price: 2240 },
      { name: 'Lucknow Mandi (Uttar Pradesh)', price: 2255 },
      { name: 'Bhopal Mandi (Madhya Pradesh)', price: 2235 },
      { name: 'Chandigarh Mandi (Punjab)', price: 2270 },
      { name: 'Kolkata Mandi (West Bengal)', price: 2280 },
      { name: 'Chennai Mandi (Tamil Nadu)', price: 2310 },
      { name: 'Bengaluru Mandi (Karnataka)', price: 2290 },
      { name: 'Ahmedabad Mandi (Gujarat)', price: 2285 },
      { name: 'Pune Mandi (Maharashtra)', price: 2295 },
      { name: 'Hyderabad Mandi (Telangana)', price: 2275 },
    ],
  },
  rice: {
    label: 'Rice',
    prices: [
      { date: '2023-11-01', price: 3500 },
      { date: '2023-11-02', price: 3520 },
      { date: '2023-11-03', price: 3510 },
      { date: '2023-11-04', price: 3550 },
      { date: '2023-11-05', price: 3540 },
      { date: '2023-11-06', price: 3560 },
      { date: '2023-11-07', price: 3575 },
    ],
    markets: [
      { name: 'Kolkata Mandi (West Bengal)', price: 3575 },
      { name: 'Chennai Mandi (Tamil Nadu)', price: 3600 },
      { name: 'Hyderabad Mandi (Telangana)', price: 3550 },
      { name: 'Vijayawada Mandi (Andhra Pradesh)', price: 3580 },
      { name: 'Patna Mandi (Bihar)', price: 3525 },
      { name: 'Raipur Mandi (Chhattisgarh)', price: 3545 },
      { name: 'Bhubaneswar Mandi (Odisha)', price: 3565 },
      { name: 'Guwahati Mandi (Assam)', price: 3590 },
      { name: 'Lucknow Mandi (Uttar Pradesh)', price: 3530 },
      { name: 'Mumbai Mandi (Maharashtra)', price: 3610 },
    ],
  },
  cotton: {
    label: 'Cotton',
    prices: [
      { date: '2023-11-01', price: 7000 },
      { date: '2023-11-02', price: 7050 },
      { date: '2023-11-03', price: 7020 },
      { date: '2023-11-04', price: 7100 },
      { date: '2023-11-05', price: 7120 },
      { date: '2023-11-06', price: 7110 },
      { date: '2023-11-07', price: 7150 },
    ],
    markets: [
      { name: 'Nagpur Mandi (Maharashtra)', price: 7150 },
      { name: 'Ahmedabad Mandi (Gujarat)', price: 7200 },
      { name: 'Ludhiana Mandi (Punjab)', price: 7100 },
      { name: 'Guntur Mandi (Andhra Pradesh)', price: 7180 },
      { name: 'Hubli Mandi (Karnataka)', price: 7125 },
      { name: 'Indore Mandi (Madhya Pradesh)', price: 7080 },
      { name: 'Hisar Mandi (Haryana)', price: 7090 },
      { name: 'Adilabad Mandi (Telangana)', price: 7160 },
      { name: 'Rajkot Mandi (Gujarat)', price: 7210 },
      { name: 'Aurangabad Mandi (Maharashtra)', price: 7140 },
    ],
  },
  sugarcane: {
    label: 'Sugarcane',
    prices: [
      { date: '2023-11-01', price: 315 },
      { date: '2023-11-02', price: 318 },
      { date: '2023-11-03', price: 316 },
      { date: '2023-11-04', price: 320 },
      { date: '2023-11-05', price: 322 },
      { date: '2023-11-06', price: 321 },
      { date: '2023-11-07', price: 325 },
    ],
    markets: [
      { name: 'Muzaffarnagar Mandi (Uttar Pradesh)', price: 325 },
      { name: 'Kolhapur Mandi (Maharashtra)', price: 330 },
      { name: 'Belagavi Mandi (Karnataka)', price: 320 },
      { name: 'Mandya Mandi (Karnataka)', price: 318 },
      { name: 'Erode Mandi (Tamil Nadu)', price: 315 },
      { name: 'Ludhiana Mandi (Punjab)', price: 328 },
      { name: 'Meerut Mandi (Uttar Pradesh)', price: 326 },
      { name: 'Pune Mandi (Maharashtra)', price: 332 },
    ],
  },
};

/**
 * Generates a random fluctuation for a given price.
 * @param price The base price.
 * @returns The price with a small random fluctuation.
 */
function fluctuate(price: number): number {
  const percentage = (Math.random() - 0.5) * 0.02; // Fluctuate by +/- 1%
  return Math.round(price * (1 + percentage));
}

export class MarketService {
  static async getMarketData(): Promise<MarketData> {
    // Simulate real-time data by applying fluctuations to the mock data.
    const realTimeData = JSON.parse(JSON.stringify(MOCK_MARKET_DATA)); // Deep copy

    for (const crop in realTimeData) {
      // Fluctuate historical prices
      realTimeData[crop].prices.forEach((pricePoint: MarketPrice) => {
        pricePoint.price = fluctuate(pricePoint.price);
      });

      // Fluctuate current market prices
      realTimeData[crop].markets.forEach((market: MarketInfo) => {
        market.price = fluctuate(market.price);
      });
    }

    return Promise.resolve(realTimeData);
  }
}
