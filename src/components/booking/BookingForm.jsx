import React, { useCallback, useEffect, useState } from "react";
import { AlertCircle, CalendarCheck, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import BookingFields from "@/components/booking/BookingFields";
import BookingSummary from "@/components/booking/BookingSummary";
import { formatDateMn } from "@/lib/booking";

export default function BookingForm({ onBooked }) {
  const { toast } = useToast();

  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [takenSlots, setTakenSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await base44.functions.invoke("getDoctors", {});
        if (active) setDoctors(res.data?.doctors || []);
      } catch (e) {
        if (active) setError("Эмч нарын мэдээлэл ачаалахад алдаа гарлаа.");
      } finally {
        if (active) setLoadingDoctors(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const loadTakenSlots = useCallback(async () => {
    if (!doctorId || !date) {
      setTakenSlots([]);
      return;
    }
    setLoadingSlots(true);
    try {
      const res = await base44.functions.invoke("manageAppointments", {
        action: "list",
        doctor_id: doctorId,
        date,
        active_only: true,
      });
      setTakenSlots((res.data?.appointments || []).map((a) => a.time));
    } catch (e) {
      setTakenSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  }, [doctorId, date]);

  useEffect(() => {
    loadTakenSlots();
  }, [loadTakenSlots]);

  useEffect(() => {
    setTime("");
  }, [doctorId, date]);

  const selectedDoctor = doctors.find((d) => d.id === doctorId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const missing = !doctorId
      ? "Эмчээ сонгоно уу."
      : !date
        ? "Өдрөө сонгоно уу."
        : !time
          ? "Цагаа сонгоно уу."
          : patientName.trim().length < 2
            ? "Нэрээ бүтэн бичнэ үү."
            : phone.trim().length < 6
              ? "Утасны дугаараа зөв оруулна уу."
              : "";
    if (missing) {
      setError(missing);
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const res = await base44.functions.invoke("bookAppointment", {
        doctor_id: doctorId,
        patient_name: patientName.trim(),
        phone: phone.trim(),
        date,
        time,
      });
      const data = res.data || {};
      if (data.ok) {
        toast({
          title: "Цаг амжилттай захиалагдлаа",
          description: `${data.appointment.doctor_name} · ${formatDateMn(date)} · ${time}`,
        });
        onBooked(data.appointment);
      } else {
        setError(data.error || "Захиалга хийхэд алдаа гарлаа.");
        loadTakenSlots();
      }
    } catch (err) {
      setError("Сервертэй холбогдоход алдаа гарлаа. Дахин оролдоно уу.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="rounded-3xl border border-border/70 bg-card p-6 shadow-[0_30px_80px_-50px_rgba(9,58,58,0.45)] sm:p-8">
        <BookingFields
          doctors={doctors}
          loadingDoctors={loadingDoctors}
          doctorId={doctorId}
          onDoctorChange={setDoctorId}
          date={date}
          onDateChange={setDate}
          time={time}
          onTimeChange={setTime}
          takenSlots={takenSlots}
          loadingSlots={loadingSlots}
          patientName={patientName}
          onNameChange={setPatientName}
          phone={phone}
          onPhoneChange={setPhone}
        />

        {error && (
          <div className="mt-6 flex items-start gap-2 rounded-2xl border border-destructive/25 bg-destructive/5 p-4 text-sm text-destructive">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <Button
          type="submit"
          disabled={submitting}
          className="mt-6 h-12 w-full rounded-xl font-heading text-base font-semibold"
        >
          {submitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Захиалж байна...
            </>
          ) : (
            <>
              <CalendarCheck className="mr-2 h-4 w-4" />
              Цаг захиалах
            </>
          )}
        </Button>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Захиалга илгээсний дараа бид таны утсаар баталгаажуулна.
        </p>
      </div>

      <BookingSummary doctor={selectedDoctor} date={date} time={time} patientName={patientName} />
    </form>
  );
}