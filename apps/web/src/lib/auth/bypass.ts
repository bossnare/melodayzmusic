// TEMPORARY: lets you work on the app UI (dashboard, shell, player) without logging in.
// ON by default; set NEXT_PUBLIC_AUTH_BYPASS=false to enforce the old guard again.
// To be removed when Supabase Auth replaces the whole auth layer.
export const AUTH_BYPASS = process.env.NEXT_PUBLIC_AUTH_BYPASS !== "false";
