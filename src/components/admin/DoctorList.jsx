import React from "react";
import { MapPin, Phone, Stethoscope } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";

export default function DoctorList({ doctors = [], loading, onToggleActive }) {
  if (loading) {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (doctors.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-border bg-muted/40 px-4 py-8 text-center text-sm text-muted-foreground">
        Одоогоор эмч бүртгэгдээгүй байна.
      </p>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {doctors.map((d) => (
        <div
          key={d.id}
          className="flex items-start justify-between gap-3 rounded-2xl border border-border/70 bg-background/60 p-4"
        >
          <div className="min-w-0">
            <h3 className="font-heading text-base font-semibold text-foreground">{d.name}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-primary">
              <Stethoscope className="h-3.5 w-3.5 shrink-0" />
              {d.specialty}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                Кабинет {d.room || "—"}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" />
                {d.phone || "—"}
              </span>
            </div>
          </div>
          <label className="flex shrink-0 cursor-pointer items-center gap-2 text-xs text-muted-foreground">
            <Switch
              checked={d.active !== false}
              onCheckedChange={(v) => onToggleActive(d, v)}
              aria-label={`${d.name} идэвхтэй эсэх`}
            />
          </label>
        </div>
      ))}
    </div>
  );
}