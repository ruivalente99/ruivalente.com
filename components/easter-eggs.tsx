"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import { KONAMI_CODE } from "@/lib/easter-eggs";

export function EasterEggs() {
  const [konamiIndex, setKonamiIndex] = useState(0);
  const { setTheme } = useTheme();

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === KONAMI_CODE[konamiIndex]) {
        if (konamiIndex === KONAMI_CODE.length - 1) {
          setTheme("terminal");
          toast("konami code activated!", {
            description:
              "terminal mode activated. type 'help' in the command bar for available commands.",
            duration: 5000,
          });
          setKonamiIndex(0);
        } else {
          setKonamiIndex((prev) => prev + 1);
        }
      } else {
        setKonamiIndex(0);
      }
    };

    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [konamiIndex, setTheme]);

  return null;
}
