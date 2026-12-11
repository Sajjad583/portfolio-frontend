import type { DetailErrors, Details } from "./types";

/** Step 3 validation, same rules and messages as the static site. */
export function validateDetails(d: Details): { ok: boolean; errors: DetailErrors } {
  const n = d.name.trim(),
    e = d.email.trim(),
    m = d.msg.trim();
  const errors: DetailErrors = {
    name: n.length < 2 ? "Please add your name." : "",
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) ? "Please add a valid email address." : "",
    msg: m.length < 10 ? "A sentence or two about the project helps me prepare." : "",
  };
  return { ok: !errors.name && !errors.email && !errors.msg, errors };
}

export const NO_ERRORS: DetailErrors = { name: "", email: "", msg: "" };
