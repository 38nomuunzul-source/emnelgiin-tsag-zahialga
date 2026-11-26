import React, { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import DoctorForm from "@/components/admin/DoctorForm";
import DoctorList from "@/components/admin/DoctorList";

export default function DoctorsManager() {
  const { toast } = useToast();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const items = await base44.entities.Doctor.list("-created_date");
      setDoctors(items);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (data) => {
    setSaving(true);
    try {
      const created = await base44.entities.Doctor.create({ ...data, active: true });
      setDoctors((prev) => [created, ...prev]);
      setOpen(false);
      toast({ title: "Эмч нэмэгдлээ", description: `${data.name} · ${data.specialty}` });
      return true;
    } catch (e) {
      toast({ title: "Алдаа гарлаа", description: "Эмч нэмэхэд алдаа гарлаа.", variant: "destructive" });
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (doctor, active) => {
    setDoctors((prev) => prev.map((d) => (d.id === doctor.id ? { ...d, active } : d)));
    try {
      await base44.entities.Doctor.update(doctor.id, { active });
    } catch (e) {
      setDoctors((prev) => prev.map((d) => (d.id === doctor.id ? { ...d, active: !active } : d)));
      toast({ title: "Алдаа гарлаа", description: "Төлөв өөрчлөхөд алдаа гарлаа.", variant: "destructive" });
    }
  };

  return (
    <div className="rounded-3xl border border-border/70 bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-bold text-foreground">Эмч нар</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Идэвхтэй эмч нар цаг захиалгын хуудсанд харагдана.
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="h-10 rounded-xl font-heading text-sm font-semibold">
              <Plus className="mr-1.5 h-4 w-4" />
              Эмч нэмэх
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="font-heading">Шинэ эмч нэмэх</DialogTitle>
              <DialogDescription>
                Эмчийн мэдээллийг бөглөөд хадгална уу.
              </DialogDescription>
            </DialogHeader>
            <DoctorForm onSubmit={handleCreate} saving={saving} onCancel={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="mt-5">
        <DoctorList doctors={doctors} loading={loading} onToggleActive={handleToggleActive} />
      </div>
    </div>
  );
}