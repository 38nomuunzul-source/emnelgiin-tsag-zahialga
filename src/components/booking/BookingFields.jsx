import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import TimeSlotPicker from "@/components/booking/TimeSlotPicker";
import { todayString } from "@/lib/booking";

function Step({ n, title, hint, children }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-bold text-primary">
          {n}
        </span>
        <div>
          <h3 className="font-heading text-base font-semibold text-foreground">{title}</h3>
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

export default function BookingFields({
  doctors = [],
  loadingDoctors,
  doctorId,
  onDoctorChange,
  date,
  onDateChange,
  time,
  onTimeChange,
  takenSlots = [],
  loadingSlots,
  patientName,
  onNameChange,
  phone,
  onPhoneChange,
}) {
  return (
    <div className="space-y-8">
      <Step n="1" title="Эмчээ сонгоно уу" hint="Мэргэшлээр нь харж сонгоорой">
        {loadingDoctors ? (
          <Skeleton className="h-12 w-full rounded-xl" />
        ) : (
          <Select value={doctorId} onValueChange={onDoctorChange}>
            <SelectTrigger className="h-12 rounded-xl text-base">
              <SelectValue placeholder="Эмч сонгох" />
            </SelectTrigger>
            <SelectContent>
              {doctors.map((d) => (
                <SelectItem key={d.id} value={d.id}>
                  {d.name} · {d.specialty}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </Step>

      <Step n="2" title="Өдрөө сонгоно уу">
        <Input
          type="date"
          min={todayString()}
          value={date}
          onChange={(e) => onDateChange(e.target.value)}
          className="h-12 rounded-xl text-base"
        />
      </Step>

      <Step n="3" title="Цагаа сонгоно уу" hint="Нэг цаг 30 минут үргэлжилнэ">
        {doctorId && date ? (
          loadingSlots ? (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-11 rounded-xl" />
              ))}
            </div>
          ) : (
            <TimeSlotPicker takenSlots={takenSlots} value={time} onChange={onTimeChange} />
          )
        ) : (
          <p className="rounded-2xl border border-dashed border-border bg-muted/40 px-4 py-6 text-center text-sm text-muted-foreground">
            Эхлээд эмч, огноогоо сонгоно уу — сул цагууд энд харагдана.
          </p>
        )}
      </Step>

      <Step n="4" title="Холбоо барих мэдээлэл">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="patient-name">Нэр</Label>
            <Input
              id="patient-name"
              value={patientName}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="Таны нэр"
              className="h-12 rounded-xl text-base"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="patient-phone">Утас</Label>
            <Input
              id="patient-phone"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => onPhoneChange(e.target.value)}
              placeholder="9911 2233"
              className="h-12 rounded-xl text-base"
            />
          </div>
        </div>
      </Step>
    </div>
  );
}