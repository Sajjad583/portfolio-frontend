/** The live backend. Used when neither API_URL nor NEXT_PUBLIC_API_URL is set (e.g. on Vercel with no env vars). */
export const DEFAULT_API_URL = "https://portfolio-backend-five-kappa.vercel.app";

/** Backend base URL, no trailing slash: API_URL / NEXT_PUBLIC_API_URL if set, otherwise the live backend. */
export function apiBase(): string {
  return (process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL).replace(/\/+$/, "");
}
