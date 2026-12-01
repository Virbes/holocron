export function withSearch(path: string, data?: Record<string, unknown>) {
  const [pathname, existing] = path.split("?");
  const params = new URLSearchParams(existing ?? "");
  if (data) {
    for (const [key, value] of Object.entries(data)) {
      if (value != null && value !== "") params.set(key, String(value));
      else params.delete(key);
    }
  }
  const search = params.toString();
  return search ? `${pathname}?${search}` : pathname;
}
