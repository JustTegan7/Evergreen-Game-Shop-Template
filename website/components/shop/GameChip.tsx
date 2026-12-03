import { gameInfo } from "../../lib/shop-config";

/** Small colored label for a game (color from shopConfig.games). */
export function GameChip({ game, className = "" }: { game: string; className?: string }) {
  const g = gameInfo(game);
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] px-2.5 py-0.5 text-xs font-medium ${className}`}>
      <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ background: g.color }} />
      {g.name}
    </span>
  );
}
