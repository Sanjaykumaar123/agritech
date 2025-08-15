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
// For now, we're using mock data.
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
      { name: 'Lucknow Mandi (UP)', price: 2255 },
      { name: 'Bhopal Mandi (MP)', price: 2235 },
      { name: 'Chandigarh Mandi (Punjab)', price: 2270 },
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
      { name: 'Kolkata Mandi (WB)', price: 3575 },
      { name: 'Chennai Mandi (TN)', price: 3600 },
      { name: 'Hyderabad Mandi (Telangana)', price: 3550 },
      { name: 'Vijayawada Mandi (AP)', price: 3580 },
      { name: 'Patna Mandi (Bihar)', price: 3525 },
      { name: 'Raipur Mandi (Chhattisgarh)', price: 3545 },
    ],
  },
  cotton: {
    label: 'Cotton',
    prices: [
      { date: '2023-11-01', price: 7000 },
      { date: '2023-11-02', price: 7050 },
      { date: '2023-11-03', price: 7020 },
      { date: '2023-11-04', price: 7100 },
      { date: '2023-11-05, price: 7120 },
      { date: '2023-11-06', price: 7110 },
      { date: '2023-11-07', price: 7150 },
    ],
    markets: [
      { name: 'Nagpur Mandi (Maharashtra)', price: 7150 },
      { name: 'Ahmedabad Mandi (Gujarat)', price: 7200 },
      { name: 'Ludhiana Mandi (Punjab)', price: 7100 },
      { name: 'Guntur Mandi (AP)', price: 7180 },
      { name: 'Hubli Mandi (Karnataka)', price: 7125 },
      { name: 'Indore Mandi (MP)', price: 7080 },
    ],
  },
};


export class MarketService {
  static async getMarketData(): Promise<MarketData> {
    // Simulate an API call
    return Promise.resolve(MOCK_MARKET_DATA);
  }
}
