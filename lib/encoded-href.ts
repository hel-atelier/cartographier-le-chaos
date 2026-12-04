import { useSyncExternalStore } from 'react';

const noSubscribe = () => () => {};

export function useDecodedHref(encoded: string | undefined, fallback: string): string {
  return useSyncExternalStore(
    noSubscribe,
    () => (encoded ? atob(encoded) : fallback),
    () => fallback,
  );
}
