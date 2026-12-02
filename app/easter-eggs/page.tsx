"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Keyboard, Terminal, Bomb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useAnimation } from "@/lib/animation/context";

export default function EasterEggsPage() {
  const router = useRouter();
  const { animationsEnabled } = useAnimation();

  const easterEggs = [
    {
      title: "Full Terminal Mode",
      description:
        "The whole portfolio as an interactive unix-style terminal: ls, cd, cat, a working vim, tab completion, color themes, mini games (snake, tictactoe, guess, typing) and plenty of hidden commands. Try `ls -a` once you're in.",
      sequence: "Visit /terminal",
      icon: Terminal,
      effect: "Browse everything on this site without touching your mouse",
    },
    {
      title: "Konami Code",
      description: "Enter the classic Konami Code to unlock terminal mode",
      sequence: "up up down down left right left right b a",
      icon: Keyboard,
      effect: "Activates the retro terminal theme",
    },
    {
      title: "Terminal Mode",
      description: "A hidden theme with special effects",
      sequence: "Activated via Konami Code",
      icon: Terminal,
      effects: [
        {
          name: "Matrix Effect",
          command: "matrix",
          description: "Digital rain animation overlay",
        },
        {
          name: "Glitch Effect",
          command: "glitch",
          description: "Screen distortion effect",
        },
        {
          name: "CRT Effect",
          command: "crt",
          description: "Old school monitor scanlines",
        },
        {
          name: "Pixel Effect",
          command: "pixel",
          description: "8-bit pixelation filter",
        },
        {
          name: "Flip UI",
          command: "flip",
          description: "Turn everything upside down",
        },
        {
          name: "Reset Effects",
          command: "reset",
          description: "Clear all active effects",
        },
      ],
    },
    {
      title: "Dark Side Theme",
      description: "A special theme for Star Wars fans",
      sequence: "Select from theme menu",
      icon: Bomb,
      features: [
        "Red lightsaber glow effects",
        "Imperial-themed content",
        "Dark side loading screen",
        "Alternative profile data",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground lowercase">
      <header className="relative border-b border-border/60 bg-linear-to-b from-muted/30 via-background to-background overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="container max-w-5xl mx-auto py-10 md:py-14 px-4 sm:px-6 relative z-10">
          <motion.div
            initial={animationsEnabled ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="group mb-6 -ml-2 text-muted-foreground hover:text-foreground active:scale-[0.96] lowercase"
              aria-label="back to previous view"
            >
              <ArrowLeft
                className="size-4 mr-1.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>back</span>
            </Button>

            <div className="flex flex-col gap-4">
              <div className="inline-flex w-fit items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-muted/60 border border-border/50 text-muted-foreground">
                <Sparkles className="size-3.5" aria-hidden="true" />
                <span>hidden features</span>
              </div>

              <div className="flex flex-col gap-2">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.15]">
                  easter eggs &amp; secrets
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                  interactive terminal shells, retro visual modes, and hidden keyboard sequences
                  built into the portfolio.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="container max-w-5xl mx-auto py-10 md:py-14 px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-5">
          {easterEggs.map((egg, index) => (
            <motion.article
              key={egg.title}
              initial={animationsEnabled ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.2,
                delay: animationsEnabled ? index * 0.05 : 0,
                ease: "easeOut",
              }}
              className="rounded-2xl border border-border/70 hover:border-border bg-card/60 hover:bg-card/90 p-6 md:p-7 shadow-2xs transition-[border-color,background-color] duration-200 ease-out"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="size-9 rounded-xl bg-muted/50 border border-border/50 flex items-center justify-center text-primary shrink-0">
                  <egg.icon className="size-4" aria-hidden="true" />
                </div>
                <h2 className="text-lg md:text-xl font-bold tracking-tight text-foreground lowercase">
                  {egg.title.toLowerCase()}
                </h2>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4 lowercase">
                {egg.description.toLowerCase()}
              </p>

              <div className="flex flex-col gap-2 text-sm">
                <p>
                  <span className="font-semibold text-foreground">activation: </span>
                  <code className="px-2 py-0.5 bg-muted/70 border border-border/50 rounded-md text-xs font-mono lowercase">
                    {egg.sequence.toLowerCase()}
                  </code>
                </p>

                {egg.effect && (
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">effect: </span>
                    <span className="lowercase">{egg.effect.toLowerCase()}</span>
                  </p>
                )}

                {egg.effects && (
                  <div className="mt-3 pt-3 border-t border-border/40">
                    <h3 className="text-xs font-mono font-semibold text-muted-foreground mb-3">
                      available effects
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {egg.effects.map((effect) => (
                        <div
                          key={effect.command}
                          className="p-3 bg-muted/30 border border-border/40 rounded-xl"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-foreground lowercase">
                              {effect.name.toLowerCase()}
                            </span>
                            <code className="text-xs font-mono px-2 py-0.5 bg-background border border-border/50 rounded-md lowercase">
                              {effect.command.toLowerCase()}
                            </code>
                          </div>
                          <p className="text-xs text-muted-foreground lowercase">
                            {effect.description.toLowerCase()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {egg.features && (
                  <div className="mt-3 pt-3 border-t border-border/40">
                    <h3 className="text-xs font-mono font-semibold text-muted-foreground mb-2">
                      features
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none p-0 m-0">
                      {egg.features.map((feature) => (
                        <li
                          key={feature}
                          className="px-3 py-2 rounded-xl bg-muted/30 border border-border/40 text-xs text-muted-foreground lowercase"
                        >
                          {feature.toLowerCase()}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </main>
    </div>
  );
}
