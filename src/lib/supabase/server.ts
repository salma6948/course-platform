import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

const SUPABASE_COOKIE_PREFIXES = [
  "sb-",
  "supabase-auth-token",
];

function readAllCookiesAsList() {
  const store = cookies();

  // Next cookie store always has `.get(name)`
  // but may not have `.getAll()`
  const all = (store as any).getAll?.();
  if (Array.isArray(all)) return all;

  // Fallback: try to reconstruct by scanning common Supabase cookie names.
  // Supabase cookies usually start with "sb-".
  // We can’t enumerate without getAll(), so we return an empty list
  // and rely on middleware for session refresh where req.cookies.getAll() exists.
  return [];
}

export function supabaseServer() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          // Safe: won't crash even if getAll isn't supported
          return readAllCookiesAsList();
        },
        setAll() {
          // no-op in Server Components; middleware handles updates
        },
      },
    }
  );
}