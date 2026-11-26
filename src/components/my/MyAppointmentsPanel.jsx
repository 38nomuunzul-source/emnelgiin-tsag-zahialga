import React, { useState } from "react";
import { CalendarSearch, Loader2, Phone, Search } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import StatusBadge from "@/components/admin/StatusBadge";
import { formatDateMn } from "@/lib/booking";

export default function MyAppointmentsPanel() {
  const [phone, setPhone] = useState("");
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    if (loading) return;

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 6) {
      setError("Утасны дугаараа зөв оруулна уу.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const res = await base44.functions.invoke("manageAppointments", {
        action: "listByPhone",
        phone,
      });
      if (res.data?.ok) {
        setAppointments(res.data.appointments || []);
        setSearched(true);
      } else {
        setError(res.data?.error || "Хайхад алдаа гарлаа.");
      }
    } catch (err) {
      setError("Сервертэй холбогдоход алдаа гарлаа. Дахин оролдоно уу.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSearch}
        className="rounded-3xl border border-border/70 bg-card p-6 shadow-[0_30px_80px_-50px_rgba(9,58,58,0.45)] sm:p-8"
      >
        <div className="space-y-2">
          <Label htmlFor="my-phone">Цаг захиалахдаа үлдээсэн утасны дугаар</Label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              id="my-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="7011 2233"
              inputMode="tel"
              className="h-12 flex-1 rounded-xl"
            />
            <Button
              type="submit"
              disabled={loading}
              className="h-12 rounded-xl px-6 font-heading text-sm font-semibold"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Хайж байна...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Хайх
                </>
              )}
            </Button>
          </div>
        </div>

        {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
        <p className="mt-3 text-xs text-muted-foreground">
          Зөвхөн энэ дугаараар хийсэн захиалгууд харагдана.
        </p>
      </form>

      {loading && (
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-3xl" />
          ))}
        </div>
      )}

      {!loading && searched && appointments.length === 0 && (
        <div className="rounded-3xl border border-dashed border-border bg-card/60 px-6 py-14 text-center">
          <CalendarSearch className="mx-auto h-8 w-8 text-muted-foreground/60" />
          <p className="mt-3 font-heading font-semibold text-foreground">Энэ дугаараар захиалга олдсонгүй</p>
          <p className="mt-1 text-sm text-muted-foreground">Дугаараа шалгаад дахин оролдоно уу.</p>
        </div>
      )}

      {!loading && appointments.length > 0 && (
        <div className="space-y-3">
          {appointments.map((a) => (
            <div
              key={a.id}
              className="flex flex-wrap items-start justify-between gap-4 rounded-3xl border border-border/70 bg-card p-5"
            >
              <div>
                <p className="font-heading text-base font-bold text-foreground">
                  {formatDateMn(a.date)} · {a.time}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {a.doctor_name}
                  {a.specialty ? ` · ${a.specialty}` : ""}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Phone className="h-3.5 w-3.5" />
                  {a.patient_name}
                </p>
              </div>
              <StatusBadge status={a.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}