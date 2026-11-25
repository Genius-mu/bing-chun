"use client";

import { useEffect, useState } from "react";

// The cart lives in localStorage, so wait for the browser before showing it.
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
