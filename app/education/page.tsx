"use client";

import { PageBreadcrumbs } from "@/components/page-breadcrumbs";
import { ArrowLeft, ExternalLink, GraduationCap, Award, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useData } from "@/lib/hooks/useData";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

interface Education {
  id: string;
  degree: string;
  school: string;
  year: string;
  url: string;
}

interface Certificate {
  name: string;
  issuer: string;
  year: string;
  url: string;
}

export default function EducationPage() {
  const router = useRouter();
  const { t } = useI18n();
  const { data: education, isLoading: eduLoading } = useData<Education[]>("/api/education");
  const { data: certificates, isLoading: certLoading } = useData<Certificate[]>("/api/certificates");

  if (eduLoading || certLoading) {
    return <EducationSkeleton />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground lowercase">
      {/* Harmonized Hero Section */}
      <header className="relative border-b border-border/60 bg-linear-to-b from-muted/30 via-background to-background overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="container max-w-5xl mx-auto py-10 md:py-14 px-4 sm:px-6 relative z-10">
          <div className="reveal-up">
            <PageBreadcrumbs
              className="mb-4"
              crumbs={[
                { name: "Home", path: "/" },
                { name: "Education", path: "/education" },
              ]}
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="group mb-6 -ml-2 text-muted-foreground hover:text-foreground active:scale-[0.96] lowercase"
              aria-label={t.common.backToPrevious}
            >
              <ArrowLeft
                className="size-4 mr-1.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>{t.common.back}</span>
            </Button>

            <div className="flex flex-col gap-4">
              <div className="inline-flex w-fit items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-muted/60 border border-border/50 text-muted-foreground">
                <GraduationCap className="size-3.5" aria-hidden="true" />
                <span>{t.pages.education.badge}</span>
              </div>

              <div className="flex flex-col gap-2">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.15]">
                  {t.pages.education.title}
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                  {t.pages.education.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container max-w-5xl mx-auto py-10 md:py-14 px-4 sm:px-6">
        <div className="flex flex-col gap-12">
          {/* Education Section */}
          <section className="flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-border/50 pb-3">
              <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <GraduationCap className="size-4 text-primary" aria-hidden="true" />
                <span>{t.pages.education.degreesHeading}</span>
              </h2>
              <span className="text-xs font-mono text-muted-foreground">
                {education?.length || 0} {t.pages.education.degreesCountLabel}
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {education?.map((edu) => (
                <article
                  key={edu.id}
                  className="reveal-up hover:scale-[1.01] relative group rounded-2xl border border-border/70 hover:border-border bg-card/60 hover:bg-card/90 p-6 md:p-7 shadow-2xs transition-[border-color,background-color,transform] duration-200 ease-out"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                        <Link
                          href={`/education/${edu.id}`}
                          className="focus:outline-hidden focus-visible:underline"
                        >
                          <span className="absolute inset-0" aria-hidden="true" />
                          {edu.degree}
                        </Link>
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground pt-1">
                        <span className="font-medium text-foreground/80">{edu.school}</span>
                        <span className="opacity-40" aria-hidden="true">•</span>
                        <span>{edu.year}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 relative z-10 self-start sm:self-auto">
                      <a
                        href={edu.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`visit ${edu.school.toLowerCase()} website (opens in new tab)`}
                      >
                        <ExternalLink className="size-4" aria-hidden="true" />
                      </a>
                      <ChevronRight
                        className="size-4 text-muted-foreground pointer-events-none group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Certificates Section */}
          <section className="flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-border/50 pb-3">
              <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <Award className="size-4 text-primary" aria-hidden="true" />
                <span>{t.pages.education.certsHeading}</span>
              </h2>
              <span className="text-xs font-mono text-muted-foreground">
                {certificates?.length || 0} {t.pages.education.certsCountLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certificates?.map((cert, index) => (
                <article
                  key={index}
                  className="reveal-up hover:scale-[1.01] rounded-xl border border-border/70 hover:border-border bg-card/60 hover:bg-card/90 p-5 shadow-2xs transition-[border-color,background-color,transform] duration-200 ease-out flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-foreground mb-1">
                      {cert.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border/40 mt-4">
                    <span className="text-xs font-mono text-muted-foreground">{cert.year}</span>
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary transition-colors focus-visible:outline-hidden focus-visible:underline lowercase"
                      aria-label={`view ${cert.name.toLowerCase()} certificate credential (opens in new tab)`}
                    >
                      <span>{t.pages.education.credential}</span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function EducationSkeleton() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="border-b border-border/60 bg-muted/20">
        <div className="container max-w-5xl mx-auto py-10 md:py-14 px-4 sm:px-6">
          <div className="flex flex-col gap-6">
            <div className="h-8 w-20 bg-muted rounded-md animate-pulse" />
            <div className="h-5 w-32 bg-muted rounded-full animate-pulse" />
            <div className="flex flex-col gap-3">
              <div className="h-10 w-3/4 bg-muted rounded-md animate-pulse" />
              <div className="h-5 w-1/2 bg-muted rounded-md animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto py-10 md:py-14 px-4 sm:px-6">
        <div className="flex flex-col gap-10">
          {[1, 2].map((section) => (
            <div key={section} className="flex flex-col gap-4">
              <div className="h-6 w-36 bg-muted rounded animate-pulse" />
              <div className="flex flex-col gap-4">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="p-6 rounded-2xl border border-border/70 bg-card/60 flex flex-col gap-3"
                  >
                    <Skeleton className="h-6 w-2/3" />
                    <Skeleton className="h-4 w-1/3" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
