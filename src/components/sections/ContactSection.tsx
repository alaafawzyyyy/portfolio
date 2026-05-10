"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import {
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  Github,
  Linkedin,
  Twitter,
  Globe,
  Mail,
} from "lucide-react";
import { useScrollReveal, useFormStatus } from "@/hooks";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cn,
} from "@/lib/utils";
import type { PersonalInfo, SocialLink, ContactFormData } from "@/types";
import { SectionHeader } from "@/components/ui/SectionHeader";

const contactSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(4, "Subject must be at least 4 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

const ICON_MAP: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  email: Mail,
  website: Globe,
};

interface ContactSectionProps {
  personalInfo: PersonalInfo;
  socialLinks: SocialLink[];
}

export function ContactSection({
  personalInfo,
  socialLinks,
}: ContactSectionProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const { ref, inView } = useScrollReveal();
  const { status, setLoading, setSuccess, setError, reset } = useFormStatus();

  const {
    register,
    handleSubmit,
    reset: resetForm,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: ContactFormData) => {
    console.log("SUBMIT WORKS", data);

    setLoading();

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
          to_name: personalInfo.name,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );

      setSuccess();
      resetForm();
      setTimeout(reset, 5000);
    } catch (err) {
      setError();
      setTimeout(reset, 4000);
    }
  };

  const FormField = React.forwardRef<HTMLInputElement, any>(
    ({ label, error, ...props }, ref) => (
      <div className="space-y-1.5">
        <label className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider block">
          {label}
        </label>

        <input
          ref={ref}
          {...props}
          className={cn(
            "w-full px-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] transition-colors focus:outline-none focus:border-[var(--accent)]",
            error ? "border-red-500/50" : "border-[var(--border)]",
          )}
        />

        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>
    ),
  );

  FormField.displayName = "FormField";

  return (
    <section id="contact" className="py-24 lg:py-32 relative">
      <div className="max-w-6xl mx-auto px-6 relative">
        <SectionHeader
          label="Contact"
          title="Let's work together"
          subtitle="Have a project in mind? I'd love to hear about it."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Sidebar */}
          <motion.div
            ref={ref}
            variants={staggerContainerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="lg:col-span-2 space-y-8"
          >
            <motion.p
              variants={staggerItemVariants}
              className="text-[var(--text-secondary)]"
            >
              Let’s build something amazing together.
            </motion.p>

            <motion.div variants={staggerItemVariants} className="space-y-3">
              {socialLinks.map((link) => {
                const Icon = ICON_MAP[link.icon.toLowerCase()] ?? Globe;
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    <Icon size={14} />
                    {link.platform}
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-3 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label="Name"
                error={errors.name?.message}
                {...register("name")}
                placeholder="Your name"
              />

              <FormField
                label="Email"
                error={errors.email?.message}
                {...register("email")}
                placeholder="your@email.com"
              />
            </div>

            <FormField
              label="Subject"
              error={errors.subject?.message}
              {...register("subject")}
              placeholder="What's this about?"
            />

            <textarea
              {...register("message")}
              rows={5}
              placeholder="Tell me about your project..."
              className={cn(
                "w-full px-4 py-3 rounded-xl bg-[var(--bg-surface)] border text-[var(--text-primary)] text-sm resize-none focus:outline-none focus:border-[var(--accent)]",
                errors.message ? "border-red-500/50" : "border-[var(--border)]",
              )}
            />

            {errors.message && (
              <p className="text-xs text-red-400">{errors.message.message}</p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] text-black font-semibold"
            >
              {status === "loading" ? (
                <Loader2 className="animate-spin" size={16} />
              ) : status === "success" ? (
                <CheckCircle size={16} />
              ) : status === "error" ? (
                <AlertCircle size={16} />
              ) : (
                <Send size={16} />
              )}
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
