import React from "react";
import { CalendarX, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import StatusBadge from "@/components/admin/StatusBadge";
import { formatDateMn } from "@/lib/booking";

function Actions({ appointment, onStatusChange, busy }) {
  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        variant={appointment.status === "confirmed" ? "secondary" : "default"}
        disabled={busy || appointment.status === "confirmed"}
        onClick={() => onStatusChange(appointment, "confirmed")}
        className="rounded-full"
      >
        <Check className="mr-1 h-3.5 w-3.5" />
        Батлах
      </Button>
      <Button
        size="sm"
        variant="outline"
        disabled={busy || appointment.status === "cancelled"}
        onClick={() => onStatusChange(appointment, "cancelled")}
        className="rounded-full text-destructive hover:text-destructive"
      >
        <X className="mr-1 h-3.5 w-3.5" />
        Цуцлах
      </Button>
    </div>
  );
}

export default function AppointmentsTable({ appointments = [], onStatusChange, busyId }) {
  if (!appointments.length) {
    return (
      <div className="rounded-3xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
        <CalendarX className="mx-auto h-8 w-8 text-muted-foreground/60" />
        <p className="mt-3 font-heading font-semibold text-foreground">Одоогоор захиалга байхгүй</p>
        <p className="mt-1 text-sm text-muted-foreground">Шинэ захиалга ирмэгц энд харагдана.</p>
      </div>
    );
  }

  return (
    <>
      <div className="hidden overflow-hidden rounded-3xl border border-border/70 bg-card md:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead>Огноо, цаг</TableHead>
              <TableHead>Үйлчлүүлэгч</TableHead>
              <TableHead>Эмч</TableHead>
              <TableHead>Төлөв</TableHead>
              <TableHead className="text-right">Үйлдэл</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments.map((a) => (
              <TableRow key={a.id}>
                <TableCell>
                  <div className="font-medium text-foreground">{formatDateMn(a.date)}</div>
                  <div className="text-sm text-muted-foreground">{a.time}</div>
                </TableCell>
                <TableCell>
                  <div className="font-medium text-foreground">{a.patient_name}</div>
                  <div className="text-sm text-muted-foreground">{a.phone}</div>
                </TableCell>
                <TableCell>
                  <div className="font-medium text-foreground">{a.doctor_name}</div>
                  <div className="text-sm text-muted-foreground">{a.specialty}</div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={a.status} />
                </TableCell>
                <TableCell>
                  <div className="flex justify-end">
                    <Actions appointment={a} onStatusChange={onStatusChange} busy={busyId === a.id} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="space-y-3 md:hidden">
        {appointments.map((a) => (
          <div key={a.id} className="rounded-3xl border border-border/70 bg-card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-heading font-semibold text-foreground">{a.patient_name}</p>
                <p className="text-sm text-muted-foreground">{a.phone}</p>
              </div>
              <StatusBadge status={a.status} />
            </div>
            <div className="mt-4 space-y-1 text-sm text-muted-foreground">
              <p>{formatDateMn(a.date)} · {a.time}</p>
              <p>{a.doctor_name} · {a.specialty}</p>
            </div>
            <div className="mt-4">
              <Actions appointment={a} onStatusChange={onStatusChange} busy={busyId === a.id} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}