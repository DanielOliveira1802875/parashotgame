import { ArrowRight, Clock3, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import type { Game } from "../lib/site-data";
import { Illustration } from "./illustration";
import { buttonVariants } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function GameCard({ game }: { game: Game }) {
  return (
    <Card className="group isolate overflow-hidden bg-white backdrop-blur-none [backdrop-filter:none] [contain:paint] [transform:translateZ(0)] transition duration-300 hover:-translate-y-1 hover:shadow-floaty">
      <div className="relative aspect-[16/11] overflow-hidden bg-[#fff4e4]">
        <Illustration
          src={game.illustration}
          alt={game.illustrationAlt}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <CardHeader className="pb-3">
        <CardTitle>{game.title}</CardTitle>
        <CardDescription>{game.shortDescription}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex flex-wrap gap-3 text-sm font-bold text-muted-foreground">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fff7ec] px-3 py-2">
            <Clock3 className="h-4 w-4 text-[#e68458]" />
            {game.duration}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#eff8ff] px-3 py-2">
            <UsersRound className="h-4 w-4 text-[#4d7ec2]" />
            {game.groupSize}
          </span>
        </div>

        <Link
          to={`/jogos/${game.slug}`}
          className={buttonVariants({ variant: "default", className: "w-full" })}
        >
          Ver jogo
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}
