const atUtc = (isoDateTime) => new Date(`${isoDateTime}:00.000Z`);

export const weeklyRoundOpensAt = atUtc("2026-12-20T12:00");

// Primary schedules and Coinbase market data verified on 2026-12-19.
// Resolution is editorial; unavailable evidence must not be treated as NO.
export const weeklyPredictions = [
  {
    title: "Will US Q3 2026 real GDP growth be at least 4.3% in the Dec 23 third estimate?",
    description: "Will the BEA third estimate show annualized quarterly real GDP growth of at least 4.3%?",
    category: "Economy",
    deadline: atUtc("2026-12-23T13:15"),
    resolutionDate: atUtc("2026-12-23T18:00"),
    resolutionSource: "https://www.bea.gov/data/gdp/gross-domestic-product ; schedule: https://www.bea.gov/news/schedule/full",
    resolutionCriteria: "Use the BEA GDP third-estimate release for Q3 2026 scheduled on Dec 23, 2026 at 08:30 EST (13:30 UTC). Read the published seasonally adjusted annualized percent change in real GDP from Q2 to Q3, using the headline precision in that release. YES if it is at least 4.3%; NO if it is below 4.3%. Nominal GDP and year-over-year growth do not count. Use this release vintage, not later revisions. If delayed or unavailable, leave unresolved until the designated official release is available.",
    automaticResolution: null,
    pointsValue: 10,
    status: "open"
  },
  {
    title: "Will US personal income rise at least 0.5% in November 2026, as released Dec 23?",
    description: "Will the BEA report a monthly personal income increase of at least 0.5% for November?",
    category: "Economy",
    deadline: atUtc("2026-12-23T13:15"),
    resolutionDate: atUtc("2026-12-23T18:00"),
    resolutionSource: "https://www.bea.gov/data/income-saving/personal-income ; schedule: https://www.bea.gov/news/schedule/full",
    resolutionCriteria: "Use the BEA Personal Income and Outlays release for November 2026 scheduled on Dec 23, 2026 at 08:30 EST (13:30 UTC). Read the headline seasonally adjusted monthly percent change in nominal personal income from October to November, at the published precision. YES if it is at least 0.5%; NO if it is below 0.5%, including zero or a decrease. Disposable income, real income, spending and PCE prices do not count. Use the first release for November, not later revisions. If delayed or unavailable, leave unresolved until the designated official release is available.",
    automaticResolution: null,
    pointsValue: 10,
    status: "open"
  },
  {
    title: "Will Chelsea v Aston Villa have at least three goals on Dec 21, 2026?",
    description: "Will the combined full-time goal total reach three in Monday's Premier League fixture?",
    category: "Sports",
    deadline: atUtc("2026-12-21T19:45"),
    resolutionDate: atUtc("2026-12-22T12:00"),
    resolutionSource: "https://www.premierleague.com/en/matches/premier-league/2026-27/matchweek-16 ; confirmed fixture: https://www.chelseafc.com/en/news/article/chelsea-vs-aston-villa-preview-tv-channel-kick-off-time-and-how-to-watch",
    resolutionCriteria: "For Chelsea v Aston Villa scheduled on Dec 21, 2026 at 20:00 UTC, use the Premier League official full-time result after regulation plus stoppage time. YES if the two teams score at least three goals combined; NO if their combined total is zero, one or two. If postponed, cancelled, abandoned without a final official result, or moved before the voting deadline, leave unresolved for editorial review; do not score missing evidence as NO.",
    automaticResolution: null,
    pointsValue: 10,
    status: "open"
  },
  {
    title: "Will Chelsea beat Aston Villa on Dec 21, 2026?",
    description: "Will Chelsea win their Monday home Premier League fixture against Aston Villa?",
    category: "Sports",
    deadline: atUtc("2026-12-21T19:45"),
    resolutionDate: atUtc("2026-12-22T12:00"),
    resolutionSource: "https://www.premierleague.com/en/matches/premier-league/2026-27/matchweek-16 ; confirmed fixture: https://www.chelseafc.com/en/news/article/chelsea-vs-aston-villa-preview-tv-channel-kick-off-time-and-how-to-watch",
    resolutionCriteria: "For Chelsea v Aston Villa scheduled on Dec 21, 2026 at 20:00 UTC, use the Premier League official full-time result after regulation plus stoppage time. YES if Chelsea score more goals; NO if the match is drawn or Aston Villa win. If postponed, cancelled, abandoned without a final official result, or moved before the voting deadline, leave unresolved for editorial review; do not score missing evidence as NO.",
    automaticResolution: null,
    pointsValue: 10,
    status: "open"
  },
  {
    title: "Will Bitcoin close at or above $47,000 in the Dec 24, 2026 18:00 UTC minute?",
    description: "Will the Coinbase BTC-USD one-minute close reach $47,000 at the weekly observation?",
    category: "Crypto",
    deadline: atUtc("2026-12-24T17:55"),
    resolutionDate: atUtc("2026-12-24T20:00"),
    resolutionSource: "https://api.exchange.coinbase.com/products/BTC-USD/candles?start=2026-12-24T18%3A00%3A00Z&end=2026-12-24T18%3A01%3A00Z&granularity=60 ; schema: https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/products/get-product-candles",
    resolutionCriteria: "Use only the Coinbase Exchange BTC-USD candle with granularity 60 and start timestamp Dec 24, 2026 18:00:00 UTC, covering [18:00:00, 18:01:00) UTC. The close is array index 4, the last trade in that minute. YES if close >= 47000.00 USD; NO if close < 47000.00 USD. Intraday highs, other minutes and other exchanges do not count. If the exact candle is unavailable, leave unresolved and retry the same source; do not substitute another price.",
    automaticResolution: null,
    pointsValue: 10,
    status: "open"
  },
  {
    title: "Will Ether close at or above $1,550 in the Dec 24, 2026 18:00 UTC minute?",
    description: "Will the Coinbase ETH-USD one-minute close reach $1,550 at the weekly observation?",
    category: "Crypto",
    deadline: atUtc("2026-12-24T17:55"),
    resolutionDate: atUtc("2026-12-24T20:00"),
    resolutionSource: "https://api.exchange.coinbase.com/products/ETH-USD/candles?start=2026-12-24T18%3A00%3A00Z&end=2026-12-24T18%3A01%3A00Z&granularity=60 ; schema: https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/products/get-product-candles",
    resolutionCriteria: "Use only the Coinbase Exchange ETH-USD candle with granularity 60 and start timestamp Dec 24, 2026 18:00:00 UTC, covering [18:00:00, 18:01:00) UTC. The close is array index 4, the last trade in that minute. YES if close >= 1550.00 USD; NO if close < 1550.00 USD. Intraday highs, other minutes and other exchanges do not count. If the exact candle is unavailable, leave unresolved and retry the same source; do not substitute another price.",
    automaticResolution: null,
    pointsValue: 10,
    status: "open"
  }
];
