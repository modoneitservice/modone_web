import { useSyncExternalStore } from "react";
import { getSession, subscribeSession } from "../services/session.service";

/** Reactive admin session (null when logged out). Updates on login, logout and cross-tab changes. */
export function useSession() {
  return useSyncExternalStore(subscribeSession, getSession, () => null); 
}
