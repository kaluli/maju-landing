import { isAdmin } from "@/lib/auth";
import { createObra, listObras } from "@/lib/obras-db";
import { ObraInput } from "@/lib/obras";
import { resolverImagen } from "@/lib/pixieset";

export async function GET() {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    const obras = await listObras();
    return Response.json(obras);
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Error" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  const body = (await request.json().catch(() => null)) as ObraInput | null;
  if (!body) {
    return Response.json({ error: "Cuerpo inválido" }, { status: 400 });
  }
  try {
    body.imagen = await resolverImagen(body.imagen ?? "");
    const obra = await createObra(body);
    return Response.json(obra, { status: 201 });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Error" },
      { status: 500 },
    );
  }
}
