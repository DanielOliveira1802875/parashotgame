import { useEffect } from "react";
import { ArrowDown, CircleCheckBig, Sparkles, Wind } from "lucide-react";
import { useLocation } from "react-router-dom";
import { GameCard } from "../components/game-card";
import { SectionHeading } from "../components/section-heading";
import { Badge } from "../components/ui/badge";
import { buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { games, homeHighlights } from "../lib/site-data";

export function HomePage() {
  const location = useLocation();
  const heroImageSrc = `${import.meta.env.BASE_URL}images/logo.png`;

  useEffect(() => {
    if ((location.state as { scrollTo?: string } | null)?.scrollTo === "jogos") {
      window.setTimeout(() => {
        document.getElementById("jogos")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }, [location.key, location.state]);

  const scrollToGames = () => {
    document.getElementById("jogos")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      <section className="section-shell">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="space-y-7">
            <div className="flex flex-wrap gap-3">
              <Badge variant="peach">Caixa surpresa</Badge>
              <Badge variant="sky">3,7 m e 12 pegas</Badge>
            </div>

            <div className="space-y-5">
              <h1 className="max-w-xl text-5xl font-extrabold leading-[0.94] text-foreground sm:text-6xl lg:text-7xl">
                Um paraquedas cheio de jogos, cor e cooperação
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                Aqui encontras ideias divertidas e simples para aproveitar um paraquedas infantil
                na escola.
              </p>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                Estas propostas são um ponto de partida. Depois de conhecerem os jogos, o grupo
                pode adaptar ideias, inventar pequenas histórias e descobrir novas maneiras de
                brincar com o paraquedas.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={scrollToGames}
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                Explorar jogos
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>

          </div>

          <div className="relative">
            <div className="absolute -left-6 top-8 hidden h-16 w-16 rounded-full bg-[#ffe6c5] blur-2xl sm:block" />
            <div className="absolute right-8 top-0 hidden h-16 w-16 rounded-full bg-[#d6ebff] blur-2xl sm:block" />
            <div className="animate-bob [transform:translateZ(0)] will-change-transform">
              <div className="story-card isolate overflow-hidden bg-white p-4 backdrop-blur-none [backface-visibility:hidden] [backdrop-filter:none] [contain:paint] [transform:translateZ(0)]">
                <img
                  src={heroImageSrc}
                  alt="Logo Paraquedas Mágico"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="block h-full w-full rounded-[1.5rem] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="story-card overflow-hidden px-6 py-8 sm:px-8 sm:py-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="space-y-4">
              <SectionHeading
                title="O paraquedas convida todos a brincar juntos"
                description="É um brinquedo simples, mas dá para criar brincadeiras animadas, cooperativas, tranquilas e cheias de imaginação."
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {homeHighlights.map((highlight, index) => (
                <Card key={highlight.title} className="border-white/80 bg-white/75">
                  <CardHeader className="gap-3 pb-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff1de] text-[#e68458]">
                      {index === 0 ? (
                        <Wind className="h-6 w-6" />
                      ) : index === 1 ? (
                        <CircleCheckBig className="h-6 w-6" />
                      ) : (
                        <Sparkles className="h-6 w-6" />
                      )}
                    </div>
                    <CardTitle className="text-xl">{highlight.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-6 text-muted-foreground">
                      {highlight.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell" id="jogos">
        <div className="mb-8 sm:mb-10">
          <SectionHeading
            title="Escolhe uma brincadeira e segue os passos"
            description="Em cada jogo encontras uma explicação simples, o material necessário, os passos e alguns cuidados para brincar com tranquilidade."
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {games.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </section>
    </div>
  );
}
