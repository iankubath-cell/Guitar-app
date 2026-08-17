import { useSyncExternalStore } from 'react';

type SetState<T> = (
  partial: Partial<T> | ((state: T) => Partial<T>)
) => void;

type GetState<T> = () => T;

type Listener = () => void;

export function create<T>(initializer: (set: SetState<T>, get: GetState<T>) => T) {
  let state: T;
  const listeners = new Set<Listener>();

  const getState: GetState<T> = () => state;
  const setState: SetState<T> = (partial) => {
    const nextPartial = typeof partial === 'function' ? partial(state) : partial;
    state = { ...state, ...nextPartial };
    listeners.forEach((listener) => listener());
  };

  state = initializer(setState, getState);

  const subscribe = (listener: Listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  const useStore = () => useSyncExternalStore(subscribe, getState, getState);

  return useStore;
}
