import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC, CLINIC_EMAIL_HREF, CLINIC_MAP_HREF, CLINIC_PHONE_HREF } from "@/lib/clinic";

function InfoItem({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
        <div className="mt-1 font-heading text-sm font-semibold leading-snug text-foreground">{children}</div>
      </div>
    </div>
  );
}

export default function ClinicFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-14 sm:px-8">
      <div className="rounded-3xl border border-border/70 bg-card p-6 shadow-[0_30px_80px_-60px_rgba(9,58,58,0.45)] sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-heading text-xl font-bold text-foreground">Бидэнтэй холбогдох</h2>
          <p className="text-sm text-muted-foreground">{CLINIC.name} · {CLINIC.subtitle}</p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <InfoItem icon={Phone} label="Утас">
            <a href={CLINIC_PHONE_HREF} className="hover:text-primary hover:underline">
              {CLINIC.phone}
            </a>
          </InfoItem>

          <InfoItem icon={Mail} label="Имэйл">
            <a href={CLINIC_EMAIL_HREF} className="break-all hover:text-primary hover:underline">
              {CLINIC.email}
            </a>
          </InfoItem>

          <InfoItem icon={MapPin} label="Хаяг">
            <a
              href={CLINIC_MAP_HREF}
              target="_blank"
              rel="noreferrer"
              className="font-medium leading-snug hover:text-primary hover:underline"
            >
              {CLINIC.address}
            </a>
          </InfoItem>

          <InfoItem icon={Clock} label="Ажлын цаг">
            <span className="font-medium">{CLINIC.hours}</span>
          </InfoItem>
        </div>
      </div>
    </footer>
  );
}