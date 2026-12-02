"use client";

import { ExternalLink, Music, Tv } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useData } from "@/lib/hooks/useData";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/lib/i18n/context";

interface Hobbies {
  playlist: {
    title: string;
    url: string;
    description: string;
  };
  watching: {
    title: string;
    url: string;
    description: string;
  };
}

export function HobbiesSection() {
  const { t } = useI18n();
  const { data: hobbies, isLoading } = useData<Hobbies>('/api/hobbies');

  if (isLoading) {
    return <HobbiesSkeleton />;
  }

  if (!hobbies) return null;

  return (
    <Card className="h-full p-4 flex flex-col justify-between lowercase" role="region" aria-labelledby="hobbies-heading">
      <header className="mb-3">
        <h2 id="hobbies-heading" className="text-xs font-semibold lowercase tracking-wider text-muted-foreground">
          {t.bento.hobbies.title.toLowerCase()}
        </h2>
      </header>
      <div className="flex flex-col gap-2.5 my-auto">
        <article>
          <a
            href={hobbies.playlist.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl p-3 bg-muted/25 hover:bg-muted/60 border border-border/40 transition-[background-color,border-color,transform] duration-150 ease-out group active:scale-[0.98] shadow-2xs focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <Music className="size-3.5 text-foreground/80" aria-hidden="true" />
                <h3 className="text-xs font-semibold tracking-tight text-foreground lowercase">{hobbies.playlist.title.toLowerCase()}</h3>
              </div>
              {/* Mini animated equalizer bars */}
              <span className="flex items-end gap-[2px] size-3" aria-hidden="true">
                <span className="w-[2px] bg-primary rounded-full animate-[pulse_1s_ease-in-out_infinite] motion-reduce:animate-none h-full" />
                <span className="w-[2px] bg-primary rounded-full animate-[pulse_1.4s_ease-in-out_infinite] motion-reduce:animate-none h-2/3" />
                <span className="w-[2px] bg-primary rounded-full animate-[pulse_0.8s_ease-in-out_infinite] motion-reduce:animate-none h-4/5" />
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground group-hover:text-foreground transition-colors">
              <span className="text-[11px] truncate lowercase">{hobbies.playlist.description.toLowerCase()}</span>
              <ExternalLink className="size-3 shrink-0 ml-1 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[opacity,transform] duration-150 ease-out" aria-hidden="true" />
            </div>
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </article>
        
        <article>
          <a
            href={hobbies.watching.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl p-3 bg-muted/25 hover:bg-muted/60 border border-border/40 transition-[background-color,border-color,transform] duration-150 ease-out group active:scale-[0.98] shadow-2xs focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <Tv className="size-3.5 text-foreground/80" aria-hidden="true" />
                <h3 className="text-xs font-semibold tracking-tight text-foreground lowercase">{hobbies.watching.title.toLowerCase()}</h3>
              </div>
              <span className="size-1.5 rounded-full bg-primary/70 animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground group-hover:text-foreground transition-colors">
              <span className="text-[11px] truncate lowercase">{hobbies.watching.description.toLowerCase()}</span>
              <ExternalLink className="size-3 shrink-0 ml-1 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[opacity,transform] duration-150 ease-out" aria-hidden="true" />
            </div>
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </article>
      </div>
    </Card>
  );
}

function HobbiesSkeleton() {
  return (
    <Card className="h-full p-4">
      <Skeleton className="h-4 w-24 mb-4" />
      <div className="space-y-4">
        {[1, 2].map((i) => (
          <div key={i}>
            <div className="flex items-center gap-2 mb-2">
              <Skeleton className="w-4 h-4" />
              <Skeleton className="h-4 w-32" />
            </div>
            <Skeleton className="h-4 w-48" />
          </div>
        ))}
      </div>
    </Card>
  );
}