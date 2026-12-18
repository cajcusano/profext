// On-device storage for saved diagnoses.
// The original app wrote these to one shared database table that anyone could read.
// When accounts arrive, swap these functions for API calls scoped to the signed-in user.

const KEY = "profext.saved.v1";
const LAST = "profext.last.v1";

const read = (k, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
};

export const listSaved = () => read(KEY, []);

export function saveDiagnosis(input) {
  const entry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    savedAt: new Date().toISOString(),
    input,
  };
  return write(KEY, [entry, ...listSaved()]) ? entry : null;
}

export const deleteSaved = (id) => write(KEY, listSaved().filter((d) => d.id !== id));

export const getLast = () => read(LAST, null);
export const setLast = (input) => write(LAST, input);
