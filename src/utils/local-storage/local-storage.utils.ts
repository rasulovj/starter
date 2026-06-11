export function getLocalStorage<T = unknown>(key: string): T | null {
  try {
    const item = localStorage.getItem(key);

    if (!item) return null;

    return JSON.parse(item) as T;
  } catch {
    return null;
  }
}

export function setLocalStorage(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function removeLocalStorage(key: string): void {
  localStorage.removeItem(key);
}

export function clearLocalStorage(): void {
  localStorage.clear();
}
