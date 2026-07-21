"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        {/* Floating pill */}
        <div
          className={cn(
            "mt-3 flex h-16 items-center justify-between gap-3 rounded-full border pl-5 pr-2 transition-all duration-300 sm:mt-4",
            scrolled
              ? "border-line bg-ice-light/90 shadow-[0_16px_44px_-18px_rgba(11,28,64,0.4)] backdrop-blur-xl"
              : "border-line/70 bg-ice-light/70 shadow-[0_10px_34px_-16px_rgba(11,28,64,0.22)] backdrop-blur-md",
          )}
        >
          <Logo />

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Navigation principale"
          >
            {nav.map((item) => {
              const active =
                item.href === pathname || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-[15px] font-medium transition-colors",
                    active
                      ? "bg-azure-50 text-azure-700"
                      : "text-ink/75 hover:bg-azure-50/70 hover:text-azure-700",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-1 md:flex">
            <Link
              href="/contact"
              className="rounded-full px-4 py-2 text-[15px] font-medium text-ink/75 transition-colors hover:text-azure-700"
            >
              Devis gratuit
            </Link>
            <Button
              href={`tel:${site.phone.tel}`}
              variant="primary"
              size="md"
              icon="phone"
            >
              {site.phone.display}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full text-azure-950 transition-colors hover:bg-azure-950/5 md:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            <Icon name={open ? "close" : "menu"} size={24} />
          </button>
        </div>

        {/* Mobile dropdown card */}
        {open && (
          <div className="mt-2 rounded-3xl border border-line bg-ice-light p-4 shadow-xl md:hidden">
            <nav className="flex flex-col" aria-label="Navigation mobile">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-xl px-3 py-3 text-lg text-ink transition-colors hover:bg-azure-50"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3">
              <Button
                href={`tel:${site.phone.tel}`}
                variant="primary"
                icon="phone"
                onClick={closeMenu}
              >
                {site.phone.display}
              </Button>
              <Button href="/contact" variant="outline" onClick={closeMenu}>
                Demander un devis
              </Button>
            </div>
            <p className="mt-3 flex items-center gap-2 px-1 text-sm text-muted">
              <Icon name="clock" size={15} className="text-azure-600" />
              {site.hours.office} · {site.rating.value}★ ({site.rating.count} avis)
            </p>
          </div>
        )}
      </div>
    </header>
  );
}
