"use client";

import { useEffect, useState } from "react";
import {
  ChefHat,
  UtensilsCrossed,
  Images,
  MessageCircle,
  Info,
  Menu,
  X,
  CalendarHeart,
} from "lucide-react";

const links = [
  { href: "#about", label: "About", Icon: Info },
  { href: "#services", label: "Services", Icon: ChefHat },
  { href: "#menu", label: "Menu", Icon: UtensilsCrossed },
  { href: "#gallery", label: "Gallery", Icon: Images },
  { href: "#contact", label: "Contact", Icon: MessageCircle },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-leaf/95 backdrop-blur-md shadow-[0_8px_30px_rgba(13,40,24,0.25)]"
          : "bg-transparent"
      }`}
    >
      <div className="section-pad mx-auto flex max-w-7xl items-center justify-between py-4">
        <a
          href="#home"
          className="link-ease flex cursor-pointer items-center gap-2 font-[family-name:var(--font-fraunces)] text-xl tracking-tight text-cream-text hover:text-marigold md:text-2xl"
        >
          <ChefHat
            className="h-6 w-6 animate-float-icon text-marigold"
            strokeWidth={1.75}
          />
          Purna Caterers
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              className="link-ease inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-cream-text/80 hover:text-marigold-bright"
            >
              <Icon
                className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={2}
              />
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-lift animate-soft-pulse inline-flex cursor-pointer items-center gap-2 rounded-sm bg-marigold px-4 py-2 text-sm font-semibold text-leaf hover:bg-marigold-bright"
          >
            <CalendarHeart className="h-4 w-4" strokeWidth={2} />
            Enquire Now
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="btn-lift flex h-10 w-10 cursor-pointer items-center justify-center text-cream-text md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="h-6 w-6 transition-transform duration-300" strokeWidth={1.75} />
          ) : (
            <Menu className="h-6 w-6 transition-transform duration-300" strokeWidth={1.75} />
          )}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-[400ms] md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="section-pad border-t border-cream-text/10 pb-6">
          <div className="flex flex-col gap-4 pt-4">
            {links.map(({ href, label, Icon }, i) => (
              <a
                key={href}
                href={href}
                className="link-ease inline-flex cursor-pointer items-center gap-2.5 text-cream-text/90 hover:text-marigold"
                style={{
                  animation: open
                    ? `fade-up 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.05}s both`
                    : undefined,
                }}
                onClick={() => setOpen(false)}
              >
                <Icon className="h-4 w-4 text-marigold" strokeWidth={2} />
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-lift mt-2 inline-flex w-fit cursor-pointer items-center gap-2 rounded-sm bg-marigold px-4 py-2 text-sm font-semibold text-leaf hover:bg-marigold-bright"
              onClick={() => setOpen(false)}
            >
              <CalendarHeart className="h-4 w-4" strokeWidth={2} />
              Enquire Now
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
