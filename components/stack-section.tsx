"use client";

import { useSyncExternalStore } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useData } from "@/lib/hooks/useData";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, type LucideIcon, Sparkles, LayoutGrid, Type } from "lucide-react";
import { useIsDarkSide } from "@/lib/hooks/use-is-dark-side";
import { useI18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";
import { SiStackblitz as DefaultIcon } from "react-icons/si";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useIconMap } from "@/lib/hooks/useIconMap";

interface TechItem {
  name: string;
  icon: string;
  description: string;
  reason: string;
}

interface TechCategory {
  category: string;
  hideInWidget?: boolean;
  items: TechItem[];
}

type StackViewMode = "icons" | "text";

const VIEW_MODE_KEY = "ruivalente_stack_view_mode";
const VIEW_MODE_EVENT = "ruivalente:stack-view-mode";

function subscribeViewMode(callback: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === VIEW_MODE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(VIEW_MODE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(VIEW_MODE_EVENT, callback);
  };
}

function getViewModeSnapshot(): StackViewMode {
  try {
    const saved = localStorage.getItem(VIEW_MODE_KEY);
    if (saved === "icons" || saved === "text") {
      return saved;
    }
  } catch {
    // Ignore localStorage access errors
  }
  return "icons";
}

function getViewModeServerSnapshot(): StackViewMode {
  return "icons";
}

export function StackSection() {
  const router = useRouter();
  const { t } = useI18n();
  const iconMap = useIconMap();
  const isDarkSide = useIsDarkSide();
  const { data: stack, isLoading } = useData<TechCategory[]>("/api/stack");
  const viewMode = useSyncExternalStore(
    subscribeViewMode,
    getViewModeSnapshot,
    getViewModeServerSnapshot
  );

  const handleModeChange = (mode: StackViewMode) => {
    try {
      localStorage.setItem(VIEW_MODE_KEY, mode);
      window.dispatchEvent(new Event(VIEW_MODE_EVENT));
    } catch {
      // Ignore localStorage errors
    }
  };

  if (isLoading) {
    return <StackSkeleton />;
  }

  if (!stack) return null;

  const activeTechList = stack
    .filter((category) => !category.hideInWidget)
    .flatMap((category) => category.items.slice(0, 3));

  return (
    <Card
      className="h-full p-4 flex flex-col justify-between lowercase"
      role="region"
      aria-labelledby="tech-stack-heading"
    >
      <header className="flex items-center justify-between mb-3">
        <h2
          id="tech-stack-heading"
          className="text-xs font-semibold lowercase tracking-wider text-muted-foreground"
        >
          {t.bento.stack.title.toLowerCase()}
        </h2>
        <div className="flex items-center gap-1.5">
            <div
              className="inline-flex items-center rounded-lg border border-border/60 bg-muted/30 p-0.5 text-muted-foreground"
              role="radiogroup"
              aria-label={t.bento.stack.formatLabel}
            >
              <button
                type="button"
                role="radio"
                aria-checked={viewMode === "icons"}
                onClick={() => handleModeChange("icons")}
                className={cn(
                  "h-6 px-1.5 rounded-md text-[11px] font-medium transition-[color,background-color,box-shadow,transform] duration-150 ease-out cursor-pointer flex items-center gap-1 active:scale-[0.96] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                  viewMode === "icons"
                    ? "bg-background text-foreground shadow-2xs font-semibold"
                    : "hover:text-foreground"
                )}
                aria-label={t.bento.stack.showIcons}
              >
                <LayoutGrid className="size-3" aria-hidden="true" />
                <span className="hidden sm:inline lowercase text-[10px]">{t.bento.stack.icons}</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={viewMode === "text"}
                onClick={() => handleModeChange("text")}
                className={cn(
                  "h-6 px-1.5 rounded-md text-[11px] font-medium transition-[color,background-color,box-shadow,transform] duration-150 ease-out cursor-pointer flex items-center gap-1 active:scale-[0.96] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                  viewMode === "text"
                    ? "bg-background text-foreground shadow-2xs font-semibold"
                    : "hover:text-foreground"
                )}
                aria-label={t.bento.stack.showText}
              >
                <Type className="size-3" aria-hidden="true" />
                <span className="hidden sm:inline lowercase text-[10px]">{t.bento.stack.text}</span>
              </button>
          </div>
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="text-xs h-7 px-2 text-muted-foreground hover:text-foreground active:scale-[0.96] lowercase"
          >
            <Link href="/stack">
              <span className="lowercase">{t.bento.stack.viewAll.toLowerCase()}</span>
              <ArrowRight className="size-3 ml-1" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </header>

      {viewMode === "icons" ? (
        <ul
          className="grid grid-cols-6 md:grid-cols-8 gap-2.5 my-auto list-none p-0 m-0"
          aria-label="technology icons"
        >
          <TooltipProvider>
            {activeTechList.map((tech) => {
              const Icon = (iconMap[
                tech.icon.toLowerCase() as keyof typeof iconMap
              ] || DefaultIcon) as LucideIcon;

              return (
                <li key={tech.name} className="flex justify-center list-none">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        className={`size-10 md:size-11 rounded-xl flex items-center justify-center transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.96] shadow-2xs border cursor-pointer mx-auto focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
                          isDarkSide
                            ? "bg-red-950/20 hover:bg-red-950/40 border-red-900/40 text-red-400 hover:text-red-300"
                            : "bg-muted/30 hover:bg-muted/80 border-border/50 text-foreground/80 hover:text-foreground"
                        }`}
                        aria-label={`${tech.name.toLowerCase()}: ${tech.description.toLowerCase()}`}
                      >
                        <Icon
                          className={`size-5 ${isDarkSide ? "force-glow" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent
                      className={cn(
                        "lowercase",
                        isDarkSide ? "border-red-900 bg-black/90" : ""
                      )}
                    >
                      <p className={`font-medium ${isDarkSide ? "text-red-500" : ""}`}>
                        {tech.name.toLowerCase()}
                      </p>
                      <p
                        className={`text-xs ${
                          isDarkSide ? "text-red-400/70" : "text-muted-foreground"
                        }`}
                      >
                        {tech.description.toLowerCase()}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </li>
              );
            })}

            {/* AI Button - minimalistic with sparkle */}
            <li className="flex justify-center list-none">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className={`size-10 md:size-11 rounded-xl flex items-center justify-center transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.96] shadow-2xs border cursor-pointer mx-auto focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
                      isDarkSide
                        ? "bg-purple-950/30 hover:bg-purple-950/50 border-purple-800/50 text-purple-400"
                        : "bg-purple-500/10 hover:bg-purple-500/20 border-purple-500/30 text-purple-600 dark:text-purple-400"
                    }`}
                    onClick={() => router.push("/stack")}
                    aria-label="view ai stack"
                  >
                    <Sparkles
                      className={`size-5 ${isDarkSide ? "force-glow" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                </TooltipTrigger>
                <TooltipContent
                  className={cn(
                    "lowercase",
                    isDarkSide ? "border-red-900 bg-black/90" : ""
                  )}
                >
                  <p className={`font-medium ${isDarkSide ? "text-red-500" : ""}`}>
                    ai stack
                  </p>
                  <p
                    className={`text-xs ${
                      isDarkSide ? "text-red-400/70" : "text-muted-foreground"
                    }`}
                  >
                    explore the full ai tooling and workflows
                  </p>
                </TooltipContent>
              </Tooltip>
            </li>
          </TooltipProvider>
        </ul>
      ) : (
        <ul
          className="flex flex-wrap gap-1.5 my-auto list-none p-0 m-0 max-h-[135px] overflow-y-auto custom-scroll"
          aria-label="technology skills list"
        >
          {activeTechList.map((tech) => (
            <li key={tech.name} className="list-none">
              <span
                className={cn(
                  "inline-flex items-center px-2 py-1 rounded-md text-xs font-mono transition-colors duration-150 border",
                  isDarkSide
                    ? "bg-red-950/20 border-red-900/40 text-red-300"
                    : "bg-muted/40 hover:bg-muted/70 border-border/60 text-foreground/90"
                )}
              >
                {tech.name.toLowerCase()}
              </span>
            </li>
          ))}
          <li className="list-none">
            <button
              type="button"
              onClick={() => router.push("/stack")}
              className={cn(
                "inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-mono transition-[color,background-color,border-color,transform] duration-150 ease-out border cursor-pointer active:scale-[0.96] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                isDarkSide
                  ? "bg-purple-950/30 border-purple-800/50 text-purple-400 hover:bg-purple-950/50"
                  : "bg-primary/10 border-primary/30 text-primary hover:bg-primary/20"
              )}
              aria-label="view ai stack in detail"
            >
              <Sparkles className="size-3" aria-hidden="true" />
              <span className="lowercase">ai stack</span>
            </button>
          </li>
        </ul>
      )}
    </Card>
  );
}

function StackSkeleton() {
  return (
    <Card className="h-full p-4">
      <div className="flex items-center justify-between mb-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-20" />
      </div>
      <div className="grid grid-cols-6 md:grid-cols-8 gap-4">
        {Array.from({ length: 16 }).map((_, i) => (
          <Skeleton key={i} className="size-6 mx-auto" />
        ))}
      </div>
    </Card>
  );
}
