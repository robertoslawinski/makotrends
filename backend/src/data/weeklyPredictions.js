const atUtc = (isoDateTime) => new Date(`${isoDateTime}:00.000Z`);

export const weeklyRoundOpensAt = atUtc("2026-12-13T12:00");

// Primary schedules and Coinbase market data verified on 2026-12-13.
// Resolution is editorial; unavailable evidence must not be treated as NO.
export const weeklyPredictions = [
  {
    title: "Will the Bank of England hold Bank Rate unchanged on Dec 17, 2026?",
    description: "Will the December MPC decision leave the UK policy rate unchanged?",
    category: "Economy",
    deadline: atUtc("2026-12-17T11:45"),
    resolutionDate: atUtc("2026-12-17T16:00"),
    resolutionSource: "https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/december-2026 ; schedule: https://www.bankofengland.co.uk/events/upcoming-events",
    resolutionCriteria: "Use the Bank Rate decision in the official MPC summary published on Dec 17, 2026, scheduled for 12:00 UTC. YES if the announced Bank Rate equals the rate in effect immediately before that decision; NO if it is higher or lower. Compare numerical rates, irrespective of the vote split. If the decision is delayed or unavailable, leave unresolved until the official decision is available.",
    automaticResolution: null,
    pointsValue: 10,
    status: "open"
  },
  {
    title: "Will the ECB hold its deposit facility rate unchanged on Dec 17, 2026?",
    description: "Will the December ECB decision leave its deposit facility rate unchanged?",
    category: "Economy",
    deadline: atUtc("2026-12-17T13:00"),
    resolutionDate: atUtc("2026-12-17T16:00"),
    resolutionSource: "https://www.ecb.europa.eu/press/govcdec/mopo/html/index.en.html ; schedule: https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html",
    resolutionCriteria: "Use the official Dec 17, 2026 monetary policy decision, scheduled for 14:15 CET (13:15 UTC). YES if the announced deposit facility rate equals the rate in effect immediately before the decision; NO if it is higher or lower. Use the rate announced for implementation, even if its effective date is later. Other ECB policy rates do not count. If the decision is delayed or unavailable, leave unresolved until official evidence is available.",
    automaticResolution: null,
    pointsValue: 10,
    status: "open"
  },
  {
    title: "Will Hull City v Tottenham Hotspur have at least three goals on Dec 14, 2026?",
    description: "Will the combined full-time goal total reach three in Monday's Premier League fixture?",
    category: "Sports",
    deadline: atUtc("2026-12-14T19:45"),
    resolutionDate: atUtc("2026-12-15T12:00"),
    resolutionSource: "https://www.premierleague.com/en/matches/premier-league/2026-27/matchweek-15 ; fixture schedule: https://www.premierleague.com/en/news/4675097/all-380-fixtures-for-2026-27",
    resolutionCriteria: "For Hull City v Tottenham Hotspur scheduled on Dec 14, 2026 at 20:00 UTC, use the Premier League official full-time result after regulation plus stoppage time. YES if the two teams score at least three goals combined; NO if their combined total is zero, one or two. If postponed, cancelled, abandoned without a final official result, or moved before the voting deadline, leave unresolved for editorial review; do not score missing evidence as NO.",
    automaticResolution: null,
    pointsValue: 10,
    status: "open"
  },
  {
    title: "Will Tottenham Hotspur beat Hull City on Dec 14, 2026?",
    description: "Will Tottenham win their Monday away Premier League fixture at Hull City?",
    category: "Sports",
    deadline: atUtc("2026-12-14T19:45"),
    resolutionDate: atUtc("2026-12-15T12:00"),
    resolutionSource: "https://www.premierleague.com/en/matches/premier-league/2026-27/matchweek-15 ; fixture schedule: https://www.premierleague.com/en/news/4675097/all-380-fixtures-for-2026-27",
    resolutionCriteria: "For Hull City v Tottenham Hotspur scheduled on Dec 14, 2026 at 20:00 UTC, use the Premier League official full-time result after regulation plus stoppage time. YES if Tottenham score more goals; NO if the match is drawn or Hull City win. If postponed, cancelled, abandoned without a final official result, or moved before the voting deadline, leave unresolved for editorial review; do not score missing evidence as NO.",
    automaticResolution: null,
    pointsValue: 10,
    status: "open"
  },
  {
    title: "Will Bitcoin close at or above $47,500 in the Dec 18, 2026 18:00 UTC minute?",
    description: "Will the Coinbase BTC-USD one-minute close reach $47,500 at the weekly observation?",
    category: "Crypto",
    deadline: atUtc("2026-12-18T17:55"),
    resolutionDate: atUtc("2026-12-18T20:00"),
    resolutionSource: "https://api.exchange.coinbase.com/products/BTC-USD/candles?start=2026-12-18T18%3A00%3A00Z&end=2026-12-18T18%3A01%3A00Z&granularity=60 ; schema: https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/products/get-product-candles",
    resolutionCriteria: "Use only the Coinbase Exchange BTC-USD candle with granularity 60 and start timestamp Dec 18, 2026 18:00:00 UTC, covering [18:00:00, 18:01:00) UTC. The close is array index 4, the last trade in that minute. YES if close >= 47500.00 USD; NO if close < 47500.00 USD. Intraday highs, other minutes and other exchanges do not count. If the exact candle is unavailable, leave unresolved and retry the same source; do not substitute another price.",
    automaticResolution: null,
    pointsValue: 10,
    status: "open"
  },
  {
    title: "Will Ether close at or above $1,450 in the Dec 18, 2026 18:00 UTC minute?",
    description: "Will the Coinbase ETH-USD one-minute close reach $1,450 at the weekly observation?",
    category: "Crypto",
    deadline: atUtc("2026-12-18T17:55"),
    resolutionDate: atUtc("2026-12-18T20:00"),
    resolutionSource: "https://api.exchange.coinbase.com/products/ETH-USD/candles?start=2026-12-18T18%3A00%3A00Z&end=2026-12-18T18%3A01%3A00Z&granularity=60 ; schema: https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/products/get-product-candles",
    resolutionCriteria: "Use only the Coinbase Exchange ETH-USD candle with granularity 60 and start timestamp Dec 18, 2026 18:00:00 UTC, covering [18:00:00, 18:01:00) UTC. The close is array index 4, the last trade in that minute. YES if close >= 1450.00 USD; NO if close < 1450.00 USD. Intraday highs, other minutes and other exchanges do not count. If the exact candle is unavailable, leave unresolved and retry the same source; do not substitute another price.",
    automaticResolution: null,
    pointsValue: 10,
    status: "open"
  }
];
