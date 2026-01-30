"use client"

import { navCta, navItems } from "@/app/lib/nav";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  // Cierra menú al pasar a desktop (evita bugs)
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Cierra con ESC (accesibilidad)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--border)] bg-[rgba(11,15,14,0.72)] backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* LOGO */}
        <Link
          href="#inicio"
          aria-label="Ir al inicio"
          className="flex items-center gap-2 font-semibold tracking-tight text-white"
        >
          {/* Placeholder de logo (reemplazás por el tuyo) */}
          <div className="grid size-9 place-items-center rounded-xl border border-[color:var(--border)] bg-[color:rgba(255,255,255,0.04)]">
            <span className="text-sm text-[color:var(--accent)]">HNR</span>
          </div>
          <span className="hidden sm:block">HNR</span>
        </Link>

        {/* NAV DESKTOP */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegación principal">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-white/70 transition hover:text-[color:var(--accent)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA + MOBILE TOGGLE */}
        <div className="flex items-center gap-2">
          <Link
            href={navCta.href}
            className="
              hidden md:inline-flex
              items-center justify-center
              rounded-xl
              bg-[color:var(--accent)]
              px-4 py-2
              text-sm font-medium
              text-black
              transition hover:opacity-90
            "
          >
            {navCta.label}
          </Link>

          <button
            type="button"
            aria-label="Abrir menú"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="
              md:hidden
              inline-flex items-center justify-center
              rounded-xl
              border border-[color:var(--border)]
              bg-[color:rgba(255,255,255,0.04)]
              px-3 py-2
              text-sm
              text-white
            "
          >
            <span className="select-none">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {/* NAV MOBILE */}
      <div id="mobile-menu" className={`md:hidden ${open ? "block" : "hidden"}`}>
        <div className="mx-auto max-w-6xl px-4 pb-4">
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-soft)] p-3 shadow-[0_14px_40px_rgba(0,0,0,0.35)]">
            <nav className="flex flex-col" aria-label="Navegación móvil">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="
                    rounded-xl
                    px-3 py-3
                    text-sm
                    text-white/80
                    hover:bg-[color:rgba(78,220,165,0.10)]
                    hover:text-white
                  "
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href={navCta.href}
                onClick={() => setOpen(false)}
                className="
                  mt-2
                  inline-flex items-center justify-center
                  rounded-xl
                  bg-[color:var(--accent)]
                  px-4 py-3
                  text-sm font-medium
                  text-black
                  hover:opacity-90
                "
              >
                {navCta.label}
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
