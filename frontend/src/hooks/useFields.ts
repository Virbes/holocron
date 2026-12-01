import { useState } from "react";

type Done = {
  onSuccess?: () => void;
  onError?: () => void;
  onFinish?: () => void;
};

function isDone(value: unknown): value is Done {
  return typeof value === "object" && value !== null && ("onSuccess" in value || "onFinish" in value || "onError" in value);
}

export function useFields<T extends Record<string, unknown>>(initial: T) {
  const [data, setDataState] = useState(initial);
  const [recentlySuccessful, setRecentlySuccessful] = useState(false);
  const errors: Record<string, string> = {};

  function setData(key: string | T | ((current: T) => T), value?: unknown) {
    if (typeof key === "function") {
      setDataState((current) => key(current));
      return;
    }
    if (typeof key === "object" && key !== null) {
      setDataState(key);
      return;
    }
    setDataState((current) => ({ ...current, [key]: value }));
  }

  function reset(...fields: string[]) {
    setDataState((current) => {
      if (fields.length === 0) return initial;
      const next = { ...current };
      for (const field of fields) {
        if (field in initial) next[field as keyof T] = initial[field as keyof T];
      }
      return next;
    });
  }

  function finish(first?: unknown, second?: Done) {
    const options = isDone(second) ? second : isDone(first) ? first : undefined;
    options?.onFinish?.();
    options?.onSuccess?.();
    setRecentlySuccessful(true);
    window.setTimeout(() => setRecentlySuccessful(false), 2000);
  }

  return {
    data,
    setData,
    errors,
    processing: false,
    recentlySuccessful,
    reset,
    clearErrors() {},
    post: finish,
    put: finish,
    patch: finish,
    delete: finish,
  };
}
