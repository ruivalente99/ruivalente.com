"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Award, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useData } from "@/lib/hooks/useData";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";
import { useAnimation } from "@/lib/animation/context";

interface Certificate {
  name: string;
  issuer: string;
  year: string;
  url: string;
}

export default function CertificatesPage() {
  const router = useRouter();
  const { animationsEnabled } = useAnimation();
  const { data: certificates, isLoading } = useData<Certificate[]>("/api/certificates");

  if (isLoading) {
    return <CertificatesSkeleton />;
  }

  if (!certificates || certificates.length === 0) {
    return (
      <div className="min-h-screen bg-background text-foreground p-4 lowercase">
        <div className="container max-w-5xl mx-auto py-10">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="mb-6 -ml-2 text-muted-foreground hover:text-foreground lowercase"
          >
            <ArrowLeft className="mr-1.5 size-4" aria-hidden="true" />
            back
          </Button>
          <div className="text-center py-12">
            <Award className="mx-auto size-12 text-muted-foreground mb-4" aria-hidden="true" />
            <h1 className="text-xl font-semibold mb-2">no certificates found</h1>
            <p className="text-muted-foreground">certificates will appear here when available.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="sr-only" aria-hidden="true">
        <h1>Rui Valente Professional Certificates and Certifications</h1>
        <section>
          <h2>Professional Development</h2>
          <p>
            Continuous learning and professional development through industry-recognized
            certifications and courses, demonstrating commitment to staying current with modern
            web development technologies and best practices.
          </p>
        </section>
      </div>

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
                  <Award className="size-3.5" aria-hidden="true" />
                  <span>verified credentials</span>
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.15]">
                    certificates &amp; certifications
                  </h1>
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                    professional development and continuous learning through industry-recognized
                    certifications.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </header>

        <main className="container max-w-5xl mx-auto py-10 md:py-14 px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certificates.map((certificate, index) => (
              <motion.article
                key={`${certificate.name}-${certificate.year}`}
                initial={animationsEnabled ? { opacity: 0, y: 12 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.2,
                  delay: animationsEnabled ? Math.min(index * 0.04, 0.24) : 0,
                  ease: "easeOut",
                }}
                className="rounded-2xl border border-border/70 hover:border-border bg-card/60 hover:bg-card/90 p-6 shadow-2xs transition-[border-color,background-color] duration-200 ease-out flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="size-9 rounded-xl bg-muted/50 border border-border/50 flex items-center justify-center text-primary shrink-0">
                      <Award className="size-4" aria-hidden="true" />
                    </div>
                    <Badge variant="secondary" className="text-xs font-mono lowercase">
                      <Calendar className="size-3 mr-1" aria-hidden="true" />
                      {certificate.year}
                    </Badge>
                  </div>

                  <h2 className="text-base sm:text-lg font-semibold tracking-tight text-foreground mb-1 lowercase">
                    {certificate.name.toLowerCase()}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    issued by{" "}
                    <span className="font-medium text-foreground/90 lowercase">
                      {certificate.issuer.toLowerCase()}
                    </span>
                  </p>
                </div>

                <div className="pt-3 border-t border-border/40 flex justify-end">
                  <Button asChild variant="outline" size="sm" className="h-8 px-3 text-xs rounded-lg lowercase">
                    <a
                      href={certificate.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5"
                    >
                      <span>view certificate</span>
                      <span className="sr-only">
                        {" "}for {certificate.name.toLowerCase()} (opens in new tab)
                      </span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}

function CertificatesSkeleton() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="border-b border-border/60 bg-muted/20">
        <div className="container max-w-5xl mx-auto py-10 md:py-14 px-4 sm:px-6">
          <div className="flex flex-col gap-5">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-5 w-36 rounded-full" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
          </div>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto py-10 md:py-14 px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border border-border/70 bg-card/60 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="size-9 rounded-xl" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
              <Skeleton className="h-6 w-5/6" />
              <Skeleton className="h-4 w-48" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
