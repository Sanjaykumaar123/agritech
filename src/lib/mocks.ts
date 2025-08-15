export const marketData = {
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
      { name: 'Delhi Mandi', price: 2260 },
      { name: 'Mumbai Mandi', price: 2300 },
      { name: 'Jaipur Mandi', price: 2240 },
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
      { name: 'Kolkata Mandi', price: 3575 },
      { name: 'Chennai Mandi', price: 3600 },
      { name: 'Hyderabad Mandi', price: 3550 },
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
      { name: 'Nagpur Mandi', price: 7150 },
      { name: 'Ahmedabad Mandi', price: 7200 },
      { name: 'Ludhiana Mandi', price: 7100 },
    ],
  },
};

export const schemesData = [
  {
    id: 'pm-kisan',
    title: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    description:
      'A government scheme with an objective to provide income support to all the landholding farmer families across the country to enable them to take care of expenses related to agriculture and allied activities as well as domestic needs.',
    eligibility:
      'All landholding farmer families, who have cultivable landholding in their names are eligible to get benefit under the scheme.',
    application:
      'Farmers can self-register through the Farmers Corner in the portal. They can also edit their name in PM-Kisan database as per their Aadhar.',
  },
  {
    id: 'fasal-bima',
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    description:
      'This scheme provides comprehensive insurance coverage against failure of the crop thus helping in stabilising the income of the farmers.',
    eligibility: 'All farmers including sharecroppers and tenant farmers growing notified crops in the notified areas are eligible for coverage.',
    application: 'Enroll through the official PMFBY portal or contact your nearest bank or insurance company.',
  },
  {
    id: 'kcc',
    title: 'Kisan Credit Card (KCC) Scheme',
    description: 'The KCC scheme aims at providing adequate and timely credit support from the banking system under a single window with flexible and simplified procedure to the farmers for their cultivation and other needs.',
    eligibility: 'All farmers - individuals/joint borrowers who are owner cultivators. Tenant farmers, oral lessees & sharecroppers are also eligible.',
    application: 'Apply at any commercial bank, RRB, or cooperative bank. The application form is available online on bank websites.',
  },
];
