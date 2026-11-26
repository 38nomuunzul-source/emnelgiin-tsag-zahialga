import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets } from 'base44:runtime';
import { verifyAdminToken } from '../../shared/adminToken.ts';

const ALLOWED_STATUS = ['pending', 'confirmed', 'cancelled'];

function normalizePhone(value: unknown): string {
  return String(value || '').replace(/[^0-9]/g, '');
}

async function isAdmin(body: any): Promise<boolean> {
  const secret = secrets.get('ADMIN_PASSWORD');
  if (!secret) return false;
  return await verifyAdminToken(secret, String(body?.token || ''));
}

// Захиалгын жагсаалт авах, өөрийн захиалгыг хайх, төлөв (батлах / цуцлах) солих
export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const action = String(body?.action || 'list');

    // Тухайн утасны дугаараар хийсэн захиалгууд (нийтийн хайлт)
    if (action === 'listByPhone') {
      const digits = normalizePhone(body?.phone);
      if (digits.length < 6) {
        return Response.json({ ok: false, error: 'Утасны дугаараа зөв оруулна уу.' }, { status: 400 });
      }

      const page = await base44.asServiceRole.entities.Appointment.filter({}, { limit: 500 });
      const appointments = page.items
        .filter((a: any) => normalizePhone(a.phone) === digits)
        .sort((a: any, b: any) => {
          if (a.date === b.date) return String(b.time).localeCompare(String(a.time));
          return String(b.date).localeCompare(String(a.date));
        })
        .slice(0, 20)
        .map((a: any) => ({
          id: a.id,
          doctor_name: a.doctor_name,
          specialty: a.specialty,
          patient_name: a.patient_name,
          date: a.date,
          time: a.time,
          status: a.status,
        }));

      return Response.json({ ok: true, appointments });
    }

    // Цаг сонгох үед авах завгүй цагууд — зөвхөн цаг
    if (action === 'list') {
      const query: any = {};
      if (body?.doctor_id) query.doctor_id = String(body.doctor_id);
      if (body?.date) query.date = String(body.date);
      if (body?.status && ALLOWED_STATUS.includes(body.status)) query.status = String(body.status);
      if (body?.active_only) query.status = { $ne: 'cancelled' };

      const page = await base44.asServiceRole.entities.Appointment.filter(query, {
        sort: '-date',
        limit: 200,
      });

      const appointments = [...page.items].sort((a: any, b: any) => {
        if (a.date === b.date) return String(b.time).localeCompare(String(a.time));
        return String(b.date).localeCompare(String(a.date));
      });

      return Response.json({ ok: true, appointments });
    }

    if (action === 'setStatus') {
      if (!(await isAdmin(body))) {
        return Response.json({ ok: false, error: 'Админ эрх шаардлагатай.' }, { status: 401 });
      }

      const id = String(body?.id || '');
      const status = String(body?.status || '');
      if (!id || !ALLOWED_STATUS.includes(status)) {
        return Response.json({ ok: false, error: 'Төлөв буруу байна.' });
      }
      const appointment = await base44.asServiceRole.entities.Appointment.update(id, { status });
      return Response.json({ ok: true, appointment });
    }

    return Response.json({ ok: false, error: 'Үйлдэл буруу байна.' });
  } catch (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
}