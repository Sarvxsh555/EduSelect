"use client";

import { useEffect, useState } from "react";

export function useLocalStorage(key: string, initialValue: string[]) {
  const [value, setValue] = useState<string[]>(initialValue);

  useEffect(() => {
    const storedValue = window.localStorage.getItem(key);
    if (storedValue) {
      setValue(JSON.parse(storedValue) as string[]);
    }
  }, [key]);

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
