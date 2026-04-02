const BASE_GOLD_PRICE_PER_GRAM = 65;

// In-memory price store (can be replaced with Redis/Database later)
let goldPriceHistory = [
  {
    timestamp: new Date(),
    price: BASE_GOLD_PRICE_PER_GRAM,
  },
];

export const priceService = {
  // Get current gold price
  getCurrentPrice: () => {
    if (goldPriceHistory.length > 0) {
      return goldPriceHistory[goldPriceHistory.length - 1].price;
    }
    return BASE_GOLD_PRICE_PER_GRAM;
  },

  // Get price history
  getPriceHistory: (limit = 100) => {
    return goldPriceHistory.slice(-limit);
  },

  // Get price statistics
  getPriceStats: () => {
    if (goldPriceHistory.length === 0) {
      return {
        current: BASE_GOLD_PRICE_PER_GRAM,
        high: BASE_GOLD_PRICE_PER_GRAM,
        low: BASE_GOLD_PRICE_PER_GRAM,
        average: BASE_GOLD_PRICE_PER_GRAM,
      };
    }

    const prices = goldPriceHistory.map((h) => h.price);
    const current = prices[prices.length - 1];
    const high = Math.max(...prices);
    const low = Math.min(...prices);
    const average = prices.reduce((a, b) => a + b, 0) / prices.length;

    return {
      current,
      high,
      low,
      average,
      timestamp: goldPriceHistory[goldPriceHistory.length - 1].timestamp,
    };
  },
};

export default priceService;
