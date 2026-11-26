import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Activity } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Цаг захиалах", path: "/" },
  { label: "Миний захиалга", path: "/my-appointments" },
  { label: "Админ", path: "/admin" },
];

export default function SiteHeader() {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-8 sm:py-3.5">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <Activity className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-base font-bold tracking-tight text-foreground">Эрүүл Энх</span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Эмнэлгийн төв</span>
          </span>
        </Link>

        <nav className="flex w-full items-center gap-1 overflow-x-auto rounded-full border border-border/70 bg-card p-1 sm:w-auto">
          {NAV.map((item) => {
            const active = item.path === "/" ? pathname === "/" : pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "rounded-full px-2.5 py-1.5 text-[12px] font-medium transition-colors sm:px-4 sm:text-sm",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}