"use client";

import { useEffect, useState } from "react";

/** The rotating role in the hero (#rot): fades out, swaps the word, fades back in every 2.6s. */
export default function RoleRotator({ roles }: { roles: readonly string[] }) {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (roles.length < 2 || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let swap = 0;
    const iv = window.setInterval(() => {
      setOut(true);
      swap = window.setTimeout(() => {
        setI((n) => (n + 1) % roles.length);
        setOut(false);
      }, 300);
    }, 2600);
    return () => {
      clearInterval(iv);
      clearTimeout(swap);
    };
  }, [roles]);

  return (
    <span className={out ? "rot out" : "rot"} id="rot">
      {roles[i]}
    </span>
  );
}
