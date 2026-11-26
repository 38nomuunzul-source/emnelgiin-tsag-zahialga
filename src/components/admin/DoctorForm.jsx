import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const EMPTY = { name: "", specialty: "", room: "", phone: "" };

export default function DoctorForm({ onSubmit, saving, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;

    const missing = !form.name.trim()
      ? "Эмчийн нэрийг оруулна уу."
      : !form.specialty.trim()
        ? "Мэргэшлийг оруулна уу."
        : "";
    if (missing) {
      setError(missing);
      return;
    }

    setError("");
    const ok = await onSubmit({
      name: form.name.trim(),
      specialty: form.specialty.trim(),
      room: form.room.trim(),
      phone: form.phone.trim(),
    });
    if (ok) setForm(EMPTY);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="doc-name">Нэр</Label>
        <Input
          id="doc-name"
          value={form.name}
          onChange={set("name")}
          placeholder="Д. Энхжаргал"
          className="h-11 rounded-xl"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="doc-specialty">Мэргэшил</Label>
        <Input
          id="doc-specialty"
          value={form.specialty}
          onChange={set("specialty")}
          placeholder="Дотор"
          className="h-11 rounded-xl"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="doc-room">Кабинет</Label>
          <Input
            id="doc-room"
            value={form.room}
            onChange={set("room")}
            placeholder="106"
            className="h-11 rounded-xl"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="doc-phone">Утас</Label>
          <Input
            id="doc-phone"
            value={form.phone}
            onChange={set("phone")}
            placeholder="7011 2288"
            className="h-11 rounded-xl"
          />
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex gap-3 pt-1">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="h-11 flex-1 rounded-xl font-heading text-sm font-semibold"
        >
          Болих
        </Button>
        <Button type="submit" disabled={saving} className="h-11 flex-1 rounded-xl font-heading text-sm font-semibold">
          {saving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Хадгалж байна...
            </>
          ) : (
            "Хадгалах"
          )}
        </Button>
      </div>
    </form>
  );
}

