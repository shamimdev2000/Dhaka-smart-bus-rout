import { SESSION_ID_KEY } from "../constants/index.js";

/**
 * Returns a persistent per-device session id (used for favorites and
 * recent-search tracking) since end users don't have accounts.
 */
export const getSessionId = () => {
  let id = localStorage.getItem(SESSION_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_ID_KEY, id);
  }
  return id;
};
