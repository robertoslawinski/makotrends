const DAY = 24 * 60 * 60 * 1000;

export function validateWeeklyBatch(roundOpensAt, markets) {
  if (roundOpensAt === null) return null;

  const opens = new Date(roundOpensAt);
  const timestamp = opens.getTime();
  if (!Number.isFinite(timestamp) || opens.getUTCDay() !== 0 || timestamp % DAY !== DAY / 2) {
    throw new Error("Weekly round must open Sunday at 12:00 UTC");
  }
  if (markets.length < 6 || markets.length > 8) {
    throw new Error("Weekly batch must contain six to eight markets");
  }

  const titles = new Set();
  const votingEnds = timestamp + 5.5 * DAY;
  for (const market of markets) {
    const title = market.title?.trim().toLowerCase();
    const deadline = new Date(market.deadline).getTime();
    const resolution = new Date(market.resolutionDate).getTime();
    if (!title || titles.has(title) || !market.description?.trim() || !market.category?.trim() ||
        !market.resolutionSource?.trim() || !market.resolutionCriteria?.trim() || market.pointsValue !== 10 ||
        !Number.isFinite(deadline) || deadline <= timestamp || deadline >= votingEnds ||
        !Number.isFinite(resolution) || resolution <= deadline || resolution > deadline + 3 * DAY) {
      throw new Error(`Invalid or duplicate weekly market: ${market.title}`);
    }
    titles.add(title);
  }
  return opens;
}
