import { base44 } from "@/api/base44Client";

const KEY = "eruul_admin_token";

export function getAdminToken() {
  return sessionStorage.getItem(KEY) || "";
}

export function setAdminToken(token) {
  sessionStorage.setItem(KEY, token);
}

export function clearAdminToken() {
  sessionStorage.removeItem(KEY);
}

// Токен хүчинтэй эсэхийг сервер дээр шалгана
export async function checkAdminToken() {
  const token = getAdminToken();
  if (!token) return false;
  try {
    const res = await base44.functions.invoke("adminAuth", { action: "verify", token });
    if (res.data?.ok) return true;
  } catch (e) {
    // алдаа гарвал доор токеныг цэвэрлэнэ
  }
  clearAdminToken();
  return false;
}