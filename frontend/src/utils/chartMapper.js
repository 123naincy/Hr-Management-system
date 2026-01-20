export const mapToChartData = (raw = [], xKey, yKey) =>
  raw.map((item) => ({
    [xKey]: item[xKey],
    [yKey]: item[yKey],
  }));
