// Цаг захиалгын нийтлэг тогтмол утгууд

// Ажлын цаг: 09:00 - 17:30, 30 минутын завсартай
export const TIME_SLOTS = Array.from({ length: 18 }, (_, i) => {
  const minutes = 9 * 60 + i * 30;
  const hh = String(Math.floor(minutes / 60)).padStart(2, "0");
  const mm = String(minutes % 60).padStart(2, "0");
  return `${hh}:${mm}`;
});

export const STATUS = {
  pending: { label: "Хүлээгдэж буй", className: "bg-amber-50 text-amber-700 border-amber-200" },
  confirmed: { label: "Баталгаажсан", className: "bg-primary/10 text-primary border-primary/20" },
  cancelled: { label: "Цуцлагдсан", className: "bg-muted text-muted-foreground border-border" },
};

const WEEKDAYS = ["Ням", "Даваа", "Мягмар", "Лхагва", "Пүрэв", "Баасан", "Бямба"];

// "2026-10-20" -> "2026 оны 10-р сарын 20, Мягмар"
export function formatDateMn(dateStr) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  const weekday = WEEKDAYS[new Date(y, m - 1, d).getDay()];
  return `${y} оны ${m}-р сарын ${d}, ${weekday}`;
}

// Өнөөдрийн огноо локал цагаар: "YYYY-MM-DD"
export function todayString() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

// Өнгөрсөн огноо эсэх
export function isPastDate(dateStr) {
  return !!dateStr && dateStr < todayString();
}