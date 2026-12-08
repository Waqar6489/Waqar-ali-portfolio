import {
  Code2, Globe, AppWindow, ShoppingCart, Rocket, Newspaper, Wrench, SearchCheck, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  "layout-template": Code2, globe: Globe, "app-window": AppWindow, "shopping-cart": ShoppingCart,
  rocket: Rocket, newspaper: Newspaper, wrench: Wrench, "search-check": SearchCheck,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = map[name] ?? Code2;
  return <Icon aria-hidden className={className} />;
}

export const serviceIconNames = Object.keys(map) as [string, ...string[]];
