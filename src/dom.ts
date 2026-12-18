/**
 * Small DOM helpers. `getElement` fails loudly during development instead
 * of letting a missing element surface later as a null reference.
 */

export function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Missing required element #${id}`);
  }
  return element as T;
}
