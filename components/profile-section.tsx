"use client";

import { motion } from "framer-motion";
import { Mail, FileText } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { useData } from "@/lib/hooks/useData";
import { Skeleton } from "@/components/ui/skeleton";
import { getSocialIcon } from "@/lib/utils";
import { useIsDarkSide } from "@/lib/hooks/use-is-dark-side";
import { GitHubCommitGraph } from "./github-commit-graph";
import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

interface Profile {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  email: string;
}

interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl: string;
  year: string;
}

function ProfileSkeleton() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-6">
      <Skeleton className="size-24 rounded-full shrink-0" />
      <div className="flex-1 text-center md:text-left">
        <Skeleton className="h-8 w-48 mb-2" />
        <Skeleton className="h-4 w-64 mb-2" />
        <Skeleton className="h-4 w-full mb-4" />
        <div className="flex gap-2 justify-center md:justify-start">
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="size-9" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProfileSection() {
  const { locale, t } = useI18n();
  const isDarkSide = useIsDarkSide();

  const profileEndpoint = isDarkSide ? "/api/dark-side/profile" : "/api/profile";
  const experienceEndpoint = isDarkSide ? "/api/dark-side/experience" : "/api/experience";
  const socialEndpoint = isDarkSide ? "/api/dark-side/social" : "/api/social";

  const { data: profile, isLoading: profileLoading } = useData<Profile>(profileEndpoint);
  const { data: experiences, isLoading: experienceLoading } =
    useData<Experience[]>(experienceEndpoint);
  const { data: socialLinks, isLoading: socialLoading } =
    useData<Array<{ icon: string; url: string }>>(socialEndpoint);

  if (profileLoading || socialLoading || experienceLoading) {
    return <ProfileSkeleton />;
  }

  if (!profile || !socialLinks || !experiences) return null;

  const currentRole = experiences[0];

  const handleResumeDownload = () => {
    const resumeUrl = "https://github.com/ruivalente99/resume/raw/main/resume.pdf";
    window.open(resumeUrl, "_blank");
  };

  return (
    <section
      className="relative h-full flex flex-col justify-center lowercase"
      aria-label="profile information"
    >
      {/* GitHub commit graph background */}
      <GitHubCommitGraph username="ruivalente99" className="z-0" opacity={0.28} />

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-5 md:gap-6">
        <motion.div
          whileHover={{ scale: 1.03 }}
          className={`shrink-0 relative ${isDarkSide ? "force-glow" : ""}`}
        >
          <div className="relative p-1 rounded-full ring-1 ring-border/80 bg-background/80 shadow-xs">
            <Avatar className="size-20 md:size-24">
              <Image
                src={profile.avatar}
                alt={`${profile.name} - profile picture`}
                width={96}
                height={96}
                className="object-cover rounded-full"
                priority
              />
            </Avatar>
          </div>
        </motion.div>

        <div className="flex-1 text-center md:text-left flex flex-col gap-2.5 md:gap-3">
          <header className="flex flex-col md:flex-row md:items-center gap-2">
            <h1
              className={`text-2xl md:text-3xl font-bold tracking-tight lowercase ${
                isDarkSide ? "force-glow" : ""
              }`}
            >
              {profile.name}
            </h1>
            <div className="inline-flex items-center justify-center md:justify-start gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted/60 border border-border/60 text-muted-foreground self-center md:self-auto lowercase">
              <span>{locale === "pt" ? t.bento.profile.role : profile.role}</span>
              <span className="opacity-50">@</span>
              <a
                href={currentRole.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:underline font-semibold flex items-center gap-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded-xs lowercase"
                aria-label={`current company: ${currentRole.company.toLowerCase()} (opens in new tab)`}
              >
                {currentRole.company}
              </a>
            </div>
          </header>

          <p className="text-sm text-muted-foreground font-mono lowercase">{profile.bio}</p>

          <nav aria-label="social media and contact links">
            <div className="flex flex-wrap gap-1.5 md:gap-2 justify-center md:justify-start items-center pt-1">
              {socialLinks.map((link, index) => {
                const Icon = getSocialIcon(link.icon);
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`size-8 rounded-lg flex items-center justify-center bg-muted/30 hover:bg-muted/70 border border-border/50 text-muted-foreground hover:text-foreground transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.96] shadow-2xs focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
                      isDarkSide ? "force-glow" : ""
                    }`}
                    aria-label={`visit ${link.icon.toLowerCase()} profile (opens in new tab)`}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">{link.icon.toLowerCase()}</span>
                  </a>
                );
              })}
              <a
                href={`mailto:${profile.email}`}
                className={`size-8 rounded-lg flex items-center justify-center bg-muted/30 hover:bg-muted/70 border border-border/50 text-muted-foreground hover:text-foreground transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.96] shadow-2xs focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
                  isDarkSide ? "force-glow" : ""
                }`}
                aria-label={`send email to ${profile.email}`}
              >
                <Mail className="size-3.5" aria-hidden="true" />
                <span className="sr-only">email</span>
              </a>
              <Link
                href="/about"
                className={`h-8 px-3 rounded-lg bg-muted/30 hover:bg-muted/70 border border-border/50 text-xs font-medium flex items-center text-muted-foreground hover:text-foreground transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.96] shadow-2xs focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring lowercase ${
                  isDarkSide ? "force-glow" : ""
                }`}
              >
                {t.command.about}
              </Link>
              <button
                type="button"
                onClick={handleResumeDownload}
                className={`h-8 px-3 rounded-lg bg-foreground/5 hover:bg-foreground/10 border border-border/60 text-xs font-medium flex items-center gap-1.5 text-foreground transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.96] shadow-2xs cursor-pointer hover:border-foreground/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring lowercase ${
                  isDarkSide ? "force-glow" : ""
                }`}
              >
                <FileText className="size-3.5 opacity-70" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {locale === "pt" ? "descarregar currículo" : "download boring resume"}
                </span>
                <span className="sm:hidden">
                  {locale === "pt" ? "currículo" : "resume"}
                </span>
                <span className="sr-only"> (pdf, opens in new tab)</span>
              </button>
            </div>
          </nav>
        </div>
      </div>
    </section>
  );
}
