import { secrets } from 'base44:runtime';
import { createAdminToken, verifyAdminToken } from '../../shared/adminToken.ts';

// Админ хэсэгт нэвтрэх: нууц үгийг сервер дээр шалгаж, түр токен олгоно
export default async function (req: Request): Promise<Response> {
  try {
    const body = await req.json().catch(() => ({}));
    const action = String(body?.action || 'login');
    const secret = secrets.get('ADMIN_PASSWORD');

    if (!secret) {
      return Response.json(
        { ok: false, error: 'Админ нууц үг тохируулаагүй байна. Тохиргооны Secrets хэсэгт ADMIN_PASSWORD-ийг оруулна уу.' },
        { status: 500 }
      );
    }

    if (action === 'login') {
      const password = String(body?.password || '');
      if (!password) {
        return Response.json({ ok: false, error: 'Нууц үгээ оруулна уу.' }, { status: 400 });
      }
      if (password !== secret) {
        return Response.json({ ok: false, error: 'Нууц үг буруу байна.' }, { status: 401 });
      }
      const token = await createAdminToken(secret);
      return Response.json({ ok: true, token });
    }

    if (action === 'verify') {
      const ok = await verifyAdminToken(secret, String(body?.token || ''));
      return Response.json({ ok });
    }

    return Response.json({ ok: false, error: 'Үйлдэл буруу байна.' }, { status: 400 });
  } catch (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
}