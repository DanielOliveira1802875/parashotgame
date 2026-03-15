import { Wind } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { buttonVariants } from "./ui/button";
import { cn } from "../lib/utils";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const scrollToGames = () => {
    document.getElementById("jogos")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 soft-dots opacity-70" />
      <div className="pointer-events-none absolute -left-16 top-20 h-52 w-52 rounded-full bg-[#ffe2bf] blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 h-64 w-64 rounded-full bg-[#ddecff] blur-3xl" />

      <header className="section-shell relative z-10 pt-5 sm:pt-7">
        <div className="story-card flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <Link to="/" className="flex items-center gap-3">
            <div>
              <p className="font-display text-2xl font-extrabold leading-none text-foreground">
                Paraquedas Mágico
              </p>
              <p className="mt-1 text-sm font-bold text-muted-foreground">
                Jogos simples e divertidos para brincar em grupo
              </p>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className={buttonVariants({
                variant: pathname === "/" ? "default" : "ghost",
                size: "sm",
              })}
            >
              Início
            </Link>
            {pathname === "/" ? (
              <button
                type="button"
                onClick={scrollToGames}
                className={buttonVariants({ variant: "secondary", size: "sm" })}
              >
                Ver jogos
              </button>
            ) : (
              <Link
                to="/"
                state={{ scrollTo: "jogos" }}
                className={buttonVariants({ variant: "secondary", size: "sm" })}
              >
                Ver jogos
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="relative z-10 pb-16 pt-8 sm:pb-24 sm:pt-12">{children}</main>

      <footer className="section-shell relative z-10 pb-10">
        <div className="story-card flex flex-col gap-4 px-6 py-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 font-bold">
            <Wind className="h-4 w-4 text-[#e68458]" />
            Jogos simples e divertidos para brincar em grupo
          </div>
          <p className={cn("font-bold", pathname !== "/" && "text-right")}>
            Para levar a magia do paraquedas à escola.
          </p>
        </div>
      </footer>
    </div>
  );
}
