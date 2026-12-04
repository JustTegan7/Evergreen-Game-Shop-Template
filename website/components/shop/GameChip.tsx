import { Badge } from "@mantine/core";
import { gameInfo } from "../../lib/shop-config";

/** Small colored label for a game (color from shopConfig.games). */
export function GameChip({ game, className = "" }: { game: string; className?: string }) {
  const g = gameInfo(game);
  return (
    <Badge
      variant="default"
      radius="xl"
      size="md"
      tt="none"
      fw={500}
      className={`max-w-full ${className}`}
      leftSection={<span aria-hidden="true" className="block h-2 w-2 rounded-full" style={{ background: g.color }} />}
    >
      {g.name}
    </Badge>
  );
}
