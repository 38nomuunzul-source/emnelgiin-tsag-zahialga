import React from "react";
import { cn } from "@/lib/utils";
import { STATUS } from "@/lib/booking";

export default function StatusBadge({ status }) {
  const config = STATUS[status] || { label: status, className: "bg-muted text-muted-foreground border-border" };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
        config.className
      )}
    >
      {config.label}
    </span>
  );
}