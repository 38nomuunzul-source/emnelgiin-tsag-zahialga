import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, Loader2, LockKeyhole } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SiteHeader from "@/components/SiteHeader";
import { checkAdminToken, setAdminToken } from "@/lib/adminSession";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    checkAdminToken().then((ok) => {
      if (active && ok) navigate("/admin", { replace: true });
    });
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!password.trim()) {
      setError("Нууц үгээ оруулна уу.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const res = await base44.functions.invoke("adminAuth", { action: "login", password });
      if (res.data?.ok && res.data.token) {
        setAdminToken(res.data.token);
        navigate("/admin", { replace: true });
      } else {
        setError(res.data?.error || "Нэвтрэх боломжгүй байна.");
      }
    } catch (err) {
      setError(err?.response?.data?.error || "Сервертэй холбогдоход алдаа гарлаа.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-gradient-to-b from-accent/70 via-background to-background" />

      <div className="relative">
        <SiteHeader />

        <div className="mx-auto flex max-w-md flex-col px-5 py-16 sm:px-8 sm:py-24">
          <div className="rounded-3xl border border-border/70 bg-card p-6 shadow-[0_30px_80px_-50px_rgba(9,58,58,0.45)] sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <LockKeyhole className="h-5 w-5" />
            </span>
            <h1 className="mt-5 font-heading text-2xl font-extrabold tracking-tight text-foreground">
              Админ нэвтрэх
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Захиалгын жагсаалт болон эмч нарын мэдээллийг удирдахын тулд нууц үгээ оруулна уу.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-password">Нууц үг</Label>
                <Input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="h-11 rounded-xl"
                />
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-2xl border border-destructive/25 bg-destructive/5 p-3 text-sm text-destructive">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <Button
                type="submit"
                disabled={submitting}
                className="h-11 w-full rounded-xl font-heading text-sm font-semibold"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Шалгаж байна...
                  </>
                ) : (
                  "Нэвтрэх"
                )}
              </Button>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            <Link to="/" className="font-medium text-primary hover:underline">
              Цаг захиалах хуудас руу буцах
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}