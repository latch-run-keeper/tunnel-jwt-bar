export function renderExpiryBars(tokens: { name: string; ttlMin: number }[], dryRun: boolean): string {
  const lines = tokens.map((t) => {
    const width = Math.max(0, Math.min(20, Math.floor(t.ttlMin / 5)));
    const bar = "#".repeat(width).padEnd(20, ".");
    return `${t.name.padEnd(12)} [${bar}] ${t.ttlMin}m`;
  });
  return dryRun ? `[dry-run]\n${lines.join("\n")}` : lines.join("\n");
}