import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface FocusGroup {
  focusedKey: string | null;
  focus: (key: string) => void;
  clear: () => void;
}

const FocusContext = createContext<FocusGroup | null>(null);

/**
 * Scopes the focus-on-hover "pop": cards inside one provider treat each other
 * as siblings, so hovering one dims the rest. One provider per section.
 */
export function FocusProvider({ children }: { children: ReactNode }) {
  const [focusedKey, setFocusedKey] = useState<string | null>(null);
  const value = useMemo<FocusGroup>(
    () => ({
      focusedKey,
      focus: (key: string) => setFocusedKey(key),
      clear: () => setFocusedKey(null),
    }),
    [focusedKey],
  );
  return <FocusContext.Provider value={value}>{children}</FocusContext.Provider>;
}

export const useFocusGroup = () => useContext(FocusContext);
