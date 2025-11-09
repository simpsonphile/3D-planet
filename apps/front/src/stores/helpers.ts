import { create, type StoreApi } from "zustand";

// Helper to do deep diff between two objects
function deepDiff<T extends object>(prev: T, curr: T): Partial<T> {
  const changed: Partial<T> = {};

  for (const key in curr) {
    const prevValue = prev[key];
    const currValue = curr[key];

    if (prevValue === currValue) continue;

    // If both are objects, recurse
    if (
      prevValue &&
      currValue &&
      typeof prevValue === "object" &&
      typeof currValue === "object" &&
      !Array.isArray(prevValue) &&
      !Array.isArray(currValue)
    ) {
      const nested = deepDiff(prevValue, currValue);
      if (Object.keys(nested).length > 0) {
        changed[key] = nested as any;
      }
    } else {
      // Primitive or array changed
      changed[key] = currValue;
    }
  }

  return changed;
}

/**
 * Subscribe to a store and notify only the keys (even deep) that changed.
 * @param store Zustand store instance
 * @param callback Called with the changed keys and values
 * @returns unsubscribe function
 */
export function createStoreSubscribers<T extends object>(
  store: StoreApi<T>,
  callback: (changed: Partial<T>) => void
) {
  let previousState = store.getState();

  const unsubscribe = store.subscribe((currentState) => {
    const changed = deepDiff(previousState, currentState);

    if (Object.keys(changed).length > 0) {
      callback(changed);
    }

    previousState = currentState;
  });

  return unsubscribe;
}
