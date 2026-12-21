export const pairs = {
  "EUR/USD": ["EURUSD", "ZEURZUSD"],
  "GBP/USD": ["GBPUSD", "ZGBPZUSD"],
  "USD/JPY": ["USDJPY", "ZUSDZJPY"],
  "AUD/USD": ["AUDUSD", "AUDUSD"],
  "USD/CHF": ["USDCHF", "USDCHF"],
  "EUR/GBP": ["EURGBP", "EURGBP"],
  "BTC/USD": ["XBTUSD", "XXBTZUSD"],
  "ETH/USD": ["ETHUSD", "XETHZUSD"],
  "USDC/USD": ["USDCUSD", "USDCUSD"],
  "USDT/USD": ["USDTUSD", "USDTZUSD"],
} as const
export type Pair = keyof typeof pairs

