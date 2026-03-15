import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

const preferredExtensions = ["png", "jpg", "jpeg", "webp"];

function getReplacementSources(src: string) {
  const lastDot = src.lastIndexOf(".");

  if (lastDot === -1) {
    return preferredExtensions.map((extension) => `${src}.${extension}`);
  }

  const basePath = src.slice(0, lastDot);
  const originalExtension = src.slice(lastDot + 1).toLowerCase();

  return preferredExtensions
    .filter((extension) => extension !== originalExtension)
    .map((extension) => `${basePath}.${extension}`);
}

function preloadImage(src: string) {
  return new Promise<boolean>((resolve) => {
    const image = new Image();

    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = src;
  });
}

type IllustrationProps = {
  src: string;
  alt: string;
  className?: string;
};

export function Illustration({ src, alt, className }: IllustrationProps) {
  const [resolvedSrc, setResolvedSrc] = useState(src);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    setResolvedSrc(src);
    setIsLoaded(false);

    const replacementSources = getReplacementSources(src);

    async function findBetterMatch() {
      for (const candidate of replacementSources) {
        const exists = await preloadImage(candidate);

        if (isCancelled) {
          return;
        }

        if (exists) {
          setResolvedSrc(candidate);
          return;
        }
      }
    }

    void findBetterMatch();

    return () => {
      isCancelled = true;
    };
  }, [src]);

  useEffect(() => {
    setIsLoaded(false);
  }, [resolvedSrc]);

  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-[#fff4e4] transition-opacity duration-300",
          isLoaded ? "opacity-0" : "opacity-100",
        )}
      />
      <img
        key={resolvedSrc}
        src={resolvedSrc}
        alt={alt}
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        className={cn(
          "relative z-10 block [backface-visibility:hidden] [transform:translateZ(0)] transition-opacity duration-300 will-change-transform",
          isLoaded ? "opacity-100" : "opacity-0",
          className,
        )}
      />
    </div>
  );
}
