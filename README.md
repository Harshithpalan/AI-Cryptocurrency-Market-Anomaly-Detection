# Crypto Market Anomaly Detector

An AI-powered web application for detecting unusual price movements in cryptocurrency markets using statistical methods.

## Features

- **Real-time Data**: Fetches cryptocurrency price data from CoinGecko API
- **Multiple Detection Methods**:
  - Z-Score analysis
  - IQR (Interquartile Range) method
  - Moving Average deviation
- **Interactive Visualization**: Charts displaying price trends and detected anomalies
- **Customizable Parameters**: Adjust detection thresholds and time periods
- **Multi-Currency Support**: Bitcoin, Ethereum, Solana, Cardano, XRP, and Dogecoin

## Tech Stack

- **Frontend**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts library
- **API**: CoinGecko cryptocurrency API
- **Detection**: Statistical anomaly detection algorithms

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd crypto-anomaly-detector
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Select Cryptocurrency**: Choose from Bitcoin, Ethereum, Solana, and other popular cryptocurrencies
2. **Set Time Period**: Select the number of days to analyze (7, 30, 90, 180, or 365 days)
3. **Choose Detection Method**:
   - **Z-Score**: Detects anomalies based on standard deviations from the mean
   - **IQR**: Uses interquartile range to identify outliers
   - **Moving Average**: Compares current price to moving average with deviation threshold
4. **Adjust Threshold**: Fine-tune sensitivity (higher = fewer anomalies, lower = more sensitive)
5. **Analyze**: Click the button to detect anomalies

## API Endpoints

### `/api/crypto-data`
Fetches cryptocurrency price data from CoinGecko.

**Query Parameters:**
- `coin`: Cryptocurrency ID (default: bitcoin)
- `days`: Number of days of data (default: 30)

### `/api/anomalies`
Detects anomalies in cryptocurrency price data.

**Query Parameters:**
- `coin`: Cryptocurrency ID (default: bitcoin)
- `days`: Number of days of data (default: 30)
- `method`: Detection method - 'zscore', 'iqr', or 'movingavg' (default: zscore)
- `threshold`: Detection threshold (default: 2.5)

## Anomaly Detection Methods

### Z-Score
Calculates how many standard deviations a data point is from the mean. Points with Z-scores exceeding the threshold are flagged as anomalies.

### IQR (Interquartile Range)
Uses the 25th and 75th percentiles to calculate a range. Data points outside Q1 - multiplier*IQR or Q3 + multiplier*IQR are considered anomalies.

### Moving Average
Compares each price point to a moving average of previous prices. Points with deviation exceeding the threshold percentage are flagged.

## Project Structure

```
crypto-anomaly-detector/
├── app/
│   ├── api/
│   │   ├── crypto-data/
│   │   │   └── route.ts          # CoinGecko API integration
│   │   └── anomalies/
│   │       └── route.ts          # Anomaly detection API
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main UI component
│   └── globals.css               # Global styles
├── lib/
│   └── anomalyDetection.ts       # Detection algorithms
├── public/                       # Static assets
└── package.json                  # Dependencies
```

## Development

### Build for Production

```bash
npm run build
npm start
```

### Lint Code

```bash
npm run lint
```

## Limitations

- CoinGecko API has rate limits (10-50 calls/minute depending on endpoint)
- Historical data is limited to 365 days for free tier
- Detection methods are statistical and may not capture all types of anomalies
- Real-time analysis requires periodic data refresh

## Future Enhancements

- WebSocket integration for real-time price updates
- Machine learning-based anomaly detection (Isolation Forest, One-Class SVM)
- Multi-coin comparison views
- Historical anomaly tracking
- Alert notifications for detected anomalies
- Custom date range selection
- Export functionality for anomaly reports

## License

This project is open source and available for educational purposes.
