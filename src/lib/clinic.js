// Эмнэлгийн холбоо барих мэдээлэл (нэг газраас удирдана)

export const CLINIC = {
  name: "Эрүүл Энх",
  subtitle: "Эмнэлгийн төв",
  phone: "7700 1122",
  email: "info@eruulenkh.mn",
  address: "Улаанбаатар хот, Сүхбаатар дүүрэг, 1-р хороо, Энхтайваны өргөн чөлөө 12",
  hours: "Даваа–Бямба · 09:00–18:00",
};

export const CLINIC_PHONE_HREF = `tel:${CLINIC.phone.replace(/[^0-9+]/g, "")}`;
export const CLINIC_EMAIL_HREF = `mailto:${CLINIC.email}`;
export const CLINIC_MAP_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  CLINIC.address
)}`;