"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useInView } from "react-intersection-observer";

// ─── useScrollReveal ──────────────────────────────────────────────────────────
// Returns a ref and boolean for triggering scroll-based animations once.

export function useScrollReveal(threshold = 0.15) {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce: true,
  });
  return { ref, inView };
}

// ─── useTheme ─────────────────────────────────────────────────────────────────
// Manages dark/light mode with localStorage persistence.

export function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // init only
  useEffect(() => {
    const stored = localStorage.getItem("theme") as "dark" | "light" | null;

    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    setTheme(stored ?? (prefersDark ? "dark" : "light"));
  }, []);

  // single source of truth
  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return { theme, toggle };
}
// ─── useActiveSection ─────────────────────────────────────────────────────────
// Tracks which section is currently in viewport for nav highlighting.

export function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.4, rootMargin: "-80px 0px -40% 0px" },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [sectionIds]);

  return activeSection;
}

// ─── useMousePosition ─────────────────────────────────────────────────────────
// Returns normalised mouse position [-1, 1] for parallax effects.

export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        setPosition({
          x: (e.clientX / window.innerWidth) * 2 - 1,
          y: (e.clientY / window.innerHeight) * 2 - 1,
        });
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return position;
}

// ─── useContactForm ───────────────────────────────────────────────────────────
// Handles EmailJS submission state.

export type FormStatus = "idle" | "loading" | "success" | "error";

export function useFormStatus() {
  const [status, setStatus] = useState<FormStatus>("idle");

  const setLoading = () => setStatus("loading");
  const setSuccess = () => setStatus("success");
  const setError = () => setStatus("error");
  const reset = () => setStatus("idle");

  return { status, setLoading, setSuccess, setError, reset };
}
