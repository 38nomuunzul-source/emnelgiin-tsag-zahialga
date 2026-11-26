import React from "react";
import { CalendarSearch } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import ClinicFooter from "@/components/ClinicFooter";
import MyAppointmentsPanel from "@/components/my/MyAppointmentsPanel";

export default function MyAppointments() {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[380px] bg-gradient-to-b from-accent/70 via-background to-background" />

      <div className="relative">
        <SiteHeader />

        <section className="mx-auto max-w-3xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary">
            <CalendarSearch className="h-3.5 w-3.5" />
            Миний захиалга
          </span>
          <h1 className="mt-5 font-heading text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl">
            Өөрийн захиалсан цагаа харна уу
          </h1>
          <p className="mt-3 max-w-xl text-base text-muted-foreground">
            Цаг захиалахдаа үлдээсэн утасны дугаараа оруулахад зөвхөн таны захиалгууд харагдана.
          </p>
        </section>

        <section className="mx-auto max-w-3xl px-5 pb-16 sm:px-8">
          <MyAppointmentsPanel />
        </section>

        <ClinicFooter />
      </div>
    </div>
  );
}