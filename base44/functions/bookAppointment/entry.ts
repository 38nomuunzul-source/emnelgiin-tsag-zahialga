import { createClientFromRequest } from 'npm:@base44/sdk@0.8.52';

// Цаг захиалгын хуудсанд харагдах идэвхтэй эмч нарын жагсаалт
export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const page = await base44.asServiceRole.entities.Doctor.filter(
      { active: true },
      { sort: 'name', limit: 50, fields: ['name', 'specialty', 'room', 'phone'] }
    );
    return Response.json({ doctors: page.items });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}