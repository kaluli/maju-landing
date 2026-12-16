import { login } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const password = typeof body?.password === "string" ? body.password : "";
  const ok = await login(password);
  if (!ok) {
    return Response.json({ ok: false }, { status: 401 });
  }
  return Response.json({ ok: true });
}
