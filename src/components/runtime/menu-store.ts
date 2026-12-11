import { useSyncExternalStore } from "react";

/* Open state of the full-screen menu (#mnu), shared by the header button and <SiteMenu/>. */
let open = false;
const subscribers = new Set<() => void>();
const emit = () => subscribers.forEach((fn) => fn());

export function isMenuOpen(): boolean {
  return open;
}

export function openMenu() {
  if (open) return;
  open = true;
  document.documentElement.style.overflow = "hidden";
  emit();
}

/** `back` returns focus to the Menu button (false when closing because a link was followed). */
export function closeMenu(back = true) {
  if (!open) return;
  open = false;
  document.documentElement.style.overflow = "";
  emit();
  if (back) document.querySelector<HTMLElement>(".mbtn")?.focus({ preventScroll: true });
}

function subscribe(fn: () => void) {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

export function useMenuOpen(): boolean {
  return useSyncExternalStore(subscribe, isMenuOpen, () => false);
}
