const STORAGE_KEY = "odeebah_store";

interface PersistedState {
  cart?: { items: { productId: string; name: string; image: string; price: number; size: string; color: string; quantity: number }[] };
  wishlist?: { items: string[] };
}

export function loadState(): PersistedState | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return undefined;
    return JSON.parse(serialized) as PersistedState;
  } catch {
    return undefined;
  }
}

export function saveState(state: PersistedState): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // ignore write errors
  }
}
