"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useI18n } from "@/lib/i18n/context";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z
    .string()
    .min(2, "name must be at least 2 characters")
    .max(50, "name must be less than 50 characters"),
  email: z.email("please enter a valid email address"),
  subject: z
    .string()
    .min(5, "subject must be at least 5 characters")
    .max(100, "subject must be less than 100 characters"),
  message: z
    .string()
    .min(10, "message must be at least 10 characters")
    .max(1000, "message must be less than 1000 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || t.contact.errorTitle);
      }

      toast.success(t.contact.successTitle, {
        description: t.contact.successDesc,
      });

      form.reset();
      setOpen(false);
    } catch (error) {
      console.error("Contact form error:", error);

      toast.error(t.contact.errorTitle, {
        description:
          error instanceof Error
            ? error.message.toLowerCase()
            : t.contact.errorFallback,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="relative size-8 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-border/80 text-muted-foreground hover:text-foreground transition-[color,background-color,border-color,transform] duration-150 ease-out flex items-center justify-center cursor-pointer active:scale-[0.96] shadow-2xs focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={t.header.contactMe}
          title={t.header.contactMe}
        >
          <Mail className="size-3.5" aria-hidden="true" />
          <span className="sr-only">{t.header.contactMe}</span>
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] lowercase">
        <DialogHeader>
          <DialogTitle>{t.contact.title}</DialogTitle>
          <DialogDescription>
            {t.contact.description}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
            noValidate
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.contact.name}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t.contact.namePlaceholder}
                      autoComplete="name"
                      className="lowercase"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.contact.email}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t.contact.emailPlaceholder}
                      type="email"
                      autoComplete="email"
                      className="lowercase"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.contact.subject}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t.contact.subjectPlaceholder}
                      className="lowercase"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.contact.message}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t.contact.messagePlaceholder}
                      className="min-h-[100px] lowercase"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="lowercase"
              >
                {t.contact.cancel}
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="lowercase"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" />
                    {t.contact.sending}
                  </>
                ) : (
                  <>
                    <Send className="mr-2 size-4" aria-hidden="true" />
                    {t.contact.send}
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
