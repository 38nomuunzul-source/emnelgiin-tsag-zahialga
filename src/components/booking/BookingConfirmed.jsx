import React from "react";
import { Link } from "react-router-dom";
import { CalendarDays, CheckCircle2, Clock, Phone, Stethoscope, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDateMn, STATUS } from "@/lib/booking";

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-secondary/50 p-4 text-left">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}

export default function BookingConfirmed({ appointment, onReset }) {
  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-border/70 bg-card p-7 shadow-[0_30px_80px_-50px_rgba(9,58,58,0.45)] sm:p-10">
      <div className="text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 className="h-8 w-8 text-primary" />
        </span>
        <h2 className="mt-5 font-heading text-2xl font-bold tracking-tight text-foreground">
          Цаг амжилттай захиалагдлаа
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Захиалга бүртгэгдлээ. Бид тантай утсаар холбогдож баталгаажуулна.
        </p>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Detail icon={Stethoscope} label="Эмч" value={`${appointment.doctor_name} · ${appointment.specialty || ""}`} />
        <Detail icon={CalendarDays} label="Огноо" value={formatDateMn(appointment.date)} />
        <Detail icon={Clock} label="Цаг" value={appointment.time} />
        <Detail icon={User} label="Үйлчлүүлэгч" value={appointment.patient_name} />
        <Detail icon={Phone} label="Утас" value={appointment.phone} />
        <Detail
          icon={CheckCircle2}
          label="Төлөв"
          value={STATUS[appointment.status]?.label || appointment.status}
        />
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button onClick={onReset} className="h-12 flex-1 rounded-xl font-heading font-semibold">
          Дахин цаг захиалах
        </Button>
        <Button asChild variant="outline" className="h-12 flex-1 rounded-xl font-heading font-semibold">
          <Link to="/admin">Захиалгын жагсаалт харах</Link>
        </Button>
      </div>
    </div>
  );
}