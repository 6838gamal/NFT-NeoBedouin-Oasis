import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-primary", className)}
    >
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "hsl(var(--accent))", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "hsl(43, 65%, 70%)", stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <path
        d="M50 10 L90 50 L50 90 L10 50 Z"
        fill="transparent"
        stroke="hsl(var(--accent))"
        strokeWidth="8"
      />
      <path
        d="M50 20 L80 50 L50 80 L20 50 Z"
        fill="url(#goldGradient)"
        
      />
      <circle cx="50" cy="50" r="8" className="fill-foreground" />
    </svg>
  );
}
