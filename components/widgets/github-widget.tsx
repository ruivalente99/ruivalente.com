"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GitCommit, GitFork, ArrowRight, BookOpen, ExternalLink, Users } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { useIsDarkSide } from "@/lib/hooks/use-is-dark-side";
import { useI18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

interface GitHubWidgetProps {
  username?: string;
}

const ACTIVITY_WEEKS = [
  [1, 2, 0, 3, 2, 4, 1],
  [2, 3, 1, 4, 2, 3, 2],
  [0, 2, 3, 2, 1, 4, 3],
  [3, 4, 2, 3, 4, 2, 1],
  [1, 2, 4, 3, 2, 4, 3],
  [2, 3, 1, 4, 3, 2, 2],
  [3, 1, 2, 4, 2, 3, 4],
  [2, 4, 3, 2, 1, 3, 2],
  [1, 3, 4, 2, 3, 4, 1],
  [3, 2, 1, 4, 2, 3, 3],
  [2, 3, 2, 4, 3, 1, 2],
  [3, 4, 1, 3, 4, 2, 3],
  [2, 1, 3, 4, 2, 3, 2],
  [1, 3, 2, 3, 4, 2, 4],
  [3, 4, 2, 1, 3, 4, 2],
  [2, 3, 4, 3, 2, 1, 3],
  [4, 2, 3, 4, 1, 3, 2],
  [1, 4, 2, 3, 4, 2, 3],
  [3, 2, 4, 2, 3, 4, 1],
  [2, 4, 3, 4, 3, 2, 4],
];

export function GitHubWidget({ username = "ruivalente99" }: GitHubWidgetProps) {
  const isDarkSide = useIsDarkSide();
  const { t } = useI18n();

  const getHeatColor = (level: number) => {
    if (isDarkSide) {
      switch (level) {
        case 4:
          return "bg-red-500";
        case 3:
          return "bg-red-600/80";
        case 2:
          return "bg-red-800/60";
        case 1:
          return "bg-red-950/70";
        default:
          return "bg-muted/20";
      }
    }
    switch (level) {
      case 4:
        return "bg-primary";
      case 3:
        return "bg-primary/75";
      case 2:
        return "bg-primary/50";
      case 1:
        return "bg-primary/25";
      default:
        return "bg-muted/30";
    }
  };

  const stats = [
    {
      icon: GitCommit,
      label: t.bento.github.contribs,
      value: "3,000+",
    },
    {
      icon: GitFork,
      label: t.bento.github.repos,
      value: "36+",
    },
    {
      icon: Users,
      label: t.bento.github.followers,
      value: "10+",
    },
  ];

  return (
    <Card
      className="@container h-full p-4 flex flex-col justify-between gap-3.5 md:gap-2.5 overflow-hidden lowercase"
      role="region"
      aria-labelledby="github-widget-heading"
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-2 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <SiGithub className="size-3.5 text-foreground/80 shrink-0" aria-hidden="true" />
          <h2
            id="github-widget-heading"
            className="text-xs font-semibold lowercase tracking-wider text-muted-foreground truncate"
          >
            {t.bento.github.title}
          </h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="text-xs h-7 px-2 text-muted-foreground hover:text-foreground active:scale-[0.96] lowercase shrink-0"
        >
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{t.bento.github.viewProfile}</span>
            <span className="sr-only">{t.bento.github.onGithubNewTab}</span>
            <ArrowRight className="size-3 ml-1" aria-hidden="true" />
          </a>
        </Button>
      </header>

      {/* Metrics Row - adapts smoothly from narrow tablet containers to mobile/desktop */}
      <div className="grid grid-cols-1 @[200px]:grid-cols-3 gap-1.5 @[200px]:gap-2">
        {stats.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="px-2.5 py-1.5 @[200px]:p-2 rounded-xl bg-muted/25 border border-border/40 shadow-2xs min-w-0 flex items-center justify-between @[200px]:flex-col @[200px]:justify-center @[200px]:text-center"
          >
            <div className="flex items-center gap-1 text-muted-foreground @[200px]:mb-0.5 min-w-0">
              <Icon className="size-3 shrink-0" aria-hidden="true" />
              <span className="text-[10px] font-mono lowercase truncate">{label}</span>
            </div>
            <span className="text-xs font-bold font-mono text-foreground shrink-0">{value}</span>
          </div>
        ))}
      </div>

      {/* Featured Pinned Repository */}
      <div>
        <a
          href="https://github.com/ruivalente99/bibliotheca"
          target="_blank"
          rel="noopener noreferrer"
          className="block p-2.5 rounded-xl bg-muted/25 hover:bg-muted/60 border border-border/40 transition-[background-color,border-color,transform] duration-150 ease-out group shadow-2xs active:scale-[0.98] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <BookOpen className="size-3 text-primary shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold font-mono text-foreground truncate group-hover:text-primary transition-colors">
                bibliotheca
              </span>
            </div>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-muted/70 text-foreground/80 border border-border/40 shrink-0 lowercase">
              {t.bento.github.publicBadge}
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground line-clamp-1 mb-1.5">
            {t.bento.github.pinnedDescription}
          </p>
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-muted-foreground">
            <div className="flex items-center gap-2 min-w-0">
              <span className="flex items-center gap-1 shrink-0">
                <span className="size-2 rounded-full bg-blue-500" aria-hidden="true" />
                <span>typescript</span>
              </span>
              <span className="text-muted-foreground/50 shrink-0" aria-hidden="true">
                •
              </span>
              <span className="truncate">react 19</span>
            </div>
            <ExternalLink
              className="size-2.5 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-[opacity,transform] duration-150 ease-out"
              aria-hidden="true"
            />
          </div>
          <span className="sr-only"> {t.common.opensNewTab}</span>
        </a>
      </div>

      {/* Commit Activity Heat Strip */}
      <div className="pt-2 border-t border-border/40">
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-muted-foreground mb-1.5">
          <span className="truncate">{t.bento.github.recentCadence}</span>
          <span className="text-foreground/85 font-medium shrink-0">typescript 74%</span>
        </div>
        <div
          className="grid gap-[2px] lg:gap-[3px] w-full"
          style={{ gridTemplateColumns: `repeat(${ACTIVITY_WEEKS.length}, minmax(0, 1fr))` }}
          aria-hidden="true"
        >
          {ACTIVITY_WEEKS.map((week, wIdx) => (
            <div key={wIdx} className="grid grid-rows-7 gap-[2px] lg:gap-[3px]">
              {week.map((level, dIdx) => (
                <div
                  key={dIdx}
                  className={cn(
                    "aspect-square w-full rounded-[2px] transition-colors",
                    getHeatColor(level)
                  )}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
