'use client';

import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
} from 'recharts';

interface PriceData {
  timestamp: number;
  date: string;
  price: number;
}

interface Anomaly {
  date: string;
  price: number;
  type: 'high' | 'low';
  zScore: number;
  expectedPrice: number;
}

interface ApiResponse {
  prices: PriceData[];
  anomalies: Anomaly[];
  stats: {
    totalDataPoints: number;
    anomalyCount: number;
    anomalyPercentage: string;
  };
}

export default function Home() {
  const [coin, setCoin] = useState('bitcoin');
  const [days, setDays] = useState('30');
  const [method, setMethod] = useState('zscore');
  const [threshold, setThreshold] = useState('2.5');
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `/api/anomalies?coin=${coin}&days=${days}&method=${method}&threshold=${threshold}`
      );
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAnalyze = () => {
    fetchData();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Crypto Market Anomaly Detector
          </h1>
          <p className="text-slate-300">
            Detect unusual price movements in cryptocurrency markets using statistical methods
          </p>
        </header>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-slate-700">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-slate-300">
                Cryptocurrency
              </label>
              <select
                value={coin}
                onChange={(e) => setCoin(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="bitcoin">Bitcoin (BTC)</option>
                <option value="ethereum">Ethereum (ETH)</option>
                <option value="solana">Solana (SOL)</option>
                <option value="cardano">Cardano (ADA)</option>
                <option value="ripple">XRP</option>
                <option value="dogecoin">Dogecoin (DOGE)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-slate-300">
                Time Period (Days)
              </label>
              <select
                value={days}
                onChange={(e) => setDays(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="7">7 Days</option>
                <option value="30">30 Days</option>
                <option value="90">90 Days</option>
                <option value="180">180 Days</option>
                <option value="365">1 Year</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-slate-300">
                Detection Method
              </label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="zscore">Z-Score</option>
                <option value="iqr">IQR (Interquartile Range)</option>
                <option value="movingavg">Moving Average</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-slate-300">
                Threshold ({method === 'movingavg' ? 'Deviation %' : 'Standard Deviations'})
              </label>
              <input
                type="number"
                step="0.1"
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Analyzing...' : 'Analyze Anomalies'}
          </button>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {data && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
                <h3 className="text-lg font-semibold mb-2 text-slate-300">Total Data Points</h3>
                <p className="text-3xl font-bold text-blue-400">{data.stats.totalDataPoints}</p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
                <h3 className="text-lg font-semibold mb-2 text-slate-300">Anomalies Detected</h3>
                <p className="text-3xl font-bold text-purple-400">{data.stats.anomalyCount}</p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
                <h3 className="text-lg font-semibold mb-2 text-slate-300">Anomaly Rate</h3>
                <p className="text-3xl font-bold text-pink-400">{data.stats.anomalyPercentage}%</p>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-slate-700">
              <h2 className="text-2xl font-bold mb-4">Price Chart with Anomalies</h2>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={data.prices}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#94a3b8"
                    tick={{ fill: '#94a3b8' }}
                  />
                  <YAxis 
                    stroke="#94a3b8"
                    tick={{ fill: '#94a3b8' }}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                    labelStyle={{ color: '#94a3b8' }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#8b5cf6" 
                    strokeWidth={2}
                    name="Price"
                  />
                  <Scatter
                    data={data.anomalies}
                    fill={data.anomalies.map(a => a.type === 'high' ? '#ef4444' : '#22c55e')}
                    shape="circle"
                    r={6}
                    name="Anomalies"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
              <h2 className="text-2xl font-bold mb-4">Detected Anomalies</h2>
              {data.anomalies.length === 0 ? (
                <p className="text-slate-400">No anomalies detected with current settings.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-3 px-4 text-slate-300">Date</th>
                        <th className="text-left py-3 px-4 text-slate-300">Price</th>
                        <th className="text-left py-3 px-4 text-slate-300">Type</th>
                        <th className="text-left py-3 px-4 text-slate-300">Z-Score</th>
                        <th className="text-left py-3 px-4 text-slate-300">Expected Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.anomalies.map((anomaly, index) => (
                        <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                          <td className="py-3 px-4">{anomaly.date}</td>
                          <td className="py-3 px-4 font-mono">${anomaly.price.toFixed(2)}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                anomaly.type === 'high'
                                  ? 'bg-red-500/20 text-red-400'
                                  : 'bg-green-500/20 text-green-400'
                              }`}
                            >
                              {anomaly.type === 'high' ? 'High' : 'Low'}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-mono">{anomaly.zScore.toFixed(2)}</td>
                          <td className="py-3 px-4 font-mono">${anomaly.expectedPrice.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
