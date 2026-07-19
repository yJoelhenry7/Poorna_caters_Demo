"use client";

import { useState } from "react";
import {
  GlassWater,
  Salad,
  Soup,
  Flame,
  Utensils,
  PartyPopper,
  Award,
  Crown,
  ChefHat,
  Check,
  type LucideIcon,
} from "lucide-react";

const menus = {
  Standard: [
    { label: "Welcome Drink", Icon: GlassWater },
    { label: "2 Starters (Veg)", Icon: Salad },
    { label: "2 Main Course Curries", Icon: Soup },
    { label: "Dal / Sambar & Rasam", Icon: Flame },
    { label: "Rice, Roti & Dessert", Icon: Utensils },
  ],
  Basic: [
    { label: "Welcome Drink", Icon: GlassWater },
    { label: "3 Starters", Icon: Salad },
    { label: "3 Main Course Items", Icon: Soup },
    { label: "Live Counter (1)", Icon: ChefHat },
    { label: "Rice Combo & Sweets", Icon: Utensils },
  ],
  Silver: [
    { label: "Mocktails + Welcome Bites", Icon: GlassWater },
    { label: "4 Starters (Veg & Non-Veg)", Icon: Salad },
    { label: "4 Curries + Paneer Specialty", Icon: Soup },
    { label: "2 Live Counters", Icon: ChefHat },
    { label: "Premium Desserts", Icon: Award },
  ],
  Gold: [
    { label: "Signature Welcome Ritual", Icon: PartyPopper },
    { label: "6 Starters + Chaat Live", Icon: Salad },
    { label: "Complete Feast Spread", Icon: Utensils },
    { label: "3 Live Counters", Icon: ChefHat },
    { label: "Luxury Desserts & Ice Cream", Icon: Crown },
  ],
} as const;

type MenuKey = keyof typeof menus;

const tabMeta: Record<MenuKey, { Icon: LucideIcon; hint: string }> = {
  Standard: { Icon: Utensils, hint: "Everyday elegance" },
  Basic: { Icon: Salad, hint: "More variety" },
  Silver: { Icon: Award, hint: "Premium pick" },
  Gold: { Icon: Crown, hint: "Full celebration" },
};

export default function MenuTabs() {
  const [active, setActive] = useState<MenuKey>("Standard");

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-leaf/10 pb-4">
        {(Object.keys(menus) as MenuKey[]).map((key) => {
          const { Icon } = tabMeta[key];
          const isActive = active === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={`btn-lift inline-flex cursor-pointer items-center gap-2 rounded-sm px-4 py-2 text-sm font-semibold ${
                isActive
                  ? "bg-leaf text-cream-text shadow-md"
                  : "bg-white text-ink/70 hover:bg-leaf/10"
              }`}
            >
              <Icon
                className={`h-4 w-4 transition-transform duration-300 ${isActive ? "scale-110" : ""}`}
                strokeWidth={2}
              />
              {key} Menu
            </button>
          );
        })}
      </div>

      <p
        key={`${active}-hint`}
        className="mt-6 flex items-center gap-2 text-sm text-muted animate-fade-up"
      >
        {(() => {
          const Icon = tabMeta[active].Icon;
          return <Icon className="h-4 w-4 text-leaf-soft" strokeWidth={2} />;
        })()}
        {tabMeta[active].hint}
      </p>

      <ul key={active} className="animate-menu-items mt-6 grid gap-4 sm:grid-cols-2">
        {menus[active].map(({ label, Icon }) => (
          <li
            key={label}
            className="card-lift flex cursor-default items-center gap-3 border-l-2 border-marigold bg-white/60 py-3 pl-4 pr-3 text-ink/80"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-mist-deep text-leaf-soft transition-colors duration-300">
              <Icon className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <span className="flex-1">{label}</span>
            <Check className="h-4 w-4 shrink-0 text-marigold" strokeWidth={2.5} />
          </li>
        ))}
      </ul>
    </div>
  );
}
