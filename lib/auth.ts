import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "maju_admin";

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("hex");
}

function tokenFor(password: string) {
  return sign(password, password);
}

export async function isAdmin(): Promise<boolean> {
  // cookies() va primero para que la ruta sea siempre dinámica, aun sin contraseña.
  const store = await cookies();
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  const cookie = store.get(COOKIE_NAME);
  if (!cookie?.value) return false;

  const expected = tokenFor(password);
  const actual = Buffer.from(cookie.value);
  const expectedBuf = Buffer.from(expected);
  if (actual.length !== expectedBuf.length) return false;
  return timingSafeEqual(actual, expectedBuf);
}

export async function login(password: string): Promise<boolean> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;

  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;

  const store = await cookies();
  store.set(COOKIE_NAME, tokenFor(password), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return true;
}

export async function logout() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}
