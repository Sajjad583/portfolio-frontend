"use client";

import { usePathname } from "next/navigation";
import Loader from "./Loader";

/** Mounts a fresh <Loader/> for every route, so it shows on the first load and on every navigation. */
export default function RouteLoader() {
  const pathname = usePathname();
  return <Loader key={pathname} />;
}
