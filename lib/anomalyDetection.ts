export interface PriceData {
  timestamp: number;
  date: string;
  price: number;
}

export interface Anomaly {
  date: string;
  price: number;
  type: 'high' | 'low';
  zScore: number;
  expectedPrice: number;
}

// Z-score based anomaly detection
export function detectAnomalies(
  prices: PriceData[],
  threshold: number = 2.5
): Anomaly[] {
  if (prices.length < 2) return [];

  // Calculate moving average and standard deviation
  const windowSize = Math.min(7, Math.floor(prices.length / 2));
  const anomalies: Anomaly[] = [];

  for (let i = windowSize; i < prices.length; i++) {
    const window = prices.slice(i - windowSize, i);
    const windowPrices = window.map((p) => p.price);
    
    const mean = windowPrices.reduce((sum, p) => sum + p, 0) / windowPrices.length;
    const variance = windowPrices.reduce((sum, p) => sum + Math.pow(p - mean, 2), 0) / windowPrices.length;
    const stdDev = Math.sqrt(variance);

    const currentPrice = prices[i].price;
    const zScore = stdDev > 0 ? (currentPrice - mean) / stdDev : 0;

    if (Math.abs(zScore) > threshold) {
      anomalies.push({
        date: prices[i].date,
        price: currentPrice,
        type: zScore > 0 ? 'high' : 'low',
        zScore,
        expectedPrice: mean,
      });
    }
  }

  return anomalies;
}

// IQR (Interquartile Range) based anomaly detection
export function detectAnomaliesIQR(prices: PriceData[], multiplier: number = 1.5): Anomaly[] {
  if (prices.length < 4) return [];

  const sortedPrices = [...prices].sort((a, b) => a.price - b.price);
  const q1Index = Math.floor(sortedPrices.length * 0.25);
  const q3Index = Math.floor(sortedPrices.length * 0.75);
  
  const q1 = sortedPrices[q1Index].price;
  const q3 = sortedPrices[q3Index].price;
  const iqr = q3 - q1;
  
  const lowerBound = q1 - multiplier * iqr;
  const upperBound = q3 + multiplier * iqr;

  const anomalies: Anomaly[] = [];

  for (const priceData of prices) {
    if (priceData.price < lowerBound) {
      anomalies.push({
        date: priceData.date,
        price: priceData.price,
        type: 'low',
        zScore: (priceData.price - q1) / iqr,
        expectedPrice: q1,
      });
    } else if (priceData.price > upperBound) {
      anomalies.push({
        date: priceData.date,
        price: priceData.price,
        type: 'high',
        zScore: (priceData.price - q3) / iqr,
        expectedPrice: q3,
      });
    }
  }

  return anomalies;
}

// Moving average deviation detection
export function detectAnomaliesMovingAverage(
  prices: PriceData[],
  windowSize: number = 5,
  deviationThreshold: number = 0.15
): Anomaly[] {
  if (prices.length < windowSize) return [];

  const anomalies: Anomaly[] = [];

  for (let i = windowSize; i < prices.length; i++) {
    const window = prices.slice(i - windowSize, i);
    const windowPrices = window.map((p) => p.price);
    
    const movingAverage = windowPrices.reduce((sum, p) => sum + p, 0) / windowPrices.length;
    const currentPrice = prices[i].price;
    const deviation = Math.abs((currentPrice - movingAverage) / movingAverage);

    if (deviation > deviationThreshold) {
      anomalies.push({
        date: prices[i].date,
        price: currentPrice,
        type: currentPrice > movingAverage ? 'high' : 'low',
        zScore: deviation,
        expectedPrice: movingAverage,
      });
    }
  }

  return anomalies;
}
