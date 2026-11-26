import React from "react";
import { CalendarDays, Clock, ShieldCheck, Stethoscope, User } from "lucide-react";
import { formatDateMn } from "@/lib/booking";

function Row({ icon: Icon, label, value, sub }) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <div className="min-w-0">
        <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</dt>
        <dd className="truncate font-medium text-foreground">{value}</dd>
        {sub && <dd className="text-xs text-muted-foreground">{sub}</dd>}
      </div>
    </div>
  );
}

export default function BookingSummary({ doctor, date, time, patientName }) {
  return (
    <aside className="h-fit space-y-4 lg:sticky lg:top-24">
      <div className="rounded-3xl border border-border/70 bg-secondary/50 p-6">
        <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Захиалгын хураангуй
        </h3>
        <dl className="mt-5 space-y-4 text-sm">
          <Row icon={Stethoscope} label="Эмч" value={doctor ? doctor.name : "Сонгоогүй"} sub={doctor?.specialty} />
          <Row icon={CalendarDays} label="Огноо" value={date ? formatDateMn(date) : "Сонгоогүй"} />
          <Row icon={Clock} label="Цаг" value={time || "Сонгоогүй"} />
          <Row icon={User} label="Үйлчлүүлэгч" value={patientName || "—"} />
        </dl>
      </div>

      <div className="rounded-3xl border border-border/70 bg-card p-6">
        <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" />
          Анхаарах зүйл
        </h3>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>Захиалга батлагдсаны дараа утсаар мэдэгдэнэ.</li>
          <li>Ирэхдээ 10 минутын өмнө хүрэлцэн ирээрэй.</li>
          <li>Ажлын цаг: Даваа–Баасан, 09:00–18:00.</li>
        </ul>
      </div>
    </aside>
  );
}