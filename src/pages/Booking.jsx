import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import BookingForm from "@/components/booking/BookingForm";
import BookingConfirmed from "@/components/booking/BookingConfirmed";
import DoctorsList from "@/components/booking/DoctorsList";
import ClinicFooter from "@/components/ClinicFooter";

export default function Booking() {
  const [booked, setBooked] = useState(null);

  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-gradient-to-b from-accent/70 via-background to-background" />

      <div className="relative">
        <SiteHeader />

        <section className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Онлайн цаг захиалга
          </span>
          <h1 className="mt-5 max-w-2xl font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            Цагаа хэдхэн <span className="text-primary">секундэд</span> захиалаарай
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Эмчээ сонгоод, тохирох өдөр, цагаа товлоод нэр, утсаа үлдээгээрэй. Цаг давхардахгүй — захиалга
            батлагдмагц танд мэдэгдэнэ.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          {booked ? (
            <BookingConfirmed appointment={booked} onReset={() => setBooked(null)} />
          ) : (
            <BookingForm onBooked={setBooked} />
          )}
        </section>

        <DoctorsList />

        <ClinicFooter />
      </div>
    </div>
  );
}