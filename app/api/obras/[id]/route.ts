import { isAdmin } from "@/lib/auth";
import { deleteObra, updateObra } from "@/lib/obras-db";
import { ObraInput } from "@/lib/obras";
import { resolverImagen } from "@/lib/pixieset";

export async function PUT(
  request: Request,
  ctx: RouteContext<"/api/obras/[id]">,
) {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  const { id } = await ctx.params;
  const body = (await request.json().catch(() => null)) as ObraInput | null;
  if (!body) {
    return Response.json({ error: "Cuerpo inválido" }, { status: 400 });
  }
  try {
    body.imagen = await resolverImagen(body.imagen ?? "");
    const obra = await updateObra(id, body);
    return Response.json(obra);
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  ctx: RouteContext<"/api/obras/[id]">,
) {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  const { id } = await ctx.params;
  try {
    await deleteObra(id);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Error" },
      { status: 500 },
    );
  }
}
