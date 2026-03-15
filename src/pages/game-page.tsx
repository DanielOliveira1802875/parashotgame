import {
  ArrowLeft,
  Heart,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  TimerReset,
  UsersRound,
} from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Illustration } from "../components/illustration";
import { SectionHeading } from "../components/section-heading";
import { Badge } from "../components/ui/badge";
import { buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { games, getGameBySlug } from "../lib/site-data";

export function GamePage() {
  const { slug } = useParams();
  const game = getGameBySlug(slug);

  if (!game) {
    return <Navigate replace to="/" />;
  }

  const moreGames = games.filter((entry) => entry.slug !== game.slug).slice(0, 3);

  return (
    <div className="section-shell space-y-10 sm:space-y-14">
      <Link to="/" className={buttonVariants({ variant: "ghost", size: "sm" })}>
        <ArrowLeft className="h-4 w-4" />
        Voltar ao início
      </Link>

      <section className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-3">
            <Badge variant="sun">{game.duration}</Badge>
            <Badge variant="sky">{game.groupSize}</Badge>
          </div>

          <div className="space-y-4">
            <h1 className="max-w-2xl text-5xl font-extrabold leading-[0.95] sm:text-6xl">
              {game.title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              {game.summary}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.8rem] bg-white/80 px-5 py-4 shadow-soft">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#e68458]">
                Frase para dizer
              </p>
              <p className="mt-2 text-lg font-extrabold leading-7 text-foreground">
                {game.childPhrase}
              </p>
            </div>
            <div className="rounded-[1.8rem] bg-white/80 px-5 py-4 shadow-soft">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#68aa8a]">
                O que trabalha
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {game.skills.map((skill, index) => (
                  <Badge key={skill} variant={index % 2 === 0 ? "mint" : "sky"}>
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Card className="isolate overflow-hidden bg-white p-4 backdrop-blur-none [backdrop-filter:none] [contain:paint] [transform:translateZ(0)]">
          <Illustration
            src={game.illustration}
            alt={game.illustrationAlt}
            className="h-full w-full rounded-[1.7rem] object-cover"
          />
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <SectionHeading
                eyebrow="Materiais"
                title="Do que precisamos?"
              />
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {game.materials.map((material) => (
                <div
                  key={material}
                  className="rounded-[1.3rem] bg-[#fff8ef] px-4 py-4 text-sm font-bold text-[#7a5a45]"
                >
                  {material}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <SectionHeading
                eyebrow="Como jogar"
                title="Passos simples"
              />
            </CardHeader>
            <CardContent className="space-y-4">
              {game.steps.map((step, index) => (
                <div
                  key={step}
                  className="flex gap-4 rounded-[1.5rem] bg-white/80 px-4 py-4 shadow-soft"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff0db] font-display text-lg font-extrabold text-[#e68458]">
                    {index + 1}
                  </div>
                  <p className="pt-1 text-sm leading-6 text-muted-foreground">{step}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-[#fff8ef]">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Lightbulb className="h-6 w-6 text-[#e68458]" />
                Dica para o adulto
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base leading-7 text-muted-foreground">{game.adultTip}</p>
            </CardContent>
          </Card>

          <Card className="bg-[#eef7ff]">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-2xl">
                <ShieldCheck className="h-6 w-6 text-[#4d7ec2]" />
                Cuidados a ter
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {game.safety.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.3rem] bg-white/85 px-4 py-4 text-sm leading-6 text-muted-foreground"
                >
                  {item}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-[#f4fff8]">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Heart className="h-6 w-6 text-[#68aa8a]" />
                Resumo rápido
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.3rem] bg-white/90 px-4 py-4">
                <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#68aa8a]">
                  <TimerReset className="h-4 w-4" />
                  Duração
                </p>
                <p className="mt-2 text-base font-extrabold text-foreground">{game.duration}</p>
              </div>
              <div className="rounded-[1.3rem] bg-white/90 px-4 py-4">
                <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#4d7ec2]">
                  <UsersRound className="h-4 w-4" />
                  Grupo
                </p>
                <p className="mt-2 text-base font-extrabold text-foreground">{game.groupSize}</p>
              </div>
              <div className="rounded-[1.3rem] bg-white/90 px-4 py-4 sm:col-span-2">
                <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#e68458]">
                  <Sparkles className="h-4 w-4" />
                  Ideal para
                </p>
                <p className="mt-2 text-base leading-7 text-muted-foreground">
                  {game.shortDescription}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Mais ideias"
          title="Outros jogos do paraquedas"
          description="Se este já ficou escolhido, aqui tens mais algumas opções com a mesma linguagem e estrutura."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {moreGames.map((entry) => (
            <Link
              key={entry.slug}
              to={`/jogos/${entry.slug}`}
              className="story-card isolate block overflow-hidden bg-white p-4 backdrop-blur-none [backdrop-filter:none] [contain:paint] [transform:translateZ(0)] transition duration-300 hover:-translate-y-1 hover:shadow-floaty"
            >
              <Illustration
                src={entry.illustration}
                alt={entry.illustrationAlt}
                className="aspect-[4/3] w-full rounded-[1.3rem] object-cover"
              />
              <div className="space-y-2 px-2 pb-2 pt-4">
                <p className="font-display text-2xl font-extrabold">{entry.title}</p>
                <p className="text-sm leading-6 text-muted-foreground">
                  {entry.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
