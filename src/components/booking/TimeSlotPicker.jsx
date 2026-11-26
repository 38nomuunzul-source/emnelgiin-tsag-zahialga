import React from "react";
import { TIME_SLOTS } from "@/lib/booking";
import { cn } from "@/lib/utils";

export default function TimeSlotPicker({ takenSlots = [], value, onChange }) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {TIME_SLOTS.map((slot) => {
          const taken = takenSlots.includes(slot);
          const selected = value === slot;
          return (
            <button
              key={slot}
              type="button"
              disabled={taken}
              onClick={() => onChange(slot)}
              className={cn(
                "h-11 rounded-xl border text-sm font-medium transition-all duration-200",
                taken && "cursor-not-allowed border-border/50 bg-muted/60 text-muted-foreground/70 line-through",
                !taken && !selected && "border-border bg-background text-foreground hover:border-primary/40 hover:bg-primary/5",
                selected && "border-primary bg-primary text-primary-foreground shadow-sm"
              )}
            >
              {slot}
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-primary/30 bg-primary/10" />
          Сул цаг
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          Захиалагдсан
        </span>
      </div>
    </div>
  );
}