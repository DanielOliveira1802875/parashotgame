import { cn } from "../lib/utils";

type IllustrationProps = {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
};

export function Illustration({
  src,
  alt,
  className,
  loading = "lazy",
  fetchPriority = "auto",
}: IllustrationProps) {
  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      className={cn("block", className)}
    />
  );
}
