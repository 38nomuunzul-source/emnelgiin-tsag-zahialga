import React, { useCallback, useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ClipboardList, LogOut } from "lucide-react";
import { base44 } from "@/api/base44Client";
import SiteHeader from "@/components/SiteHeader";
import AppointmentsTable from "@/components/admin/AppointmentsTable";
import DoctorsManager from "@/components/admin/DoctorsManager";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/use-toast";
import { checkAdminToken, clearAdminToken, getAdminToken } from "@/lib/adminSession";
import { formatDateMn } from "@/lib/booking";

export default function AdminAppointments() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [authState, setAuthState] = useState("checking");
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    let active = true;
    checkAdminToken().then((ok) => {
      if (active) setAuthState(ok ? "in" : "out");
    });
    return () => {
      active = false;
    };
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await base44.functions.invoke("manageAppointments", { action: "list" });
      setAppointments(res.data?.appointments || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authState === "in") load();
  }, [authState, load]);

  const handleStatusChange = async (appointment, status) => {
    setBusyId(appointment.id);
    try {
      const res = await base44.functions.invoke("manageAppointments", {
        action: "setStatus",
        id: appointment.id,
        status,
        token: getAdminToken(),
      });
      if (res.data?.appointment) {
        setAppointments((prev) => prev.map((a) => (a.id === appointment.id ? res.data.appointment : a)));
        toast({
          title: status === "confirmed" ? "Захиалга батлагдлаа" : "Захиалга цуцлагдлаа",
          description: `${appointment.patient_name} · ${formatDateMn(appointment.date)} ${appointment.time}`,
        });
      } else {
        toast({ title: "Алдаа гарлаа", description: res.data?.error, variant: "destructive" });
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleLogout = () => {
    clearAdminToken();
    navigate("/admin/login", { replace: true });
  };

  if (authState === "checking") {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
      </div>
    );
  }

  if (authState === "out") {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[320px] bg-gradient-to-b from-accent/60 via-background to-background" />

      <div className="relative">
        <SiteHeader />

        <section className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary">
                <ClipboardList className="h-3.5 w-3.5" />
                Админ хэсэг
              </span>
              <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Захиалгын жагсаалт
              </h1>
              <p className="mt-3 max-w-xl text-base text-muted-foreground">
                Ирсэн захиалгыг шалгаад батлах эсвэл цуцлах боломжтой.
              </p>
            </div>
            <Button variant="outline" onClick={handleLogout} className="h-10 rounded-xl font-heading text-sm">
              <LogOut className="mr-1.5 h-4 w-4" />
              Гарах
            </Button>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-20 w-full rounded-3xl" />
              ))}
            </div>
          ) : (
            <AppointmentsTable
              appointments={appointments}
              onStatusChange={handleStatusChange}
              busyId={busyId}
            />
          )}
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <DoctorsManager />
        </section>
      </div>
    </div>
  );
}