import React, { useEffect, useState } from "react";
import { MapPin, Phone, Stethoscope } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Skeleton } from "@/components/ui/skeleton";

export default function DoctorsList() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await base44.functions.invoke("getDoctors", {});
        if (active) setDoctors(res.data?.doctors || []);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
      <h2 className="font-heading text-2xl font-bold text-foreground">Манай эмч нар</h2>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Мэргэшил, кабинет, утасны мэдээлэл
      </p>

      {loading ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
        </div>
      ) : doctors.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-border bg-muted/40 px-4 py-6 text-center text-sm text-muted-foreground">
          Эмч нарын мэдээлэл одоогоор байхгүй байна.
        </p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((d) => (
            <article key={d.id} className="rounded-2xl border border-border/70 bg-card p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-bold text-primary">
                  {String(d.name || "").replace(/^[А-ЯӨҮ]\.\s*/, "").slice(0, 2)}
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-heading text-base font-semibold text-foreground">{d.name}</h3>
                  <p className="flex items-center gap-1 text-xs text-primary">
                    <Stethoscope className="h-3.5 w-3.5 shrink-0" />
                    {d.specialty}
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0" />
                  Кабинет {d.room || "—"}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0" />
                  {d.phone || "—"}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}