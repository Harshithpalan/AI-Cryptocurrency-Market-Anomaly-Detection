import { NextResponse } from 'next/server';
import { detectAnomalies, detectAnomaliesIQR, detectAnomaliesMovingAverage } from '@/lib/anomalyDetection';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const coin = searchParams.get('coin') || 'bitcoin';
  const days = searchParams.get('days') || '30';
  const method = searchParams.get('method') || 'zscore';
  const threshold = parseFloat(searchParams.get('threshold') || '2.5');

  try {
    // Fetch crypto data
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=${days}&interval=daily`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch data from CoinGecko');
    }

    const data = await response.json();
    
    // Transform data
    const prices = data.prices.map(([timestamp, price]: [number, number]) => ({
      timestamp,
      date: new Date(timestamp).toISOString().split('T')[0],
      price,
    }));

    // Detect anomalies based on selected method
    let anomalies;
    switch (method) {
      case 'iqr':
        anomalies = detectAnomaliesIQR(prices, threshold);
        break;
      case 'movingavg':
        anomalies = detectAnomaliesMovingAverage(prices, 5, threshold);
        break;
      case 'zscore':
      default:
        anomalies = detectAnomalies(prices, threshold);
        break;
    }

    return NextResponse.json({
      prices,
      anomalies,
      stats: {
        totalDataPoints: prices.length,
        anomalyCount: anomalies.length,
        anomalyPercentage: ((anomalies.length / prices.length) * 100).toFixed(2),
      },
    });
  } catch (error) {
    console.error('Error detecting anomalies:', error);
    return NextResponse.json(
      { error: 'Failed to detect anomalies' },
      { status: 500 }
    );
  }
}
